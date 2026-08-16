import { lazy, Suspense, useState, useEffect, type ClipboardEvent } from 'react';
import { allCases } from './data/cases';
import { CaseSelection } from './components/CaseSelection';
import { CaseIntro } from './components/CaseIntro';
import { SidebarRecord } from './components/SidebarRecord';
import { LabTable } from './components/LabTable';
import { QuestionCard } from './components/QuestionCard';
import { InteractiveStudy } from './components/InteractiveStudy';
import { StudentReport } from './components/StudentReport';
import { LearningModule } from './components/LearningModule';
import { formatItalics } from './utils/textFormatter';
import { useAuth } from './context/AuthContext';
import { useCaseSession } from './hooks/useCaseSession';
import { useCaseAssets } from './hooks/useCaseAssets';
import { 
  Award, 
  HelpCircle, 
  Info, 
  CheckCircle2, 
  BookOpen, 
  ArrowLeft, 
  Activity, 
  Sparkles, 
  FileText, 
  Layers,
  Flame,
  Check,
  ChevronRight,
  Lock,
  Send,
  Sliders,
  ChevronLeft,
  LogOut,
  ShieldCheck,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { StageDifferential } from './types';

const FacultyDashboard = lazy(() => import('./components/FacultyDashboard').then((module) => ({
  default: module.FacultyDashboard,
})));

export default function App() {
  const { profile, isFaculty, signOutUser, demoMode } = useAuth();
  const {
    sessionId,
    syncState,
    syncError,
    startSession,
    enterStage,
    submitReasoning,
    recordQuestionAttempt,
    recordClipboardEvent,
    endSession,
  } = useCaseSession(profile);
  // Tracking selected case ID
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [showFacultyDashboard, setShowFacultyDashboard] = useState(false);
  const [sessionStarting, setSessionStarting] = useState(false);
  const [sealingResponse, setSealingResponse] = useState(false);
  const [completedSessionId, setCompletedSessionId] = useState<string | null>(null);
  
  // Completed cases tracking with local storage persistence
  const [completedCases, setCompletedCases] = useState<string[]>(() => {
    const stored = localStorage.getItem('uam_completed_cases');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          // Filtrar para incluir únicamente IDs únicos que pertenezcan a los casos activos de allCases
          const validIds = allCases.map(c => c.id);
          const filtered = parsed.filter(id => validIds.includes(id));
          return Array.from(new Set(filtered));
        }
      } catch (e) {
        console.error('Error parsing completed cases, falling back to empty', e);
      }
    }
    return [];
  });

  const [started, setStarted] = useState(false);
  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const [solvedStages, setSolvedStages] = useState<number[]>([]); // list of stage IDs that are solved
  const [finished, setFinished] = useState(false);
  const [showLearningScreen, setShowLearningScreen] = useState(false);
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [stageDifferentials, setStageDifferentials] = useState<{ [stageId: number]: StageDifferential }>({
    1: { text: '', submitted: false },
    2: { text: '', submitted: false },
    3: { text: '', submitted: false },
  });
  const [attemptsMap, setAttemptsMap] = useState<{ [stageId: number]: number }>({});
  const [showConfirmSubmit, setShowConfirmSubmit] = useState<number | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Look up current case details safely
  const activeCase = allCases.find(c => c.id === selectedCaseId) || allCases[0];
  const activeStage = activeCase.stages[currentStageIdx];
  const { resolveAsset } = useCaseAssets(activeCase.id);
  const isUnlocked = !activeStage.question || solvedStages.includes(activeStage.id);
  const isLastStage = currentStageIdx === activeCase.stages.length - 1;
  const isDiffSubmitted = !activeStage.question || (stageDifferentials[activeStage.id]?.submitted || false);

  // If the active stage has no question, consider it automatically solved
  useEffect(() => {
    if (activeStage && !activeStage.question) {
      setSolvedStages(prev => prev.includes(activeStage.id) ? prev : [...prev, activeStage.id]);
    }
  }, [activeStage]);

  // Clear or load differentials on case switch
  const reinitStageDifferentials = (caseId: string) => {
    setStageDifferentials({
      1: { text: '', submitted: false },
      2: { text: '', submitted: false },
      3: { text: '', submitted: false },
    });
  };

  const handleCorrectAnswer = (attempts: number) => {
    if (!solvedStages.includes(activeStage.id)) {
      setSolvedStages(prev => prev.includes(activeStage.id) ? prev : [...prev, activeStage.id]);
      setAttemptsMap(prev => ({ ...prev, [activeStage.id]: attempts }));
    }
  };

  const handleNextStage = () => {
    setShowConfirmSubmit(null);
    setSubmitError(null);
    if (isLastStage) {
      setShowLearningScreen(true);
    } else {
      const nextIndex = currentStageIdx + 1;
      setCurrentStageIdx(nextIndex);
      void enterStage(activeCase.stages[nextIndex].id);
    }
  };

  const handleRestart = () => {
    if (sessionId) void endSession('restarted');
    setStarted(false);
    setCurrentStageIdx(0);
    setSolvedStages([]);
    setFinished(false);
    setShowLearningScreen(false);
    setAttemptsMap({});
    setShowConfirmSubmit(null);
    setSubmitError(null);
    setCompletedSessionId(null);
    if (selectedCaseId) {
      reinitStageDifferentials(selectedCaseId);
    }
  };

  const handleGoToSelection = () => {
    if (sessionId) void endSession('abandoned');
    setSelectedCaseId(null);
    setStarted(false);
    setCurrentStageIdx(0);
    setSolvedStages([]);
    setFinished(false);
    setShowLearningScreen(false);
    setAttemptsMap({});
    setShowConfirmSubmit(null);
    setSubmitError(null);
    setCompletedSessionId(null);
  };

  const handleGoToStage = (idx: number) => {
    const canOpen = idx === 0 || solvedStages.includes(activeCase.stages[idx - 1].id);
    if (!canOpen) return;
    setShowConfirmSubmit(null);
    setSubmitError(null);
    setCurrentStageIdx(idx);
    void enterStage(activeCase.stages[idx].id);
  };

  const handleResetProgress = () => {
    localStorage.removeItem('uam_completed_cases');
    setCompletedCases([]);
    handleGoToSelection();
  };

  const handleSignOut = async () => {
    if (sessionId) await endSession('abandoned');
    await signOutUser();
  };

  const handleStartCase = async () => {
    if (sessionStarting) return;
    setSessionStarting(true);
    setSubmitError(null);
    try {
      await startSession(activeCase);
      setStarted(true);
    } catch {
      setSubmitError('No se ha podido crear una sesión evaluable. Comprueba la conexión antes de continuar.');
    } finally {
      setSessionStarting(false);
    }
  };

  const handleSealDifferential = async () => {
    const text = stageDifferentials[activeStage.id]?.text || '';
    setSealingResponse(true);
    setSubmitError(null);
    try {
      await submitReasoning(activeStage.id, text);
      setStageDifferentials(prev => ({
        ...prev,
        [activeStage.id]: {
          text,
          submitted: true,
          submittedAt: new Date().toISOString(),
        },
      }));
      setShowConfirmSubmit(null);
    } catch {
      setSubmitError('No se ha podido sellar la respuesta en el servidor. Inténtalo de nuevo antes de avanzar.');
    } finally {
      setSealingResponse(false);
    }
  };

  const handleCaseMaterialCopy = (event: ClipboardEvent<HTMLElement>) => {
    const target = event.target instanceof Element ? event.target : null;
    const scopeElement = target?.closest<HTMLElement>('[data-copy-scope]');
    if (!scopeElement) return;
    const selectedText = window.getSelection()?.toString() || '';
    if (selectedText.length > 0) {
      void recordClipboardEvent(
        'copy_case_material',
        activeStage.id,
        selectedText.length,
        scopeElement.dataset.copyScope || 'case-material',
      );
    }
  };

  // Dynamic closure clinical pearls
  const getEndingPearls = () => {
    if (activeCase.id === 'CASO-2-FJD-2026') {
      return [
        {
          id: 1,
          title: "Transmisión y Agente Causal de la Hidatidosis:",
          text: "La hidatidosis o equinococosis quística es una zoonosis cosmopolita adquirida por la ingesta accidental de huevos de la tenia Echinococcus (principalmente Echinococcus granulosus para la forma quística y E. multilocularis para la alveolar) a través de agua o alimentos contaminados. Dado que el humano actúa como hospedador intermediario accidental, el examen de parásitos en heces humanas siempre es negativo para esta tenia."
        },
        {
          id: 2,
          title: "Distribución Orgánica y Mecanismo Clínico Dual:",
          text: "El parásito asienta principalmente en el hígado (62%), seguido del pulmón (20%), cursando de forma silente durante años. Las manifestaciones clínicas aparecen finalmente por dos mecanismos: el efecto de masa local (crecimiento del quiste con compresión de estructuras vecinas o de la vía biliar) o por fenómenos inmunoalérgicos (urticaria, prurito, crisis de broncoespasmo o choque anafiláctico grave) debidos a micro-fugas o rotura de la pared del quiste."
        },
        {
          id: 3,
          title: "Sospecha Bioquímica de Masa Ocupante de Espacio:",
          text: "Un perfil de colestasis disociada (marcada elevación de Fosfatasa Alcalina y GGT, con transaminasas cuasimormales y bilirrubina conservada) junto a una hepatomegalia física, sugiere con alta probabilidad la presencia de una masa ocupante de espacio hepática, lo que prioriza la realización urgente de una ecografía abdominal."
        },
        {
          id: 4,
          title: "Diagnóstico Multimodal y Clasificación de la OMS:",
          text: "El diagnóstico de certeza es combinado, requiriendo pruebas de imagen y serología por ELISA o hemaglutinación (sensibilidad >85%). Resulta crucial clasificar el quiste por ecografía siguiendo los estadios de actividad de la OMS (activos CE1 y CE2; de transición CE3a y CE3b; inactivos CE4 y CE5), ya que de ello depende directamente el abordaje terapéutico."
        },
        {
          id: 5,
          title: "Estadio Activo CE2 y Contraindicación del PAIR:",
          text: "Los quistes activos multiloculados con vesículas hijas en su interior (CE2) y los quistes gigantes (>10 cm) contraindican estrictamente la punción y evacuación percutánea PAIR por el riesgo crítico de fuga anafiláctica o siembra secundaria. Para estos pacientes se prefiere el abordaje mediante cirugía de resección completa (cistectomía total cerrada abierta o laparoscópica)."
        },
        {
          id: 6,
          title: "Papel de la Quimioprofilaxis con Albendazol:",
          text: "El albendazol (800 mg al día VO) debe administrarse siempre acompañando a comidas grasas, lo que incrementa su biodisponibilidad y abasto terapéutico enteral hasta un 300%. Es mandatorio emplearlo como profilaxis perioperatoria (una semana previa a la cirugía y manteniéndose durante dos meses posteriores) para prevenir recidivas a causa de micro-fugas o vertido accidental de fluido hidatídico durante la intervención."
        }
      ];
    } else {
      // Default: Amebiasis
      return [
        {
          id: 1,
          title: "Razonamiento del Síndrome Febril Tropical:",
          text: "Ante un pico febril elevado tras la estancia en zona endémica, descartar Malaria/Paludismo mediante frotis seriados y gota gruesa es la prioridad clínica inicial absoluta, independientemente de la profilaxis realizada."
        },
        {
          id: 2,
          title: "Sospecha de Absceso Hepático de Origen Amebiano (AHA):",
          text: "Representa la manifestación extraintestinal más común de la infección por Entamoeba histolytica. Debe sospecharse activamente ante fiebre persistente, dolor en hipocondrio derecho y hepatomegalia con colestasis moderada, recordando que la disentería clínica activa está ausente en más de un 80% de los pacientes."
        },
        {
          id: 3,
          title: "Criterios de Drenaje Percutáneo Evacuador:",
          text: "El tratamiento con amebicidas es habitualmente exitoso, pero el drenaje por radiología intervencionista está estrictamente indicado ante un diámetro de colección masivo (>5-10 cm), riesgo de rotura inminente hacia peritoneo o pericardio (lóbulo izquierdo), o fracaso de la respuesta médica inicial tras 72 horas."
        },
        {
          id: 4,
          title: "Tratamiento Secuencial Bifásico Obligatorio:",
          text: "La pauta con un amebicida tisular (como Metronidazol) erradica la fase hepática pero resulta insuficiente contra el nicho colónico. Es mandatorio completar siempre el tratamiento de forma ambulatoria con un amebicida luminal (como la Paramomicina, 500 mg cada 8 horas durante 7 días) para destruir quistes residuales de la mucosa intestinal y evitar así rebrotes o la transmisión en la comunidad."
        }
      ];
    }
  };

  if (showFacultyDashboard && isFaculty && profile) {
    return (
      <Suspense fallback={<div className="min-h-screen grid place-items-center bg-slate-50 text-sm text-slate-500">Cargando área docente…</div>}>
        <FacultyDashboard profile={profile} onBack={() => setShowFacultyDashboard(false)} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Editorial Navigation Banner */}
      <header className="bg-white border-b border-teal-200/40 sticky top-0 z-40 px-4 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div 
              className="bg-[#00a396] hover:bg-[#008c81] transition-colors text-white w-10 h-10 rounded-xl flex items-center justify-center font-extrabold font-sans text-[11px] tracking-tighter cursor-pointer shadow-xs" 
              onClick={handleGoToSelection}
            >
              UAM
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#008785] font-mono">
                  MÁSTER MEDICINA TROPICAL • UAM
                </span>
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                <span className="text-[9px] font-bold text-[#eb5d20] uppercase font-mono">
                  GIANT SEIMC
                </span>
              </div>
              <h1 className="text-xs md:text-sm font-bold text-slate-800 font-sans tracking-tight leading-none mt-0.5">
                Simulador Clínico del Razonamiento Médico
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isFaculty && (
              <button
                onClick={() => setShowFacultyDashboard(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Área docente</span>
              </button>
            )}
            {selectedCaseId !== null && (
              <button
                onClick={handleGoToSelection}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Volver a Casos</span>
              </button>
            )}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] text-slate-500 bg-slate-50 rounded-lg border border-slate-200">
              <User className="w-3.5 h-3.5 text-teal-600" />
              <span className="max-w-36 truncate">{profile?.displayName}</span>
            </div>
            <button onClick={() => void handleSignOut()} title="Cerrar sesión" className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col justify-center">
        {(demoMode || syncError) && (
          <div className={`mb-4 max-w-3xl w-full mx-auto text-[11px] rounded-xl border px-3.5 py-2.5 ${syncError ? 'bg-rose-50 border-rose-100 text-rose-800' : 'bg-amber-50 border-amber-100 text-amber-800'}`}>
            {syncError || 'Modo local: la interfaz se puede probar, pero los datos no se comparten con el profesorado.'}
          </div>
        )}
        {selectedCaseId === null ? (
          /* Case Selection Screen */
          <CaseSelection 
            cases={allCases}
            completedCases={completedCases}
            onSelectCase={(id) => {
              setSelectedCaseId(id);
              setStarted(false);
              setCurrentStageIdx(0);
              setSolvedStages([]);
              setFinished(false);
              setShowLearningScreen(false);
              setAttemptsMap({});
              setShowConfirmSubmit(null);
              setSubmitError(null);
              reinitStageDifferentials(id);
            }}
            onResetProgress={handleResetProgress}
          />
        ) : !started ? (
          /* Introduction Overlay */
          <div className="space-y-3">
            <CaseIntro
              caseStudy={activeCase}
              onStart={() => void handleStartCase()}
            />
            {sessionStarting && <p className="text-center text-xs text-teal-700">Creando sesión evaluable…</p>}
            {submitError && <p className="max-w-2xl mx-auto text-center text-xs text-rose-700 bg-rose-50 border border-rose-100 rounded-xl p-3">{submitError}</p>}
          </div>
        ) : finished ? (
          /* Case Completion / Concluding CPC */
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto border border-slate-100 bg-white rounded-3xl overflow-hidden shadow-xl p-8 text-center space-y-6"
          >
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-emerald-50 rounded-full border border-emerald-100 flex items-center justify-center text-emerald-500 animate-bounce">
                <Award className="w-8 h-8" />
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-100 uppercase">
                Caso Finalizado con Éxito
              </span>
              <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-800 leading-tight">
                {activeCase.title}
              </h2>
              <p className="text-[11px] text-slate-400 font-mono font-bold uppercase tracking-wider mt-1">
                DIVISIÓN DE ENFERMEDADES INFECCIOSAS
              </p>
            </div>

            <div className="bg-slate-50 p-6 md:p-8 rounded-3xl text-left border border-teal-100 shadow-xs font-serif leading-relaxed text-xs md:text-[13.5px] text-slate-600 space-y-5">
              <div className="flex items-center gap-2 border-b border-teal-200/45 pb-3">
                <Sparkles className="w-5 h-5 text-teal-600 animate-pulse" />
                <h4 className="font-sans font-extrabold text-slate-900 uppercase tracking-wider text-xs md:text-sm">
                  Puntos de Aprendizaje Clave (Clinical Learning Objectives)
                </h4>
              </div>
              <ul className="space-y-4 font-serif text-slate-700">
                {getEndingPearls().map((pearl) => (
                  <li key={pearl.id} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-teal-50 text-teal-600 border border-teal-100 text-[10.5px] font-sans font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {pearl.id}
                    </span>
                    <div>
                      <strong className="font-sans text-slate-900 text-xs md:text-[13px] block font-bold mb-0.5">
                        {pearl.title}
                      </strong>
                      <span className="text-slate-600 leading-relaxed block">
                        {pearl.text}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <StudentReport
              attemptsMap={attemptsMap}
              stageDifferentials={stageDifferentials}
              caseId={activeCase.id}
              caseTitle={activeCase.title}
              stages={activeCase.stages}
              onRestart={handleRestart}
              studentName={profile?.displayName || 'Sin identificar'}
              studentId={profile?.studentCode || 'Sin código'}
              sessionId={completedSessionId}
              syncState={syncState}
            />

            <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center">
              <button
                onClick={handleRestart}
                className="px-6 py-2.5 bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-200 transition-all cursor-pointer"
              >
                Volver a Evaluar este Caso
              </button>
              <button
                onClick={handleGoToSelection}
                className="px-6 py-2.5 bg-[#00a396] hover:bg-[#008c81] text-white text-xs font-semibold rounded-xl transition-all shadow-md cursor-pointer"
              >
                Ir a la Selección de Casos
              </button>
            </div>
          </motion.div>
        ) : showLearningScreen ? (
          /* Módulo de Aprendizaje Screen */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <div className="bg-teal-50 border border-teal-100 p-5 rounded-2xl flex items-start gap-3 text-teal-900 shadow-3xs">
              <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div className="text-left space-y-1">
                <h4 className="font-sans font-bold text-teal-800 text-xs uppercase tracking-wider">¡Fases del Simulador Completadas!</h4>
                <p className="text-xs text-slate-700 font-serif leading-relaxed">
                  Has resuelto con éxito la evaluación interactiva de las tres primeras fases. Antes de ver tus resultados clínicos y descargar tu reporte de evaluación, repasa detenidamente este <strong>Módulo de Aprendizaje Teórico de la Universidad Autónoma de Madrid</strong> para consolidar tus conocimientos.
                </p>
              </div>
            </div>

            <LearningModule caseId={activeCase.id} />

            <div className="flex justify-end pt-2">
              <motion.button
                onClick={async () => {
                  const closedSessionId = sessionId;
                  await endSession('completed');
                  setCompletedSessionId(closedSessionId);
                  setFinished(true);
                  setShowLearningScreen(false);
                  
                  // Save completion of this case to local storage
                  if (!completedCases.includes(activeCase.id)) {
                    const newCompleted = [...completedCases, activeCase.id];
                    setCompletedCases(newCompleted);
                    localStorage.setItem('uam_completed_cases', JSON.stringify(newCompleted));
                  }
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#00a396] hover:bg-[#008c81] text-white text-xs font-bold rounded-xl transition-all shadow-md cursor-pointer uppercase tracking-widest"
              >
                <span>Siguiente: Ver Puntos Clave e Informe</span>
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        ) : (
          /* Main Interactive Case Screen */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left side column: Narrative & Questions & Visualizer */}
            <div className="lg:col-span-8 space-y-6" onCopy={handleCaseMaterialCopy}>
              
              {/* Timeline Flow Tracker */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center md:justify-between overflow-x-auto gap-4 shadow-2xs scrollbar-none">
                <div className="flex items-center gap-2 shrink-0">
                  <Layers className="w-4 h-4 text-slate-400" />
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">Hito Clínico:</span>
                </div>
                <div className="flex items-center gap-2">
                  {activeCase.stages.map((stg, idx) => {
                    const isPassed = solvedStages.includes(stg.id);
                    const isActive = idx === currentStageIdx;
                    const canClick = idx === 0 || solvedStages.includes(activeCase.stages[idx - 1].id);

                    return (
                      <div key={stg.id} className="flex items-center">
                        <button
                          onClick={() => handleGoToStage(idx)}
                          disabled={!canClick}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold font-mono border transition-all ${
                            isActive
                              ? 'bg-slate-900 text-white border-slate-900 scale-105 shadow-xs font-bold'
                              : isPassed
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : canClick
                              ? 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 cursor-pointer'
                              : 'bg-slate-100 text-slate-300 border-slate-100 cursor-not-allowed'
                          }`}
                        >
                          {isPassed ? '✓ ' : ''}Fase {idx + 1}
                        </button>
                        {idx < activeCase.stages.length - 1 && (
                          <ChevronRight className="w-3 h-3 text-slate-300 mx-1 shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stage description sheet */}
              <div className="border border-slate-200 rounded-2xl bg-white shadow-xs p-5 md:p-6 space-y-5">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-widest font-bold text-[#008785] block uppercase">
                    Evolución del Caso
                  </span>
                  <h2 className="text-base md:text-lg font-serif font-bold text-slate-800 leading-snug">
                    {activeStage.title}
                  </h2>
                </div>

                <p data-copy-scope={`case-narrative-stage-${activeStage.id}`} className="text-xs md:text-sm font-serif text-slate-600 leading-relaxed whitespace-pre-wrap">
                  {formatItalics(activeStage.narrative)}
                </p>

                {/* Show clinical image mockup if exists */}
                {activeStage.imageUrls && activeStage.imageUrls.map((imageUrl, idx) => {
                  const override = resolveAsset(activeStage.id, idx);
                  const resolvedUrl = override?.downloadUrl || imageUrl;
                  const originalCaption = activeStage.imageCaptions?.[idx];
                  const resolvedCaption = override?.caption || originalCaption;
                  return (
                    <div key={idx} data-copy-scope={`case-image-stage-${activeStage.id}-${idx + 1}`} className="space-y-2 pt-2">
                      <InteractiveStudy id={resolvedUrl} alt={resolvedCaption} />
                      {resolvedCaption && (
                        <p className="text-[10.5px] leading-relaxed text-slate-400 font-serif italic text-center px-4">
                          {formatItalics(resolvedCaption)}
                        </p>
                      )}
                    </div>
                  );
                })}

                {/* Lab table if exists */}
                {activeStage.labs && (
                  <div data-copy-scope={`case-labs-stage-${activeStage.id}`} className="pt-2 animate-fade-in">
                    <LabTable labs={activeStage.labs} />
                  </div>
                )}
              </div>

              {/* Sección de Diagnóstico Diferencial de la Fase */}
              {activeStage.question && (
                <div className="border border-slate-200 rounded-2xl bg-white shadow-xs p-5 md:p-6 space-y-4 animate-fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono tracking-widest font-bold text-amber-600 block uppercase">
                        🧠 Razonamiento Clínico Avanzado
                      </span>
                      <h3 className="text-sm md:text-base font-bold text-slate-800 leading-snug font-sans flex items-center gap-1.5">
                        {currentStageIdx === 1 ? 'Orientación terapéutica: Fase 2' : `Diagnóstico Diferencial: Fase ${currentStageIdx + 1}`}
                      </h3>
                    </div>
                    {isDiffSubmitted ? (
                      <span className="self-start sm:self-center inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                        <Lock className="w-3.5 h-3.5" /> Grabado e Inalterable
                      </span>
                    ) : (
                      <span className="self-start sm:self-center inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100 animate-pulse">
                        ✍️ Registro Pendiente
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 font-serif leading-relaxed">
                    {isDiffSubmitted 
                      ? (currentStageIdx === 1
                          ? 'Tus propuestas de actuación y pruebas complementarias han sido archivadas y blindadas para esta fase. Puedes ver la evolución de tu diario clínico en la pestaña "Bloc de Notas" de la derecha.'
                          : 'Tus sospechas diagnósticas e hipótesis diferenciadoras han sido archivadas y blindadas para esta fase. Puedes ver la evolución de tu diario clínico en la pestaña "Bloc de Notas" de la derecha.')
                      : (currentStageIdx === 1
                          ? 'Redacta a continuación cuál sería tu actitud y si realizarías alguna prueba complementaria más antes de desbloquear la pregunta de esta fase. Al enviar tu respuesta, quedará grabada sin posibilidad de editarla retrospectivamente.'
                          : 'Redacta a continuación tu razonamiento diferencial sobre el caso con las pruebas que llevamos antes de desbloquear la pregunta del caso. Plantea sospechas alternativas justificándolo con los signos vitales, antecedentes y hallazgos. Según avances, irás reduciendo las posibilidades diagnósticas, quedándote con un diagnóstico final en la fase 3. Al enviar tu respuesta, quedará grabada sin posibilidad de editarla retrospectivamente.')}
                  </p>

                  {!isDiffSubmitted ? (
                    <div className="space-y-3">
                      <textarea
                        value={stageDifferentials[activeStage.id]?.text || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSubmitError(null);
                          setStageDifferentials(prev => ({
                            ...prev,
                            [activeStage.id]: {
                              ...prev[activeStage.id],
                              text: val
                            }
                          }));
                        }}
                        onPaste={(event) => {
                          const pastedText = event.clipboardData.getData('text');
                          void recordClipboardEvent(
                            'paste_into_answer',
                            activeStage.id,
                            pastedText.length,
                            `reasoning-stage-${activeStage.id}`,
                          );
                        }}
                        onCopy={(event) => {
                          const start = event.currentTarget.selectionStart || 0;
                          const end = event.currentTarget.selectionEnd || 0;
                          void recordClipboardEvent(
                            'copy_from_answer',
                            activeStage.id,
                            Math.abs(end - start),
                            `reasoning-stage-${activeStage.id}`,
                          );
                        }}
                        placeholder={
                          currentStageIdx === 0 
                            ? 'Ej: El paciente presenta manifestaciones agudas compatibles con síndrome febril de origen tropical. Considerando la exposición de viajes, mis sospechas clínicas diferenciales priorizan...' 
                            : currentStageIdx === 1
                              ? 'Ej: Ante la confirmación clínico-radiológica de un quiste hidatídico gigante activo, mi actitud terapéutica de elección sería iniciar profilaxis con albendazol antes de plantear la resección quirúrgica, y solicitaría una...'
                              : 'Ej: Con el agente etiológico final confirmado plenamente por pruebas avanzadas, la pauta de tratamiento debe coordinarse secuencialmente para erradicar focos activos y prevenir recurrencias tardías...'
                        }
                        className="w-full min-h-[140px] p-4 text-xs md:text-sm font-serif bg-yellow-50/10 border border-slate-200 rounded-xl focus:ring-1 focus:ring-amber-400 focus:outline-hidden text-slate-800 placeholder-slate-400"
                      />

                      {submitError && (
                        <div className="p-3 bg-rose-50 border border-rose-100 text-rose-800 rounded-xl text-xs flex items-center gap-2 animate-fade-in font-sans font-medium">
                          ⚠️ {submitError}
                        </div>
                      )}

                      {showConfirmSubmit === activeStage.id ? (
                        <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl space-y-3 animate-fade-in">
                          <p className="text-xs font-serif text-amber-900 leading-relaxed font-semibold">
                            {currentStageIdx === 1 
                              ? '¿Confirmas que deseas enviar y sellar esta orientación terapéutica? Tu respuesta quedará registrada en el apartado bloc de notas.'
                              : '¿Confirmas que deseas enviar y sellar este diagnóstico diferencial? Tu respuesta quedará registrada en el apartado bloc de notas.'}
                          </p>
                          <div className="flex items-center gap-2 justify-end">
                            <button
                              onClick={() => setShowConfirmSubmit(null)}
                              className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                            >
                              Cancelar
                            </button>
                            <button
                              onClick={() => void handleSealDifferential()}
                              disabled={sealingResponse}
                              className="px-3.5 py-1.5 bg-[#00a396] hover:bg-[#008c81] text-white text-xs font-bold rounded-lg transition-colors shadow-xs cursor-pointer"
                            >
                              {sealingResponse ? 'Sellando…' : 'Sí, Enviar'}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="text-[10px] text-slate-400 font-mono">
                            Se grabará tu respuesta para la evaluación final ({(stageDifferentials[activeStage.id]?.text || '').trim().length} caracteres)
                          </span>
                          <button
                            onClick={() => {
                              const textLength = (stageDifferentials[activeStage.id]?.text || '').trim().length;
                              if (textLength < 5) {
                                setSubmitError(currentStageIdx === 1 
                                  ? 'Por favor, redacta tu actitud/pruebas con al menos unas palabras (mínimo 5 caracteres) antes de enviar.'
                                  : 'Por favor, redacta tus sospechas con al menos unas palabras (mínimo 5 caracteres) antes de enviar.'
                                );
                                return;
                              }
                              setShowConfirmSubmit(activeStage.id);
                              setSubmitError(null);
                            }}
                            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white text-xs font-semibold rounded-xl transition-all shadow-xs cursor-pointer inline-flex items-center justify-center gap-1.5 self-end"
                          >
                            <Send className="w-3.5 h-3.5" /> {currentStageIdx === 1 ? 'Enviar orientación' : 'Enviar diagnóstico'}
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl italic text-xs md:text-sm font-serif text-slate-600 whitespace-pre-wrap leading-relaxed">
                      {stageDifferentials[activeStage.id]?.text || '(No se registró texto)'}
                    </div>
                  )}
                </div>
              )}

              {/* Question card */}
              {activeStage.question ? (
                <div data-copy-scope={`case-question-stage-${activeStage.id}`} className="relative">
                  {!isDiffSubmitted && (
                    <div className="absolute inset-0 bg-slate-50/75 backdrop-blur-[1.5px] z-20 rounded-2xl flex flex-col items-center justify-center p-6 text-center select-none border border-dashed border-slate-300">
                      <div className="bg-amber-50 p-3 rounded-full border border-amber-100 mb-2">
                        <Lock className="w-5 h-5 text-amber-600 animate-pulse" />
                      </div>
                      <h4 className="font-sans font-extrabold text-xs md:text-sm text-slate-800">
                        Pregunta Clínica Bloqueada
                      </h4>
                      <p className="text-[11px] md:text-xs text-slate-500 font-serif max-w-sm mt-1 leading-relaxed">
                        Para analizar tus opciones y contestar la pregunta de esta fase, redacta y sella primero tu <strong>{currentStageIdx === 1 ? 'Orientación Terapéutica' : 'Diagnóstico Diferencial'}</strong> arriba.
                      </p>
                    </div>
                  )}
                  <QuestionCard
                    question={activeStage.question}
                    onCorrectAnswer={handleCorrectAnswer}
                    isUnlocked={isUnlocked}
                    onNextStage={handleNextStage}
                    isLastStage={isLastStage}
                    onAttempt={(questionId, selectedIndices, correct, attemptNumber) => {
                      void recordQuestionAttempt(activeStage.id, questionId, selectedIndices, correct, attemptNumber);
                    }}
                  />
                </div>
              ) : (
                /* No question mode (e.g. Fase III) */
                <div className="border border-slate-200 bg-white rounded-2xl p-5 md:p-6 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4 animate-fade-in">
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] font-mono tracking-widest font-bold text-[#00a396] block uppercase">
                      Hito Alcanzado
                    </span>
                    <h3 className="text-sm font-sans font-bold text-slate-800">
                      Fase III Completada
                    </h3>
                    <p className="text-xs text-slate-500 font-serif leading-relaxed">
                      Ha finalizado el análisis clínico-terapéutico de las fases de este caso. Avance al módulo de aprendizaje de la UAM para ver la recapitulación teórica completa y descargar su informe final.
                    </p>
                  </div>
                  <motion.button
                    onClick={handleNextStage}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00a396] hover:bg-[#008c81] text-white text-xs font-semibold rounded-xl transition-all shadow-md active:bg-[#017067] cursor-pointer shrink-0"
                  >
                    <span>Finalizar Caso y ver Módulo de Aprendizaje</span>
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>
              )}
            </div>

            {/* Right side column: Demographics and clinical logs */}
            <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-6">
              <SidebarRecord 
                record={activeCase.patientRecord} 
                caseId={activeCase.id}
                currentStage={currentStageIdx + 1}
                totalStages={activeCase.stages.length}
                stageDifferentials={stageDifferentials}
                setStageDifferentials={setStageDifferentials}
              />
            </div>
          </div>
        )}
      </main>

      {/* Editorial Scholarly Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 px-4 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-serif italic font-bold text-slate-700">CPCS</span>
            <span>• Casos Clínicos de Razonamiento Avanzado</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[10px]">
            <span>Estándares de Educación Médica Continuada (CME)</span>
            <span>•</span>
            <span>Versión 2.2.0-Sim</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
