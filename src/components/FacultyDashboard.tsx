import React, { useEffect, useMemo, useState } from 'react';
import {
  collection,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Clock3,
  Download,
  FileImage,
  RefreshCw,
  ShieldAlert,
  Upload,
  Users,
} from 'lucide-react';
import { allCases } from '../data/cases';
import { firebaseApp, firebaseStorageEnabled, firestore } from '../lib/firebase';
import { CaseAssetOverride, CaseSessionRecord, UserProfile } from '../types';
import { assetOverrideId, useCaseAssets } from '../hooks/useCaseAssets';

interface FacultyDashboardProps {
  profile: UserProfile;
  onBack: () => void;
}

interface SealedResponse {
  stageId: number;
  text: string;
  characterCount: number;
  clientSubmittedAt: string;
  timing?: { activeMs?: number; awayMs?: number; focusLossCount?: number };
  clipboard?: {
    pasteIntoAnswerCount?: number;
    pastedCharacterCount?: number;
    copyFromAnswerCount?: number;
  };
}

interface AuditEvent {
  type: string;
  stageId: number;
  correct?: boolean;
  characterCount?: number;
}

const firebaseStorage = firebaseApp && firebaseStorageEnabled ? getStorage(firebaseApp) : null;

const formatDuration = (milliseconds = 0) => {
  const totalSeconds = Math.max(0, Math.round(milliseconds / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
};

const timestampToText = (value: unknown, fallback?: string) => {
  if (value && typeof value === 'object' && 'toDate' in value && typeof value.toDate === 'function') {
    return value.toDate().toLocaleString('es-ES');
  }
  return fallback ? new Date(fallback).toLocaleString('es-ES') : '—';
};

const csvCell = (value: unknown) => `"${String(value ?? '').replaceAll('"', '""')}"`;

const totalMetric = (session: CaseSessionRecord, key: string) =>
  Object.values(session.stages || {}).reduce((sum, stage) => {
    const value = (stage as Record<string, unknown>)[key];
    return sum + (typeof value === 'number' ? value : 0);
  }, 0);

const SessionDetail: React.FC<{ session: CaseSessionRecord }> = ({ session }) => {
  const [responses, setResponses] = useState<SealedResponse[]>([]);
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firestore) return;
    Promise.all([
      getDocs(collection(firestore, 'caseSessions', session.id, 'responses')),
      getDocs(collection(firestore, 'caseSessions', session.id, 'events')),
    ])
      .then(([responseSnapshot, eventSnapshot]) => {
        setResponses(
          responseSnapshot.docs.map((item) => item.data() as SealedResponse).sort((a, b) => a.stageId - b.stageId),
        );
        setEvents(eventSnapshot.docs.map((item) => item.data() as AuditEvent));
      })
      .finally(() => setLoading(false));
  }, [session.id]);

  if (loading) return <div className="p-4 text-xs text-slate-500">Cargando respuestas selladas…</div>;
  const immutableAttempts = events.filter((event) => event.type === 'question_attempt').length;
  const immutableCopies = events.filter((event) => event.type === 'copy_case_material').length;
  const immutablePastes = events.filter((event) => event.type === 'paste_into_answer').length;
  return (
    <div className="bg-slate-50 border-t border-slate-200 p-4 md:p-5 space-y-4">
      <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
        <span className="bg-white border border-slate-200 rounded-lg p-2">Intentos registrados: {immutableAttempts}</span>
        <span className="bg-white border border-slate-200 rounded-lg p-2">Copias de material: {immutableCopies}</span>
        <span className="bg-white border border-slate-200 rounded-lg p-2">Pegados en respuestas: {immutablePastes}</span>
      </div>
      {responses.length === 0 && <p className="text-xs text-slate-500">Todavía no hay respuestas selladas.</p>}
      {responses.map((response) => {
        const pasted = response.clipboard?.pastedCharacterCount || 0;
        const ratio = response.characterCount > 0 ? Math.min(100, Math.round((pasted / response.characterCount) * 100)) : 0;
        return (
          <article key={response.stageId} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-bold text-slate-800">Fase {response.stageId} · respuesta inmutable</h4>
              <span className="text-[10px] font-mono text-slate-500">{timestampToText(null, response.clientSubmittedAt)}</span>
            </div>
            <p className="text-xs md:text-sm font-serif text-slate-700 whitespace-pre-wrap leading-relaxed">{response.text}</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-[10px] font-mono">
              <span className="bg-emerald-50 text-emerald-800 rounded-lg p-2">Activo: {formatDuration(response.timing?.activeMs)}</span>
              <span className="bg-slate-100 text-slate-700 rounded-lg p-2">Fuera: {formatDuration(response.timing?.awayMs)}</span>
              <span className="bg-slate-100 text-slate-700 rounded-lg p-2">Pérdidas foco: {response.timing?.focusLossCount || 0}</span>
              <span className="bg-amber-50 text-amber-800 rounded-lg p-2">Pegados: {response.clipboard?.pasteIntoAnswerCount || 0}</span>
              <span className="bg-amber-50 text-amber-800 rounded-lg p-2">Texto pegado aprox.: {ratio}%</span>
            </div>
          </article>
        );
      })}
    </div>
  );
};

