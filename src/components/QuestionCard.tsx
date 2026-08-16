import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { CheckCircle, AlertTriangle, ArrowRight, Play, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatItalics } from '../utils/textFormatter';

interface QuestionCardProps {
  question: Question;
  onCorrectAnswer: (attempts: number) => void;
  isUnlocked: boolean;
  onNextStage: () => void;
  isLastStage: boolean;
  onAttempt?: (questionId: string, selectedIndices: number[], correct: boolean, attemptNumber: number) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  onCorrectAnswer,
  isUnlocked,
  onNextStage,
  isLastStage,
  onAttempt,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [wrongIndices, setWrongIndices] = useState<number[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [showMultiError, setShowMultiError] = useState(false);

  // Reset state when the question changes
  useEffect(() => {
    setSelectedIdx(null);
    setSelectedIndices([]);
    setWrongIndices([]);
    setAttempts(0);
    setShowMultiError(false);
  }, [question]);

  const handleOptionClick = (idx: number) => {
    if (isUnlocked) return; // Already solved, can't change

    if (question.correctIndices) {
      // Toggle selection in multi-select mode
      setSelectedIndices(prev => {
        if (prev.includes(idx)) {
          return prev.filter(item => item !== idx);
        } else {
          return [...prev, idx];
        }
      });
      setShowMultiError(false);
    } else {
      // Single select mode
      if (wrongIndices.includes(idx)) return; // Already clicked and wrong
      setSelectedIdx(idx);
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      const isCorrect = idx === question.correctIndex;
      onAttempt?.(question.id, [idx], isCorrect, newAttempts);

      if (isCorrect) {
        onCorrectAnswer(newAttempts);
      } else {
        setWrongIndices(prev => [...prev, idx]);
      }
    }
  };

  const handleVerifyMultiSelect = () => {
    if (isUnlocked || !question.correctIndices) return;

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    // Verify exact match: length and items must equal correctIndices
    const isExactMatch = 
      question.correctIndices.length === selectedIndices.length &&
      question.correctIndices.every(idx => selectedIndices.includes(idx));
    onAttempt?.(question.id, selectedIndices, isExactMatch, newAttempts);

    if (isExactMatch) {
      onCorrectAnswer(newAttempts);
    } else {
      setShowMultiError(true);
      // Move any wrong selected item to wrongIndices to visually strike it out,
      // and remove it from selectedIndices so the user doesn't have it selected anymore.
      selectedIndices.forEach(idx => {
        if (!question.correctIndices!.includes(idx)) {
          setWrongIndices(prev => prev.includes(idx) ? prev : [...prev, idx]);
        }
      });
      // Filter out wrong ones from selectedIndices so they are deselected
      setSelectedIndices(prev => prev.filter(idx => question.correctIndices!.includes(idx)));
    }
  };

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <div className="border border-slate-200/80 rounded-2xl bg-white shadow-xs p-5 md:p-6 space-y-5">
      {/* Title / Question text */}
      <div className="space-y-1">
        <span className="text-[10px] font-mono tracking-widest font-bold text-slate-400 block uppercase">
          RAZONAMIENTO CLÍNICO
        </span>
        <h3 className="text-sm md:text-base font-bold text-slate-800 leading-snug font-sans">
          {formatItalics(question.text)}
        </h3>
      </div>

      {question.correctIndices && question.correctIndices.length > 1 && (
        <div className="text-[11px] text-slate-600 bg-slate-50 border border-slate-200/80 p-3.5 rounded-xl flex items-start gap-2.5 font-sans leading-relaxed animate-in fade-in duration-150">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>
            <strong>Múltiple Selección:</strong> De acuerdo con la variabilidad clínica y las directrices de examen, se deben identificar y seleccionar <strong>todas las opciones que considere válidas</strong> para poder verificar la hipótesis global.
          </span>
        </div>
      )}

      {/* 4 Interactive Options */}
      <div className="space-y-3">
        {question.options.map((option, idx) => {
          const isCorrect = question.correctIndices
            ? question.correctIndices.includes(idx)
            : idx === question.correctIndex;
          const isSelected = question.correctIndices
            ? selectedIndices.includes(idx)
            : selectedIdx === idx;
          const isWrong = wrongIndices.includes(idx);
          const isSolved = isUnlocked;

          let btnClass = 'border-slate-200 hover:border-slate-350 hover:bg-slate-50 text-slate-700';
          let letterClass = 'bg-slate-100 text-slate-600 border-slate-200';

          if (isSolved && isCorrect) {
            btnClass = 'border-emerald-300 bg-emerald-50/65 text-emerald-900 border-2 shadow-xs';
            letterClass = 'bg-emerald-500 text-white border-emerald-600';
          } else if (isWrong) {
            btnClass = 'border-rose-200 bg-rose-50/30 text-rose-500 opacity-60 line-through';
            letterClass = 'bg-rose-100 text-rose-500 border-rose-200';
          } else if (!isSolved && !isWrong && isSelected) {
            btnClass = 'border-indigo-400 bg-indigo-50/40 text-indigo-900 border-2 shadow-xs';
            letterClass = 'bg-indigo-600 text-white border-indigo-750';
          } else if (isSolved && !isCorrect) {
            btnClass = 'border-slate-100 bg-slate-50/30 text-slate-400 opacity-50 cursor-not-allowed';
            letterClass = 'bg-slate-50 text-slate-400 border-slate-200';
          }

          return (
            <motion.button
              key={idx}
              onClick={() => handleOptionClick(idx)}
              disabled={isSolved || isWrong}
              whileTap={{ scale: isSolved || isWrong ? 1 : 0.995 }}
              className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-all duration-200 text-xs md:text-[13px] leading-relaxed cursor-pointer font-medium ${btnClass}`}
            >
              <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 border uppercase font-mono ${letterClass}`}>
                {optionLetters[idx]}
              </span>
              <span className="pt-0.5">{formatItalics(option)}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Button to submit answers in multi-select mode */}
      {question.correctIndices && !isUnlocked && (
        <div className="flex justify-end pt-1">
          <motion.button
            onClick={handleVerifyMultiSelect}
            disabled={selectedIndices.length === 0}
            whileHover={{ scale: selectedIndices.length === 0 ? 1 : 1.01 }}
            whileTap={{ scale: selectedIndices.length === 0 ? 1 : 0.99 }}
            className={`inline-flex items-center gap-1.5 px-5 py-2 mt-1 font-sans text-xs font-semibold rounded-xl transition-all shadow-sm ${
              selectedIndices.length === 0
                ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer active:bg-indigo-800'
            }`}
          >
            <span>Verificar Combinación</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      )}

      {/* Real-time notification panel (Error or Explanatory breakdown) */}
      <AnimatePresence mode="wait">
        {!isUnlocked && (wrongIndices.length > 0 || showMultiError) && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="p-3.5 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-200"
          >
            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <div className="text-xs text-rose-700 font-serif leading-relaxed">
              <span className="font-bold">Hipótesis de Selección Incorrecta.</span> La combinación elegida no satisface completamente las directrices clínicas de manejo para una lesión CE2 gigante activa. Evalúe con detenimiento cada opción y verifique de nuevo.
            </div>
          </motion.div>
        )}

        {isUnlocked && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-4 border-t border-slate-150 pt-5 mt-4"
          >
            {/* Correct ribbon */}
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs font-mono uppercase bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              ¡Diagnóstico Acertado! (Intentos: {attempts})
            </div>

            {/* Explanation box */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-800 uppercase font-mono tracking-wider">Fundamento de la Decisión</h4>
              <p className="text-xs md:text-sm font-serif text-slate-600 leading-relaxed bg-slate-50 p-4 border border-slate-200/60 rounded-xl whitespace-pre-line">
                {formatItalics(question.explanation)}
              </p>
            </div>

            {/* Progress button to next stage */}
            <div className="flex justify-end pt-2">
              <motion.button
                onClick={onNextStage}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00a396] hover:bg-[#008c81] text-white text-xs font-semibold rounded-xl transition-all shadow-md active:bg-[#017067] cursor-pointer"
              >
                {isLastStage ? (
                  <>
                    <span>Avanzar al Módulo de Aprendizaje</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>Progresar a la Siguiente Fase</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
