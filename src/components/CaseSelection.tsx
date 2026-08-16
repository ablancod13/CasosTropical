import React from 'react';
import { CaseStudy } from '../types';
import { 
  Lock, 
  Unlock, 
  CheckCircle2, 
  Award, 
  Compass, 
  BookOpen, 
  ChevronRight, 
  Clock, 
  Activity, 
  Shield, 
  HelpCircle,
  RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';
import { InstitutionalAffiliationBar } from './MasterLogos';

interface CaseSelectionProps {
  cases: CaseStudy[];
  completedCases: string[];
  onSelectCase: (caseId: string) => void;
  onResetProgress: () => void;
}

export const CaseSelection: React.FC<CaseSelectionProps> = ({ 
  cases, 
  completedCases, 
  onSelectCase,
  onResetProgress 
}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 my-4 animate-fade-in">
      {/* Institutional Bar */}
      <InstitutionalAffiliationBar />

      {/* Main Header Card */}
      <div className="bg-slate-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-xl text-center md:text-left border border-teal-500/15">
        <div className="absolute top-0 right-0 w-96 h-96 bg-linear-to-bl from-teal-500/15 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-linear-to-tr from-emerald-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-950/60 border border-teal-800/80 rounded-full text-teal-300 font-mono text-[10px] uppercase tracking-widest font-bold">
            <Shield className="w-3.5 h-3.5" /> Máster de Formación Permanente en Medicina Tropical y Salud Internacional - UAM
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl md:text-3.5xl font-bold font-serif leading-tight">
              Simulador Clínico: Enfermedades Importadas y de Origen Tropical
            </h2>
            <p className="text-xs md:text-sm text-slate-300 font-serif max-w-2xl leading-relaxed">
              Bienvenido al portal académico de simulación interactiva. En esta plataforma evaluaremos tu razonamiento deductivo frente a síndromes febriles de etiología tropical, basándonos en historiales, frotis reales, pruebas metabólicas e imágenes de diagnóstico avanzado.
            </p>
          </div>

          {/* Academic instructions */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-4 text-xs">
            <div className="bg-teal-950/40 border border-teal-900 px-4 py-2.5 rounded-xl flex items-center gap-2 font-mono text-slate-300 w-full sm:w-auto justify-center">
              <Compass className="w-4 h-4 text-teal-400" />
              <span>Progreso Académico: {completedCases.length} / {cases.length} Casos Resueltos</span>
            </div>
            <p className="text-[11px] text-amber-300/90 font-serif italic text-center sm:text-left">
              * Los dossiers avanzados se habilitan al completar el caso anterior. Las entregas ya enviadas no se eliminan al reiniciar la vista local.
            </p>
          </div>
        </div>
      </div>

      {/* Cases List */}
      <div className="space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#008785]">
            Dossiers Clínicos Disponibles
          </h3>
          {completedCases.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm('¿Confirmas que deseas reiniciar la vista de progreso en este dispositivo? Las entregas ya enviadas al profesorado no se eliminarán.')) {
                  onResetProgress();
                }
              }}
              className="inline-flex items-center gap-1.5 text-[10.5px] font-mono text-slate-400 hover:text-rose-600 transition-colors cursor-pointer bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200"
            >
              <RefreshCw className="w-3 h-3" /> Reiniciar Progreso
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6">
          {cases.map((cs, idx) => {
            const isCompleted = completedCases.includes(cs.id);
            
            const isUnlocked = idx === 0 || completedCases.includes(cases[idx - 1].id);
            
            return (
              <motion.div
                key={cs.id}
                whileHover={isUnlocked ? { y: -2, scale: 1.005 } : {}}
                transition={{ duration: 0.2 }}
                className={`border rounded-2.5xl overflow-hidden bg-white shadow-xs transition-all ${
                  isUnlocked 
                    ? 'border-slate-200 hover:shadow-md' 
                    : 'border-slate-200/50 bg-slate-50/70 select-none'
                }`}
              >
                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
                  {/* Left Side: Scholarly dossier indicator */}
                  <div className="md:w-56 shrink-0 flex flex-col justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                          Dossier #{idx + 1}
                        </span>
                        {isCompleted ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 uppercase font-mono">
                            <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Resuelto
                          </span>
                        ) : isUnlocked ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-100 uppercase font-mono">
                            Disponible
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 uppercase font-mono">
                            <Lock className="w-3 h-3 text-slate-400" /> Bloqueado
                          </span>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[9px] font-mono text-slate-400 uppercase font-bold block">Dificultad</span>
                        <div className={`text-xs font-bold font-mono inline-flex items-center gap-1 ${
                          cs.difficulty === 'Fácil' ? 'text-emerald-700' : cs.difficulty === 'Intermedio' ? 'text-amber-700' : 'text-rose-700'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            cs.difficulty === 'Fácil' ? 'bg-emerald-500' : cs.difficulty === 'Intermedio' ? 'bg-amber-500' : 'bg-rose-500'
                          }`}></span>
                          {cs.difficulty}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] font-mono text-slate-400 uppercase font-bold block">Especialidad</span>
                        <span className="text-[10.5px] font-sans font-extrabold text-slate-700 leading-tight block">
                          {cs.category}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200/60 text-[9.5px] text-slate-400 font-mono space-y-1">
                      <div>Fases: {cs.stages.length} Escenarios</div>
                      <div>ID: {cs.id.toUpperCase()}</div>
                    </div>
                  </div>

                  {/* Right Side: Case content */}
                  <div className="flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <h4 className={`text-base md:text-lg font-serif font-bold text-slate-800 leading-snug ${
                        !isUnlocked ? 'text-slate-400' : ''
                      }`}>
                        {cs.title}
                      </h4>
                      <p className={`text-xs font-serif text-slate-500 leading-relaxed ${
                        !isUnlocked ? 'text-slate-400/70 italic' : ''
                      }`}>
                        {isUnlocked 
                          ? cs.patientRecord.chiefComplaint 
                          : `Sintomatología y anamnesis blindadas. Completa con éxito el Caso ${idx} ("${cases[idx - 1].title}") para desbloquear las preguntas y frotis de este escenario.`}
                      </p>
                    </div>

                    {isUnlocked && (
                      <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-4 text-[11px] text-slate-400 font-medium">
                        <span className="flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-[#008785]" /> {cs.institution}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#008785]" /> Fecha: {cs.publicationDate}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-end pt-2">
                      {isUnlocked ? (
                        <button
                          onClick={() => onSelectCase(cs.id)}
                          className={`px-5 py-2.5 text-xs font-bold rounded-xl transition-all shadow-xs inline-flex items-center gap-1.5 cursor-pointer uppercase tracking-wider ${
                            isCompleted 
                              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300' 
                              : 'bg-[#00a396] hover:bg-[#008c81] text-white'
                          }`}
                        >
                          <span>{isCompleted ? 'Volver a Repasar' : 'Iniciar Simulación'}</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 border border-slate-200 text-slate-400 text-xs font-medium rounded-xl">
                          <Lock className="w-3.5 h-3.5 text-slate-400" />
                          <span>Bloqueado — Completa el Caso Anterior</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
