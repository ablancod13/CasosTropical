import React, { useState } from 'react';
import { Copy, Download, Check, User, Hash, FileText, Send, Sparkles, AlertCircle } from 'lucide-react';
import { StageDifferential, ClinicalStage } from '../types';

interface StudentReportProps {
  attemptsMap: { [stageId: number]: number };
  stageDifferentials: { [stageId: number]: StageDifferential };
  caseId: string;
  caseTitle: string;
  stages: ClinicalStage[];
  onRestart: () => void;
  studentName: string;
  studentId: string;
  sessionId: string | null;
  syncState: 'idle' | 'syncing' | 'synced' | 'error' | 'demo';
}

export const StudentReport: React.FC<StudentReportProps> = ({
  attemptsMap,
  stageDifferentials,
  caseId,
  caseTitle,
  stages,
  onRestart,
  studentName,
  studentId,
  sessionId,
  syncState,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  // Safely get attempts with fallback of 1 if solved but absent from map
  const getAttemptStr = (stageId: number) => {
    const att = attemptsMap[stageId] || 1;
    return `${att} ${att === 1 ? 'intento' : 'intentos'}`;
  };

  const getStageNotesText = () => {
    let result = '';
    stages.forEach((s, idx) => {
      const diff = stageDifferentials[s.id] || { text: '', submitted: false };
      const titleLabel = idx === 1 ? 'Orientación Terapéutica' : 'Diagnóstico Diferencial';
      result += `Fase ${idx + 1} (${s.title} - ${titleLabel}):\n`;
      result += `[Estado: ${diff.submitted ? 'REGISTRADO' : 'COMPLETADO POR REPASO'}]\n`;
      const fallbackText = idx === 1 ? '(Sin Notas/Sin Orientación Terapéutica)' : '(Sin Notas/Sin Diagnóstico Diferencial)';
      result += `Notas registradas: ${diff.text.trim() || fallbackText}\n\n`;
    });
    return result;
  };

  // Build the textual evaluation report
  const buildReportText = () => {
    const resultsText = stages.map((s, idx) => {
      return `Fase ${idx + 1} (${s.title.padEnd(40)}): Superada en ${getAttemptStr(s.id)}`;
    }).join('\n');

    return `===========================================================
INFORME CLÍNICO DE EVALUACIÓN - MÁSTER MEDICINA TROPICAL UAM
===========================================================

[DATOS DEL ALUMNO]
Nombre Principal: ${studentName.trim() || 'Sin especificar'}
ID / Matrícula  : ${studentId.trim() || 'Sin especificar'}
Fecha de Envío  : ${new Date().toLocaleDateString('es-ES')} a las ${new Date().toLocaleTimeString('es-ES')}

[DETALLES DEL CASO EVALUADO]
ID del Caso     : ${caseId.toUpperCase()}
Título del Caso : ${caseTitle}

[RESULTADOS OBTENIDOS - SÍNDROME FEBRIL TROPICAL]
${resultsText}

-----------------------------------------------------------
[EVOLUCIÓN DEL DIAGNÓSTICO DIFERENCIAL PASO A PASO]
-----------------------------------------------------------
${getStageNotesText()}
===========================================================
Generado automáticamente por el Simulador Clínico UAM-GIANT.
===========================================================`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(buildReportText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const textStr = buildReportText();
    const blob = new Blob([textStr], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    // Formatting filename based on student name or case
    const sanitizedName = (studentName.trim() || 'Alumno_Anonimo')
      .replace(/[^a-z0-9]/gi, '_')
      .toLowerCase();
    
    link.href = url;
    link.download = `reporte_clinico_uam_${sanitizedName}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="border border-teal-200/55 rounded-3xl bg-white shadow-xl overflow-hidden text-left mt-8">
      {/* Editorial Header */}
      <div className="bg-teal-900 px-6 py-4 border-b border-teal-950 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-teal-300" />
          <h3 className="font-bold text-white text-xs font-sans uppercase tracking-wider">
            Opción 1: Reporte Clínico y Entrega de Respuestas
          </h3>
        </div>
        <span className="text-[9px] font-mono bg-teal-950 text-teal-300 px-2.5 py-0.5 rounded-full border border-teal-800">
          UAM-DIFERENCIAL
        </span>
      </div>

      <div className="p-5 md:p-6 space-y-6">
        <p className="text-xs md:text-[13px] text-slate-600 font-serif leading-relaxed">
          Tus respuestas selladas, los intentos y las métricas de actividad se han asociado automáticamente a tu identidad. Puedes conservar además una copia personal del informe.
        </p>

        {/* Identity comes from the authenticated profile, not editable report fields. */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-teal-600" /> Nombre del Alumno
            </span>
            <p className="text-xs font-semibold text-slate-800">{studentName}</p>
          </div>

          <div className="space-y-1 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <Hash className="w-3.5 h-3.5 text-teal-600" /> Código de Estudiante / Grupo
            </span>
            <p className="text-xs font-semibold text-slate-800">{studentId}</p>
          </div>
        </div>

        <div className={`text-[10px] font-mono rounded-xl border px-3 py-2 ${syncState === 'error' ? 'bg-rose-50 border-rose-100 text-rose-700' : syncState === 'demo' ? 'bg-amber-50 border-amber-100 text-amber-800' : 'bg-emerald-50 border-emerald-100 text-emerald-700'}`}>
          {syncState === 'demo'
            ? 'Modo demostración: informe local, sin entrega automática.'
            : syncState === 'error'
              ? 'Existe un error de sincronización pendiente de revisión.'
              : `Entrega automática registrada · Sesión ${sessionId || 'pendiente'}`}
        </div>

        {/* Live preview container */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider block">
            Vista Previa de tu Informe Clínico (.txt)
          </span>
          <div className="relative bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-[10.5px] text-slate-300 overflow-x-auto min-h-[180px] max-h-[260px] scrollbar-thin">
            <pre className="whitespace-pre">{buildReportText()}</pre>
          </div>
        </div>

        {/* Action controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Action 1: Copy to Clipboard */}
          <button
            onClick={handleCopy}
            className={`px-5 py-3 rounded-xl text-xs font-bold font-sans flex items-center justify-center gap-2 border transition-all cursor-pointer ${
              copied
                ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 hover:bg-slate-50 text-slate-700'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>¡Copiado con éxito!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#00a396]" />
                <span>Copiar Informe Completo</span>
              </>
            )}
          </button>

          {/* Action 2: Download TXT file */}
          <button
            onClick={handleDownload}
            className={`px-5 py-3 rounded-xl text-xs font-bold font-sans flex items-center justify-center gap-2 border transition-all cursor-pointer ${
              downloaded
                ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 hover:bg-slate-50 text-slate-700'
            }`}
          >
            {downloaded ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Archivo Descargado</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-[#00a396]" />
                <span>Descargar Archivo de Respuestas (.txt)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
