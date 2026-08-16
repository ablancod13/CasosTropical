export interface LabValue {
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: 'normal' | 'high' | 'low';
}

export interface Vitals {
  heartRate: number;
  bloodPressure: string;
  respiratoryRate: number;
  temperature: string; // e.g., "38.6 °C"
  oxygenSaturation: number;
}

export interface PatientRecord {
  age: number;
  sex: 'Masculino' | 'Femenino' | 'Otro';
  chiefComplaint: string;
  historyOfPresentIllness: string;
  pastMedicalHistory: string[];
  physicalExam: string;
  vitals: Vitals;
}

export interface Question {
  id: string;
  text: string;
  options: string[]; // Exactly 4 options for consistency
  correctIndex: number;
  correctIndices?: number[];
  explanation: string;
}

export interface ClinicalStage {
  id: number;
  title: string;
  narrative: string;
  imageUrls?: string[];
  imageCaptions?: string[];
  labs?: LabValue[];
  question?: Question;
  clinicalPearls?: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  institution: string;
  category: string;
  difficulty: 'Fácil' | 'Intermedio' | 'Complejo';
  author: string;
  publicationDate: string;
  patientRecord: PatientRecord;
  stages: ClinicalStage[];
}

export interface StageDifferential {
  text: string;
  submitted: boolean;
  submittedAt?: string;
}

export type UserRole = 'student' | 'faculty';

export interface UserProfile {
  uid: string;
  role: UserRole;
  displayName: string;
  studentCode: string;
  email?: string;
}

export interface StageTimingSummary {
  activeMs: number;
  awayMs: number;
  focusLossCount: number;
  visitCount: number;
  questionAttempts: number;
  pasteIntoAnswerCount: number;
  pastedCharacterCount: number;
  copyFromAnswerCount: number;
}

export interface CaseSessionRecord {
  id: string;
  studentUid: string;
  studentName: string;
  studentCode: string;
  caseId: string;
  caseTitle: string;
  status: 'in_progress' | 'completed' | 'abandoned' | 'restarted';
  clientStartedAt: string;
  clientCompletedAt?: string;
  currentStageId: number;
  stages?: Record<string, Partial<StageTimingSummary>>;
  integrity?: {
    copyCaseMaterialCount?: number;
    pasteIntoAnswerCount?: number;
    copyFromAnswerCount?: number;
  };
  startedAt?: unknown;
  completedAt?: unknown;
  lastActivityAt?: unknown;
}

export interface CaseAssetOverride {
  id: string;
  caseId: string;
  stageId: number;
  slotIndex: number;
  downloadUrl: string;
  storagePath: string;
  originalName: string;
  caption?: string;
  contentType: string;
  size: number;
  uploadedBy: string;
  updatedAt?: unknown;
}
