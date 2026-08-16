import React, { useState } from 'react';
import { PatientRecord, StageDifferential } from '../types';
import { ClipboardList, Flame, Heart, RefreshCw, PenTool, FlameKindling, Info, Sparkles, Lock } from 'lucide-react';

interface SidebarRecordProps {
  record: PatientRecord;
  caseId?: string;
  currentStage: number;
  totalStages: number;
  stageDifferentials: { [stageId: number]: StageDifferential };
  setStageDifferentials: React.Dispatch<React.SetStateAction<{ [stageId: number]: StageDifferential }>>;
}

export const SidebarRecord: React.FC<SidebarRecordProps> = ({ 
  record, 
  caseId,
  currentStage, 
  totalStages,
  stageDifferentials,
  setStageDifferentials
}) => {
  const [activeTab, setActiveTab] = useState<'vitals' | 'historial' | 'notes'>('vitals');

  // Convert temperature helper to extract numeric value for visual scale
  const tempNum = parseFloat(record.vitals.temperature);
  const isFebril = tempNum >= 38.0;

  return (
    <div className="border border-slate-200/80 rounded-2xl bg-white shadow-xs overflow-hidden flex flex-col h-full">
      {/* Header Panel */}
      <div className="bg-slate-900 text-slate-100 p-4 border-b border-slate-950">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-bold font-mono tracking-widest text-[#00a396] bg-teal-50 px-2.5 py-0.5 rounded border border-teal-100">
            MÁSTER MEDICINA TROPICAL UAM
          </span>
          <span className="text-[10px] font-medium font-mono text-slate-400">
            Fase {currentStage} de {totalStages}
          </span>
        </div>
        <h3 className="text-sm font-bold text-slate-100 font-sans mt-2">Ficha de Admisión Médica</h3>
        <p className="text-[11px] text-slate-400 font-mono mt-0.5">ID: #UAM-2026-MEDTROP</p>
      </div>

      {/* Patient demographics summary */}
      <div className="bg-slate-50 border-b border-slate-200/80 p-3 text-xs grid grid-cols-3 gap-2 text-slate-600 font-medium">
        <div>
          <span className="text-[9px] text-slate-400 block uppercase font-mono">Edad</span>
          <span className="font-semibold text-slate-800">{record.age} años</span>
        </div>
        <div>
          <span className="text-[9px] text-slate-400 block uppercase font-mono">Género</span>
          <span className="font-semibold text-slate-800">{record.sex}</span>
        </div>
        <div>
          <span className="text-[9px] text-slate-400 block uppercase font-mono font-medium text-teal-650">Estado</span>
          <span className="font-semibold text-teal-700 inline-flex items-center gap-1 animate-pulse">
            <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-ping"></span> Evaluando
          </span>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('vitals')}
          className={`flex-1 py-2 text-center text-xs font-semibold border-b-2 transition-colors ${
            activeTab === 'vitals' 
              ? 'border-[#00a396] text-[#00a396]' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Constantes
        </button>
        <button
          onClick={() => setActiveTab('historial')}
          className={`flex-1 py-2 text-center text-xs font-semibold border-b-2 transition-colors ${
            activeTab === 'historial' 
              ? 'border-[#00a396] text-[#00a396]' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Antecedentes
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={`flex-1 py-2 text-center text-xs font-semibold border-b-2 transition-colors ${
            activeTab === 'notes' 
              ? 'border-[#00a396] text-[#00a396]' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Bloc de Notas
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'vitals' && (
          <div className="space-y-4 animate-fade-in">
            {/* Chief complaint box */}
            <div className="p-3 bg-teal-50/20 border border-teal-100/50 rounded-xl">
              <span className="text-[10px] uppercase font-bold text-[#008785] flex items-center gap-1 font-mono">
                <ClipboardList className="w-3 h-3" /> Motivo de Consulta
              </span>
              <p className="text-xs text-slate-700 font-serif leading-relaxed mt-1">
                "{record.chiefComplaint}"
              </p>
            </div>

            {/* Vitals Grid and animation visualization */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-bold text-slate-500 font-mono tracking-widest block">
                Signos Vitales
              </span>
              <div className="grid grid-cols-2 gap-3">
                {/* 1. Temp with indicator */}
                <div className={`p-2.5 rounded-xl border flex flex-col justify-between ${
                  isFebril ? 'bg-red-50/40 border-red-200/60' : 'bg-slate-50 border-slate-200/80'
                }`}>
                  <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1 font-medium">
                    <Flame className={`w-3.5 h-3.5 ${isFebril ? 'text-red-500' : 'text-slate-400'}`} /> Temperatura
                  </span>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className={`text-base font-bold font-mono ${isFebril ? 'text-red-600' : 'text-slate-800'}`}>
                      {record.vitals.temperature}
                    </span>
                  </div>
                  <span className={`text-[9px] block font-mono font-medium ${isFebril ? 'text-red-500' : 'text-slate-400'}`}>
                    {isFebril ? '🔥 HIPERTERMIA' : 'Normal'}
                  </span>
                </div>

                {/* 2. Heart rate with pulse animation */}
                <div className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1 font-medium">
                    <Heart className="w-3.5 h-3.5 text-rose-500 animate-pulse" /> Frecuencia Cardíaca
                  </span>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-base font-bold font-mono text-slate-800">
                      {record.vitals.heartRate}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">lpm</span>
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono font-medium">
                    {record.vitals.heartRate > 90 ? 'Taquicardia leve' : 'Normal'}
                  </span>
                </div>

                {/* 3. Blood pressure */}
                <div className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-mono font-medium">Presión Arterial</span>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-base font-bold font-mono text-slate-800">
                      {record.vitals.bloodPressure}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">mmHg</span>
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono font-medium">Normotenso</span>
                </div>

                {/* 4. Oxygen saturation */}
                <div className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-mono font-medium">Saturación O₂</span>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-base font-bold font-mono text-slate-800">
                      {record.vitals.oxygenSaturation}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">%</span>
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono font-medium">Estable</span>
                </div>
              </div>
            </div>

            {/* Micro physical examination summaries */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-500 font-mono tracking-widest block">
                Examen Físico Relevante
              </span>
              <div className="p-3 bg-slate-50/50 border border-slate-200/80 rounded-xl leading-relaxed text-xs text-slate-600 font-serif whitespace-pre-wrap">
                {record.physicalExam}
              </div>
            </div>
          </div>
        )}

         {activeTab === 'historial' && (
          <div className="space-y-4 animate-fade-in text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 font-mono tracking-widest block mb-1">
                Antecedentes Personales
              </span>
              <ul className="space-y-1.5">
                {record.pastMedicalHistory.map((pmh, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700 leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-[#00a396] rounded-full shrink-0" />
                    <span>{pmh}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3 bg-teal-50/40 border border-teal-100 rounded-xl">
              <div className="flex items-center gap-1 text-[10px] font-bold text-[#008785] font-mono mb-1">
                <Info className="w-3.5 h-3.5 text-teal-500" /> CORRELACIÓN DE RIESGOS
              </div>
              <p className="text-teal-900 font-serif leading-relaxed">
                {caseId === 'CASO-2-FJD-2026' ? (
                  `Varón de ${record.age} años natural de zona rural de Marruecos con antecedentes de ganadería de subsistencia en su infancia. La presencia de plenitud abdominal de curso insidioso junto con hepatomegalia indolora y episodios de urticaria recurrente autolimitada plantea un amplio diagnóstico diferencial para este cuadro hepático crónico. Se requiere un estudio sistemático mediante pruebas de imagen y analítica específica para caracterizar su naturaleza, evitando intervenciones empíricas.`
                ) : (
                  `Varón de ${record.age} años recién retornado de zonas rurales y selváticas de Colombia. El inicio agudo de picos febriles acompañado de hepatomegalia dolorosa y colestasis orienta a patologías endémicas avanzadas, exigiendo descartar malaria (por frotis inmediato) y abscesos intrahepáticos mediante ecografía de urgencia.`
                )}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="space-y-3 animate-fade-in flex flex-col h-full min-h-[300px]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-slate-500 font-mono tracking-widest flex items-center gap-1">
                <PenTool className="w-3.5 h-3.5 text-slate-400" /> Evolución del Diagnóstico Diferencial
              </span>
            </div>

            <div className="space-y-3.5 flex-1 overflow-y-auto max-h-[320px] pr-1">
              {[1, 2, 3].map((faseId) => {
                const diff = stageDifferentials[faseId] || { text: '', submitted: false };
                const isCurrentActive = currentStage === faseId;
                
                return (
                  <div key={faseId} className={`p-3 rounded-xl border transition-all ${
                    isCurrentActive 
                      ? 'bg-yellow-50/25 border-yellow-200' 
                      : diff.submitted 
                        ? 'bg-[#00a396]/5 border-teal-100/70' 
                        : 'bg-slate-50/50 border-slate-100/70 opacity-40'
                  }`}>
                    <div className="flex items-center justify-between mb-1.5 pb-1 border-b border-dashed border-slate-100">
                      <span className="text-[9px] font-bold font-mono text-slate-500 uppercase">
                        Fase {faseId}: {faseId === 1 ? 'Ev. Inicial (Diag. Dif.)' : faseId === 2 ? 'Orientación Terapéutica' : 'Tratamiento'}
                      </span>
                      {diff.submitted ? (
                        <span className="inline-flex items-center gap-0.5 text-[9px] font-bold font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                          <Lock className="w-2.5 h-2.5" /> Registrado
                        </span>
                      ) : isCurrentActive ? (
                        <span className="inline-flex items-center gap-0.5 text-[9px] font-bold font-mono text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 animate-pulse">
                          ✍️ Escribiendo
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-0.5 text-[9px] font-bold font-mono text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">
                          Bloqueado
                        </span>
                      )}
                    </div>

                    {!diff.submitted && isCurrentActive ? (
                      <textarea
                        value={diff.text}
                        onChange={(e) => {
                          const val = e.target.value;
                          setStageDifferentials(prev => ({
                            ...prev,
                            [faseId]: { ...prev[faseId], text: val }
                          }));
                        }}
                        placeholder={faseId === 2 ? 'Redacta a continuación cuál sería tu actitud y si realizarías alguna prueba complementaria más...' : 'Escribe tus sospechas clínicas y diagnósticos diferenciales aquí. Al final debes bloquearlo en el panel principal...'}
                        className="w-full min-h-[140px] p-2 text-xs font-serif bg-white border border-slate-200/80 rounded-lg focus:ring-1 focus:ring-amber-300 focus:outline-hidden"
                      />
                    ) : (
                      <p className="text-[11px] font-serif leading-relaxed text-slate-600 whitespace-pre-wrap italic">
                        {diff.text.trim() || (isCurrentActive ? 'Esperando notas...' : 'Sin notas registradas')}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono font-medium justify-between px-1 pt-2 border-t border-slate-100">
              <span>Registro de Razonamiento Clínico</span>
              <span className="inline-flex items-center gap-0.5 text-teal-600 bg-teal-50/50 px-1.5 py-0.5 rounded border border-teal-100">
                <Sparkles className="w-2.5 h-2.5" /> UAM Clínico-Track
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
