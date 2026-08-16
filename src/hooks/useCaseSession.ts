import { useCallback, useEffect, useRef, useState } from 'react';
import {
  addDoc,
  collection,
  doc,
  increment,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { firestore, firebaseEnabled } from '../lib/firebase';
import { CaseStudy, StageTimingSummary, UserProfile } from '../types';

export type ClipboardAuditType =
  | 'copy_case_material'
  | 'paste_into_answer'
  | 'copy_from_answer';

type SessionEndStatus = 'completed' | 'abandoned' | 'restarted';
type SyncState = 'idle' | 'syncing' | 'synced' | 'error' | 'demo';

interface LocalStageMetrics extends StageTimingSummary {
  enteredAt: string;
}

const emptyMetrics = (): LocalStageMetrics => ({
  activeMs: 0,
  awayMs: 0,
  focusLossCount: 0,
  visitCount: 0,
  questionAttempts: 0,
  pasteIntoAnswerCount: 0,
  pastedCharacterCount: 0,
  copyFromAnswerCount: 0,
  enteredAt: new Date().toISOString(),
});

const isPageActive = () =>
  document.visibilityState === 'visible' && document.hasFocus();

export const useCaseSession = (profile: UserProfile | null) => {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [syncState, setSyncState] = useState<SyncState>(firebaseEnabled ? 'idle' : 'demo');
  const [syncError, setSyncError] = useState<string | null>(null);
  const sessionIdRef = useRef<string | null>(null);
  const currentStageRef = useRef<number>(1);
  const metricsRef = useRef<Record<number, LocalStageMetrics>>({});
  const lastTickRef = useRef(Date.now());
  const wasActiveRef = useRef(true);

  const ensureStage = useCallback((stageId: number) => {
    metricsRef.current[stageId] ||= emptyMetrics();
    return metricsRef.current[stageId];
  }, []);

  const tick = useCallback(() => {
    const now = Date.now();
    const elapsed = Math.max(0, now - lastTickRef.current);
    const metrics = ensureStage(currentStageRef.current);
    if (wasActiveRef.current) metrics.activeMs += elapsed;
    else metrics.awayMs += elapsed;
    lastTickRef.current = now;
  }, [ensureStage]);

  const persistTiming = useCallback(async () => {
    tick();
    const id = sessionIdRef.current;
    if (!id || !firestore) return;
    const stageId = currentStageRef.current;
    const metrics = ensureStage(stageId);
    setSyncState('syncing');
    try {
      await updateDoc(doc(firestore, 'caseSessions', id), {
        currentStageId: stageId,
        [`stages.${stageId}.activeMs`]: metrics.activeMs,
        [`stages.${stageId}.awayMs`]: metrics.awayMs,
        [`stages.${stageId}.focusLossCount`]: metrics.focusLossCount,
        [`stages.${stageId}.visitCount`]: metrics.visitCount,
        lastActivityAt: serverTimestamp(),
      });
      setSyncState('synced');
    } catch {
      setSyncState('error');
      setSyncError('No se ha podido sincronizar el tiempo de actividad.');
    }
  }, [ensureStage, tick]);

  useEffect(() => {
    wasActiveRef.current = isPageActive();
    const updateActivityState = () => {
      tick();
      const nextActive = isPageActive();
      if (wasActiveRef.current && !nextActive) {
        ensureStage(currentStageRef.current).focusLossCount += 1;
      }
      wasActiveRef.current = nextActive;
      void persistTiming();
    };
    const interval = window.setInterval(() => void persistTiming(), 15_000);
    window.addEventListener('focus', updateActivityState);
    window.addEventListener('blur', updateActivityState);
    document.addEventListener('visibilitychange', updateActivityState);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', updateActivityState);
      window.removeEventListener('blur', updateActivityState);
      document.removeEventListener('visibilitychange', updateActivityState);
    };
  }, [ensureStage, persistTiming, tick]);

  const startSession = useCallback(async (caseStudy: CaseStudy) => {
    if (!profile) throw new Error('No hay un alumno identificado.');
    metricsRef.current = { 1: { ...emptyMetrics(), visitCount: 1 } };
    currentStageRef.current = 1;
    lastTickRef.current = Date.now();
    wasActiveRef.current = isPageActive();
    setSyncError(null);

    if (!firestore) {
      const demoId = `demo-${caseStudy.id}-${Date.now()}`;
      sessionIdRef.current = demoId;
      setSessionId(demoId);
      setSyncState('demo');
      return demoId;
    }

    setSyncState('syncing');
    try {
      const created = await addDoc(collection(firestore, 'caseSessions'), {
        schemaVersion: 1,
        studentUid: profile.uid,
        studentName: profile.displayName,
        studentCode: profile.studentCode,
        caseId: caseStudy.id,
        caseTitle: caseStudy.title,
        status: 'in_progress',
        currentStageId: 1,
        clientStartedAt: new Date().toISOString(),
        startedAt: serverTimestamp(),
        lastActivityAt: serverTimestamp(),
        stages: {
          1: {
            enteredAt: new Date().toISOString(),
            activeMs: 0,
            awayMs: 0,
            focusLossCount: 0,
            visitCount: 1,
            questionAttempts: 0,
            pasteIntoAnswerCount: 0,
            pastedCharacterCount: 0,
            copyFromAnswerCount: 0,
          },
        },
        integrity: {
          copyCaseMaterialCount: 0,
          pasteIntoAnswerCount: 0,
          copyFromAnswerCount: 0,
        },
      });
      sessionIdRef.current = created.id;
      setSessionId(created.id);
      setSyncState('synced');
      return created.id;
    } catch (error) {
      setSyncState('error');
      setSyncError('No se ha podido abrir una sesión evaluable. Inténtalo de nuevo.');
      throw error;
    }
  }, [profile]);

  const enterStage = useCallback(async (stageId: number) => {
    tick();
    currentStageRef.current = stageId;
    lastTickRef.current = Date.now();
    const metrics = ensureStage(stageId);
    metrics.visitCount += 1;
    const id = sessionIdRef.current;
    if (!id || !firestore) return;
    try {
      await updateDoc(doc(firestore, 'caseSessions', id), {
        currentStageId: stageId,
        [`stages.${stageId}.enteredAt`]: metrics.enteredAt,
        [`stages.${stageId}.visitCount`]: metrics.visitCount,
        [`stages.${stageId}.activeMs`]: metrics.activeMs,
        [`stages.${stageId}.awayMs`]: metrics.awayMs,
        lastActivityAt: serverTimestamp(),
      });
    } catch {
      setSyncState('error');
      setSyncError('La entrada en esta fase no se ha podido sincronizar.');
    }
  }, [ensureStage, tick]);

  const submitReasoning = useCallback(async (stageId: number, text: string) => {
    tick();
    const id = sessionIdRef.current;
    const metrics = ensureStage(stageId);
    if (!id || !firestore || !profile) return;
    setSyncState('syncing');
    try {
      // A response document is append-only under the supplied security rules.
      await setDoc(doc(firestore, 'caseSessions', id, 'responses', String(stageId)), {
        schemaVersion: 1,
        sessionId: id,
        studentUid: profile.uid,
        stageId,
        text: text.trim(),
        characterCount: text.trim().length,
        clientSubmittedAt: new Date().toISOString(),
        submittedAt: serverTimestamp(),
        timing: {
          activeMs: metrics.activeMs,
          awayMs: metrics.awayMs,
          focusLossCount: metrics.focusLossCount,
        },
        clipboard: {
          pasteIntoAnswerCount: metrics.pasteIntoAnswerCount,
          pastedCharacterCount: metrics.pastedCharacterCount,
          copyFromAnswerCount: metrics.copyFromAnswerCount,
        },
      });
      setSyncState('synced');
    } catch (error) {
      setSyncState('error');
      setSyncError('La respuesta no se ha podido sellar en el servidor. No avances todavía.');
      throw error;
    }

    // The immutable response is the authoritative record. A failure updating
    // the list summary must not force a retry that would attempt to overwrite it.
    try {
      await updateDoc(doc(firestore, 'caseSessions', id), {
        [`stages.${stageId}.answerSubmitted`]: true,
        [`stages.${stageId}.answerCharacterCount`]: text.trim().length,
        [`stages.${stageId}.answerSubmittedAt`]: serverTimestamp(),
        lastActivityAt: serverTimestamp(),
      });
    } catch {
      setSyncState('error');
      setSyncError('La respuesta está sellada, pero el resumen docente está pendiente de sincronización.');
    }
  }, [ensureStage, profile, tick]);

  const recordQuestionAttempt = useCallback(async (
    stageId: number,
    questionId: string,
    selectedIndices: number[],
    correct: boolean,
    attemptNumber: number,
  ) => {
    const metrics = ensureStage(stageId);
    metrics.questionAttempts = Math.max(metrics.questionAttempts, attemptNumber);
    const id = sessionIdRef.current;
    if (!id || !firestore || !profile) return;
    try {
      await addDoc(collection(firestore, 'caseSessions', id, 'events'), {
        type: 'question_attempt',
        studentUid: profile.uid,
        stageId,
        questionId,
        selectedIndices,
        correct,
        attemptNumber,
        clientOccurredAt: new Date().toISOString(),
        occurredAt: serverTimestamp(),
      });
      await updateDoc(doc(firestore, 'caseSessions', id), {
        [`stages.${stageId}.questionAttempts`]: attemptNumber,
        lastActivityAt: serverTimestamp(),
      });
    } catch {
      setSyncState('error');
      setSyncError('Un intento no se ha podido sincronizar.');
    }
  }, [ensureStage, profile]);

  const recordClipboardEvent = useCallback(async (
    type: ClipboardAuditType,
    stageId: number,
    characterCount: number,
    scope: string,
  ) => {
    if (characterCount <= 0) return;
    const metrics = ensureStage(stageId);
    if (type === 'paste_into_answer') {
      metrics.pasteIntoAnswerCount += 1;
      metrics.pastedCharacterCount += characterCount;
    } else if (type === 'copy_from_answer') {
      metrics.copyFromAnswerCount += 1;
    }

    const id = sessionIdRef.current;
    if (!id || !firestore || !profile) return;
    const integrityField = type === 'copy_case_material'
      ? 'copyCaseMaterialCount'
      : type === 'paste_into_answer'
        ? 'pasteIntoAnswerCount'
        : 'copyFromAnswerCount';
    try {
      await addDoc(collection(firestore, 'caseSessions', id, 'events'), {
        type,
        studentUid: profile.uid,
        stageId,
        characterCount,
        scope,
        clientOccurredAt: new Date().toISOString(),
        occurredAt: serverTimestamp(),
      });
      await updateDoc(doc(firestore, 'caseSessions', id), {
        [`integrity.${integrityField}`]: increment(1),
        ...(type === 'paste_into_answer' ? {
          [`stages.${stageId}.pasteIntoAnswerCount`]: metrics.pasteIntoAnswerCount,
          [`stages.${stageId}.pastedCharacterCount`]: metrics.pastedCharacterCount,
        } : {}),
        ...(type === 'copy_from_answer' ? {
          [`stages.${stageId}.copyFromAnswerCount`]: metrics.copyFromAnswerCount,
        } : {}),
        lastActivityAt: serverTimestamp(),
      });
    } catch {
      setSyncState('error');
      setSyncError('Parte del registro de actividad está pendiente de sincronización.');
    }
  }, [ensureStage, profile]);

  const endSession = useCallback(async (status: SessionEndStatus) => {
    await persistTiming();
    const id = sessionIdRef.current;
    if (id && firestore) {
      try {
        await updateDoc(doc(firestore, 'caseSessions', id), {
          status,
          clientCompletedAt: new Date().toISOString(),
          completedAt: serverTimestamp(),
          lastActivityAt: serverTimestamp(),
        });
        setSyncState('synced');
      } catch {
        setSyncState('error');
        setSyncError('No se ha podido cerrar la sesión en el servidor.');
      }
    }
    sessionIdRef.current = null;
    setSessionId(null);
  }, [persistTiming]);

  return {
    sessionId,
    syncState,
    syncError,
    startSession,
    enterStage,
    submitReasoning,
    recordQuestionAttempt,
    recordClipboardEvent,
    endSession,
    getTimingSnapshot: () => ({ ...metricsRef.current }),
  };
};
