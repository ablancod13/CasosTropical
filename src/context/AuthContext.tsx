import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { AlertTriangle, BookOpenCheck, LogIn, ShieldCheck } from 'lucide-react';
import { firebaseAuth, firebaseEnabled, firestore, studentEmailDomain } from '../lib/firebase';
import { UserProfile } from '../types';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  demoMode: boolean;
  isFaculty: boolean;
  signIn: (identifier: string, password: string) => Promise<void>;
  startDemo: (displayName: string, studentCode: string) => void;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const DEMO_PROFILE_KEY = 'uam_demo_profile';

const normaliseIdentifier = (identifier: string) => {
  const value = identifier.trim().toLowerCase();
  return value.includes('@') ? value : `${value}@${studentEmailDomain}`;
};

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    if (firebaseEnabled) return null;
    try {
      const saved = localStorage.getItem(DEMO_PROFILE_KEY);
      return saved ? JSON.parse(saved) as UserProfile : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(firebaseEnabled);

  useEffect(() => {
    if (!firebaseAuth || !firestore) {
      setLoading(false);
      return;
    }

    return onAuthStateChanged(firebaseAuth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setProfile(null);
        setLoading(false);
        return;
      }

      try {
        const snapshot = await getDoc(doc(firestore, 'users', nextUser.uid));
        const stored = snapshot.exists() ? snapshot.data() : {};
        setProfile({
          uid: nextUser.uid,
          role: stored.role === 'faculty' ? 'faculty' : 'student',
          displayName: stored.displayName || nextUser.displayName || nextUser.email || 'Usuario',
          studentCode: stored.studentCode || nextUser.email?.split('@')[0] || nextUser.uid,
          email: nextUser.email || undefined,
        });
      } catch {
        setProfile({
          uid: nextUser.uid,
          role: 'student',
          displayName: nextUser.displayName || nextUser.email || 'Usuario',
          studentCode: nextUser.email?.split('@')[0] || nextUser.uid,
          email: nextUser.email || undefined,
        });
      } finally {
        setLoading(false);
      }
    });
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    profile,
    loading,
    demoMode: !firebaseEnabled,
    isFaculty: profile?.role === 'faculty',
    signIn: async (identifier, password) => {
      if (!firebaseAuth) throw new Error('Firebase no está configurado.');
      await signInWithEmailAndPassword(firebaseAuth, normaliseIdentifier(identifier), password);
    },
    startDemo: (displayName, studentCode) => {
      const demoProfile: UserProfile = {
        uid: `demo-${studentCode.trim().toLowerCase()}`,
        role: 'student',
        displayName: displayName.trim(),
        studentCode: studentCode.trim(),
      };
      localStorage.setItem(DEMO_PROFILE_KEY, JSON.stringify(demoProfile));
      setProfile(demoProfile);
    },
    signOutUser: async () => {
      if (firebaseAuth) await signOut(firebaseAuth);
      localStorage.removeItem(DEMO_PROFILE_KEY);
      setProfile(null);
      setUser(null);
    },
  }), [user, profile, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth debe utilizarse dentro de AuthProvider.');
  return value;
};

export const AuthGate: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { profile, loading, demoMode, signIn, startDemo } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [acceptedNotice, setAcceptedNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return <div className="min-h-screen grid place-items-center bg-slate-50 text-sm text-slate-500">Cargando acceso seguro…</div>;
  }
  if (profile) return <>{children}</>;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!acceptedNotice) {
      setError('Debes confirmar que has leído la información sobre el registro de actividad.');
      return;
    }
    if (!identifier.trim() || (demoMode && !displayName.trim())) {
      setError('Completa los datos de identificación.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      if (demoMode) startDemo(displayName, identifier);
      else await signIn(identifier, password);
    } catch {
      setError('No se ha podido iniciar sesión. Revisa el usuario y la contraseña.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 grid place-items-center p-4 font-sans">
      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-teal-900 text-white px-6 py-5 flex items-start gap-3">
          <BookOpenCheck className="w-6 h-6 text-teal-300 shrink-0" />
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-teal-300">Máster Medicina Tropical · UAM</p>
            <h1 className="font-bold text-lg">Acceso al simulador clínico</h1>
          </div>
        </div>
        <div className="p-6 space-y-5">
          {demoMode && (
            <div className="flex gap-2.5 p-3 rounded-xl border border-amber-200 bg-amber-50 text-xs text-amber-900">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span><strong>Modo local de demostración:</strong> las respuestas no se enviarán al profesorado hasta conectar Firebase en Google AI Studio.</span>
            </div>
          )}

          {demoMode && (
            <label className="block space-y-1.5 text-xs font-semibold text-slate-700">
              <span>Nombre y apellidos</span>
              <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-teal-500/30" autoComplete="name" />
            </label>
          )}
          <label className="block space-y-1.5 text-xs font-semibold text-slate-700">
            <span>{demoMode ? 'Código de estudiante' : 'Usuario, código o correo'}</span>
            <input value={identifier} onChange={(event) => setIdentifier(event.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-teal-500/30" autoComplete="username" />
          </label>
          {!demoMode && (
            <label className="block space-y-1.5 text-xs font-semibold text-slate-700">
              <span>Contraseña</span>
              <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-teal-500/30" autoComplete="current-password" />
            </label>
          )}

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] leading-relaxed text-slate-600 space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-800"><ShieldCheck className="w-4 h-4 text-teal-600" /> Información sobre la evaluación</div>
            <p>La plataforma registra respuestas, intentos, tiempo total y tiempo con la página activa o en segundo plano. También registra el número y tamaño de operaciones de copiar o pegar, sin guardar por separado el contenido del portapapeles. Son indicadores para revisión docente, no una prueba automática de conducta indebida.</p>
            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" checked={acceptedNotice} onChange={(event) => setAcceptedNotice(event.target.checked)} className="mt-0.5" />
              <span>He leído esta información y el aviso de privacidad facilitado por la UAM.</span>
            </label>
          </div>

          {error && <p className="text-xs text-rose-700 bg-rose-50 border border-rose-100 rounded-xl p-3">{error}</p>}
          <button disabled={submitting} className="w-full inline-flex justify-center items-center gap-2 px-4 py-3 rounded-xl bg-[#00a396] hover:bg-[#008c81] disabled:opacity-60 text-white text-xs font-bold transition-colors">
            <LogIn className="w-4 h-4" /> {submitting ? 'Accediendo…' : 'Acceder al simulador'}
          </button>
        </div>
      </form>
    </main>
  );
};
