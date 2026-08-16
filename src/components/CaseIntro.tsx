import React from 'react';
import { CaseStudy } from '../types';
import { Play, Sparkles, BookOpen, Clock, Shield, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { InstitutionalAffiliationBar } from './MasterLogos';

interface CaseIntroProps {
  caseStudy: CaseStudy;
  onStart: () => void;
}

export const CaseIntro: React.FC<CaseIntroProps> = ({ caseStudy, onStart }) => {
  const isCase1 = caseStudy.id === 'CASO-1-FJD-2026';
  
  const summaryTitle = isCase1 
    ? "Resumen del Expediente Clínico (Colombia / Amazonas)"
    : "Resumen del Expediente Clínico";

  const summaryText = isCase1
    ? "Paciente varón de 25 años que presenta picos febriles elevados, sudoración y hepatomegalia tras regresar de una estancia de dos meses en Colombia. Deberás guiar el razonamiento clínico e interactuar con frotis sanguíneos, tomografías axiales y citologías de colección hepática para resolver este complejo síndrome febril en el marco de la medicina tropical..."
    : "Un paciente de 57 años, natural de Marruecos es estudiado por un cuadro plenitud abdominal, observando una colección quística de gran tamaño intrahepática. A lo largo del caso clínico se tendrán que valorar pruebas diagnósticas de imagen, estudios microbiológicos y decidir la actitud terapéutica más adecuada.";

  return (
    <div className="max-w-3xl mx-auto space-y-6 my-4">
      
      {/* 1. Academic validation header containing Master, UAM, and GIANT logos */}
      <InstitutionalAffiliationBar />

      {/* 2. Main scholarly case study card with elegant tropical theme styling */}
      <div className="border border-teal-200/50 bg-white rounded-3xl overflow-hidden shadow-xl">
        {/* Visual Header Grid resembling scholarly cover */}
        <div className="bg-slate-900 p-8 md:p-10 text-slate-100 flex flex-col justify-between relative overflow-hidden text-center md:text-left">
          {/* Ambient gradient representing tropical/aquatic teal glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-linear-to-bl from-teal-500/20 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-linear-to-tr from-emerald-500/15 to-transparent rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-4 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-950/50 border border-teal-800/80 rounded-full text-teal-300 font-mono text-[10px] uppercase tracking-widest font-bold">
              <Shield className="w-3.5 h-3.5" /> Máster en Medicina Tropical - UAM
            </div>

            <h2 className="text-xl md:text-3.5xl font-bold font-serif text-white tracking-tight leading-tight">
              {caseStudy.title}
            </h2>

            <div className="pt-2 flex flex-col md:flex-row gap-3 md:gap-6 text-xs text-slate-300 font-medium justify-center md:justify-start">
              <span className="flex items-center gap-1.5 justify-center md:justify-start">
                <BookOpen className="w-4 h-4 text-teal-400" /> {caseStudy.institution}
              </span>
              <span className="flex items-center gap-1.5 justify-center md:justify-start">
                <Clock className="w-4 h-4 text-teal-400" /> Publicado: {caseStudy.publicationDate}
              </span>
            </div>
          </div>
        </div>

        {/* Internal Details Block */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-teal-50/20 rounded-2xl border border-teal-100/50">
              <span className="text-[10px] font-mono text-teal-600 uppercase block font-bold mb-0.5">Especialidad</span>
              <span className="text-xs font-bold text-slate-700">{caseStudy.category}</span>
            </div>
            <div className={`p-4 rounded-2xl border ${
              caseStudy.difficulty === 'Fácil' 
                ? 'bg-emerald-50/20 border-emerald-100/50' 
                : caseStudy.difficulty === 'Intermedio' 
                  ? 'bg-amber-50/20 border-amber-100/50' 
                  : 'bg-rose-50/20 border-rose-100/50'
            }`}>
              <span className={`text-[10px] font-mono uppercase block font-bold mb-0.5 ${
                caseStudy.difficulty === 'Fácil' ? 'text-emerald-600' : caseStudy.difficulty === 'Intermedio' ? 'text-amber-600' : 'text-rose-600'
              }`}>Nivel de Dificultad</span>
              <span className={`text-xs font-bold inline-flex items-center gap-1.5 ${
                caseStudy.difficulty === 'Fácil' ? 'text-emerald-700' : caseStudy.difficulty === 'Intermedio' ? 'text-amber-700' : 'text-rose-700'
              }`}>
                <span className={`w-2 h-2 rounded-full animate-pulse ${
                  caseStudy.difficulty === 'Fácil' ? 'bg-emerald-500' : caseStudy.difficulty === 'Intermedio' ? 'bg-amber-500' : 'bg-rose-500'
                }`}></span> {caseStudy.difficulty === 'Fácil' ? 'Dificultad Baja' : caseStudy.difficulty === 'Intermedio' ? 'Dificultad Media' : 'Dificultad Alta'} ({caseStudy.difficulty})
              </span>
            </div>
            <div className="p-4 bg-teal-50/20 rounded-2xl border border-teal-100/50">
              <span className="text-[10px] font-mono text-teal-600 uppercase block font-bold mb-0.5">Editor del Caso / Docentes</span>
              <span className="text-xs font-bold text-slate-700">{caseStudy.author}</span>
            </div>
          </div>

          {/* Narrative Teaser */}
          <div className="space-y-3 bg-teal-50/30 p-5 rounded-2xl border border-teal-100/40 leading-relaxed">
            <h4 className="text-xs font-bold text-[#008785] uppercase font-mono tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500 animate-spin-slow" /> {summaryTitle}
            </h4>
            <p className="text-xs md:text-sm font-serif text-slate-600 leading-relaxed italic">
              "{summaryText}"
            </p>
          </div>

          {/* Start Button */}
          <div className="flex flex-col items-center gap-4 pt-4 border-t border-slate-100">
            <motion.button
              onClick={onStart}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#00a396] hover:bg-[#008c81] text-white font-bold text-sm rounded-2xl transition-all shadow-lg active:bg-[#017067] cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current text-teal-100" />
              <span>Iniciar Caso Clínico Interactivo</span>
            </motion.button>
            

          </div>
        </div>
      </div>
    </div>
  );
};
