// Learner data shapes (persisted by server/api.mjs). Keyed by stable content IDs.
export interface LessonProgress {
  startedAt?: string;
  completedAt?: string; // all steps finished
  currentStepId?: string;
  completedSteps?: Record<string, string>; // stepId -> ISO time
  checks?: Record<string, { answer: string[]; correct: boolean; at: string }>;
  reveals?: Record<string, { text: string; at: string }>;
  widgets?: Record<string, unknown>;
  highlights?: Record<string, { stepId: string; text: string; at: string }>;
}

export interface AttemptAnswer {
  answer: string[] | string;
  correct: boolean | null; // null = open question (self-assessed)
  earned: number;
  points: number;
  selfScore?: number; // rubric items met (open questions)
}

export interface Attempt {
  id: string;
  scope: 'lesson' | 'chapter';
  refId: string; // lessonId or chapterId
  contentVersion: number;
  mode: 'full' | 'wrong-only';
  submittedAt: string;
  score: number; // percentage of auto-graded points
  earned: number;
  max: number;
  answers: Record<string, AttemptAnswer>;
}

export interface Note {
  content: string;
  updatedAt: string;
}

export interface PracticeRecord {
  tasks: Record<string, { done: boolean; record?: string; at?: string }>;
  updatedAt?: string;
}

export interface LearnerData {
  schemaVersion: number;
  createdAt: string;
  updatedAt: string;
  lastVisit: { lessonId: string; stepId?: string; at: string } | null;
  lessons: Record<string, LessonProgress>;
  notes: Record<string, Note>;
  attempts: Attempt[];
  practice: Record<string, PracticeRecord>;
  exams: Record<string, unknown>;
  preferences: Record<string, unknown>;
}

export type Op =
  | { op: 'set'; path: string[]; value: unknown }
  | { op: 'merge'; path: string[]; value: Record<string, unknown> }
  | { op: 'push'; path: string[]; value: unknown }
  | { op: 'delete'; path: string[] };