const AssetManager: React.FC<{ profile: UserProfile }> = ({ profile }) => {
  const [caseId, setCaseId] = useState(allCases[0].id);
  const activeCase = allCases.find((item) => item.id === caseId) || allCases[0];
  const [stageId, setStageId] = useState(activeCase.stages[0].id);
  const [slotIndex, setSlotIndex] = useState(0);
  const [caption, setCaption] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [state, setState] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string | null>(null);
  const { assets } = useCaseAssets(caseId);

  const selectedStage = activeCase.stages.find((stage) => stage.id === stageId) || activeCase.stages[0];
  const slotCount = Math.max(1, selectedStage.imageUrls?.length || 0);

  const handleCaseChange = (nextCaseId: string) => {
    const nextCase = allCases.find((item) => item.id === nextCaseId) || allCases[0];
    setCaseId(nextCaseId);
    setStageId(nextCase.stages[0].id);
    setSlotIndex(0);
  };

  const handleUpload = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!file || !firestore || !firebaseStorage) {
      setState('error');
      setMessage('Selecciona una imagen y comprueba que Cloud Storage está activado.');
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type) || file.size > 10 * 1024 * 1024) {
      setState('error');
      setMessage('Solo se admiten JPG, PNG, WebP o GIF de hasta 10 MB.');
      return;
    }

    setState('uploading');
    setMessage(null);
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const storagePath = `case-assets/${caseId}/stage-${stageId}/${Date.now()}-${safeName}`;
      const storageReference = ref(firebaseStorage, storagePath);
      await uploadBytes(storageReference, file, { contentType: file.type });
      const downloadUrl = await getDownloadURL(storageReference);
      const override: Omit<CaseAssetOverride, 'id'> = {
        caseId,
        stageId,
        slotIndex,
        downloadUrl,
        storagePath,
        originalName: file.name,
        caption: caption.trim(),
        contentType: file.type,
        size: file.size,
        uploadedBy: profile.uid,
        updatedAt: serverTimestamp(),
      };
      await setDoc(doc(firestore, 'caseAssets', assetOverrideId(caseId, stageId, slotIndex)), override);
      setState('success');
      setMessage('Imagen publicada. Los estudiantes verán esta versión al abrir el caso.');
      setFile(null);
    } catch {
      setState('error');
      setMessage('No se ha podido publicar la imagen. Revisa Storage y sus reglas de seguridad.');
    }
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-5 gap-5">
      <form onSubmit={handleUpload} className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
        <div className="flex items-center gap-2"><FileImage className="w-5 h-5 text-teal-600" /><h3 className="font-bold text-sm">Sustituir o añadir una imagen clínica</h3></div>
        <p className="text-xs text-slate-500">La imagen se guarda en Cloud Storage y la referencia activa en Firestore. El archivo del proyecto no necesita modificarse.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <label className="text-xs space-y-1"><span className="font-semibold">Caso</span><select value={caseId} onChange={(event) => handleCaseChange(event.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 bg-white">{allCases.map((item) => <option key={item.id} value={item.id}>{item.id}</option>)}</select></label>
          <label className="text-xs space-y-1"><span className="font-semibold">Fase</span><select value={stageId} onChange={(event) => { setStageId(Number(event.target.value)); setSlotIndex(0); }} className="w-full p-2.5 rounded-xl border border-slate-200 bg-white">{activeCase.stages.map((stage) => <option key={stage.id} value={stage.id}>Fase {stage.id}</option>)}</select></label>
          <label className="text-xs space-y-1"><span className="font-semibold">Posición</span><select value={slotIndex} onChange={(event) => setSlotIndex(Number(event.target.value))} className="w-full p-2.5 rounded-xl border border-slate-200 bg-white">{Array.from({ length: slotCount }, (_, index) => <option key={index} value={index}>Imagen {index + 1}</option>)}</select></label>
        </div>
        <label className="block text-xs space-y-1"><span className="font-semibold">Archivo desde el ordenador</span><input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(event) => setFile(event.target.files?.[0] || null)} className="block w-full text-xs border border-slate-200 rounded-xl p-2" /></label>
        <label className="block text-xs space-y-1"><span className="font-semibold">Pie de imagen (opcional)</span><textarea value={caption} onChange={(event) => setCaption(event.target.value)} className="w-full min-h-20 p-3 rounded-xl border border-slate-200" placeholder="Si se deja vacío, se conserva el pie original del caso." /></label>
        {message && <p className={`text-xs rounded-xl p-3 border ${state === 'success' ? 'bg-emerald-50 text-emerald-800 border-emerald-100' : 'bg-rose-50 text-rose-800 border-rose-100'}`}>{message}</p>}
        <button disabled={state === 'uploading'} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white text-xs font-bold"><Upload className="w-4 h-4" />{state === 'uploading' ? 'Publicando…' : 'Publicar imagen'}</button>
      </form>

      <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-xs">
        <h3 className="font-bold text-sm">Imágenes sustituidas en este caso</h3>
        {assets.length === 0 && <p className="text-xs text-slate-500">No hay sustituciones publicadas.</p>}
        {assets.map((asset) => (
          <div key={asset.id} className="flex gap-3 border border-slate-100 rounded-xl p-2.5">
            <img src={asset.downloadUrl} alt={asset.caption || asset.originalName} className="w-16 h-16 rounded-lg object-cover bg-slate-100" />
            <div className="min-w-0 text-[11px] text-slate-600"><p className="font-bold text-slate-800">Fase {asset.stageId} · Imagen {asset.slotIndex + 1}</p><p className="truncate">{asset.originalName}</p><p>{Math.round(asset.size / 1024)} KB</p></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const FacultyDashboard: React.FC<FacultyDashboardProps> = ({ profile, onBack }) => {
  const [sessions, setSessions] = useState<CaseSessionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filter, setFilter] = useState('');
  const [activeTab, setActiveTab] = useState<'sessions' | 'assets'>('sessions');

  useEffect(() => {
    if (!firestore) {
      setLoading(false);
      return;
    }
    const sessionsQuery = query(collection(firestore, 'caseSessions'), orderBy('startedAt', 'desc'), limit(200));
    return onSnapshot(sessionsQuery, (snapshot) => {
      setSessions(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })) as CaseSessionRecord[]);
      setLoading(false);
    }, () => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const needle = filter.trim().toLowerCase();
    if (!needle) return sessions;
    return sessions.filter((session) => [session.studentName, session.studentCode, session.caseId, session.status].some((value) => value.toLowerCase().includes(needle)));
  }, [filter, sessions]);

  const exportCsv = () => {
    const header = ['Alumno', 'Código', 'Caso', 'Estado', 'Inicio', 'Fin', 'Tiempo activo ms', 'Tiempo fuera ms', 'Intentos', 'Copias material', 'Pegados respuesta'];
    const rows = filtered.map((session) => [
      session.studentName,
      session.studentCode,
      session.caseId,
      session.status,
      timestampToText(session.startedAt, session.clientStartedAt),
      timestampToText(session.completedAt, session.clientCompletedAt),
      totalMetric(session, 'activeMs'),
      totalMetric(session, 'awayMs'),
      totalMetric(session, 'questionAttempts'),
      session.integrity?.copyCaseMaterialCount || 0,
      session.integrity?.pasteIntoAnswerCount || 0,
    ]);
    const csv = [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `evaluacion_casos_uam_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <header className="bg-teal-950 text-white px-4 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3"><ShieldAlert className="w-6 h-6 text-teal-300" /><div><p className="text-[10px] text-teal-300 font-mono uppercase tracking-widest">Área docente</p><h1 className="font-bold">Revisión de casos clínicos</h1></div></div>
          <button onClick={onBack} className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold bg-white/10 hover:bg-white/15 rounded-xl"><ArrowLeft className="w-4 h-4" /> Volver al simulador</button>
        </div>
      </header>
      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-5">
        <div className="flex gap-2 border-b border-slate-200">
          <button onClick={() => setActiveTab('sessions')} className={`px-4 py-2.5 text-xs font-bold border-b-2 ${activeTab === 'sessions' ? 'border-teal-600 text-teal-700' : 'border-transparent text-slate-500'}`}>Respuestas y actividad</button>
          <button onClick={() => setActiveTab('assets')} className={`px-4 py-2.5 text-xs font-bold border-b-2 ${activeTab === 'assets' ? 'border-teal-600 text-teal-700' : 'border-transparent text-slate-500'}`}>Imágenes de los casos</button>
        </div>

        {activeTab === 'assets' ? <AssetManager profile={profile} /> : (
          <>
            <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-white border border-slate-200 rounded-2xl p-4"><Users className="w-4 h-4 text-teal-600 mb-2" /><p className="text-2xl font-bold">{sessions.length}</p><p className="text-[10px] uppercase text-slate-500">Sesiones</p></div>
              <div className="bg-white border border-slate-200 rounded-2xl p-4"><Clock3 className="w-4 h-4 text-indigo-600 mb-2" /><p className="text-2xl font-bold">{sessions.filter((item) => item.status === 'completed').length}</p><p className="text-[10px] uppercase text-slate-500">Finalizadas</p></div>
              <div className="bg-white border border-slate-200 rounded-2xl p-4"><ShieldAlert className="w-4 h-4 text-amber-600 mb-2" /><p className="text-2xl font-bold">{sessions.filter((item) => (item.integrity?.pasteIntoAnswerCount || 0) > 0).length}</p><p className="text-[10px] uppercase text-slate-500">Con pegado</p></div>
              <div className="bg-white border border-slate-200 rounded-2xl p-4"><RefreshCw className="w-4 h-4 text-slate-600 mb-2" /><p className="text-2xl font-bold">{sessions.filter((item) => item.status === 'in_progress').length}</p><p className="text-[10px] uppercase text-slate-500">En curso</p></div>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-3 justify-between">
                <input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Buscar alumno, código, caso o estado…" className="w-full sm:max-w-md px-3.5 py-2 rounded-xl border border-slate-200 text-xs" />
                <button onClick={exportCsv} className="inline-flex justify-center items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"><Download className="w-4 h-4" /> Exportar resumen CSV</button>
              </div>
              {loading ? <p className="p-5 text-xs text-slate-500">Cargando sesiones…</p> : (
                <div className="divide-y divide-slate-100">
                  {filtered.map((session) => {
                    const isExpanded = expanded === session.id;
                    const flags = (session.integrity?.copyCaseMaterialCount || 0) + (session.integrity?.pasteIntoAnswerCount || 0);
                    return (
                      <div key={session.id}>
                        <button onClick={() => setExpanded(isExpanded ? null : session.id)} className="w-full grid grid-cols-2 md:grid-cols-7 gap-2 p-4 text-left hover:bg-slate-50 items-center">
                          <div className="col-span-2"><p className="text-xs font-bold text-slate-800">{session.studentName}</p><p className="text-[10px] font-mono text-slate-500">{session.studentCode}</p></div>
                          <span className="text-[10px] font-mono">{session.caseId}</span>
                          <span className={`text-[10px] font-bold w-fit px-2 py-1 rounded-full ${session.status === 'completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>{session.status}</span>
                          <span className="text-[10px]">Activo {formatDuration(totalMetric(session, 'activeMs'))}</span>
                          <span className={`text-[10px] ${flags > 0 ? 'text-amber-700 font-bold' : 'text-slate-500'}`}>{flags} señales</span>
                          <span className="justify-self-end">{isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}</span>
                        </button>
                        {isExpanded && <SessionDetail session={session} />}
                      </div>
                    );
                  })}
                  {filtered.length === 0 && <p className="p-5 text-xs text-slate-500">No hay sesiones que coincidan con el filtro.</p>}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
};
