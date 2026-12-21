/**
 * Content schema for Meta Ads Academy.
 * Course content lives in /content and is pure data. The app in /src renders it.
 * IDs (lesson, step, check, question, practice item) must be stable once published:
 * learner progress, notes and attempts are keyed by them.
 */

/** What a question/check actually tests (assessment blueprint dimension). */
export type Dimension = '概念' | '机制' | '应用' | '数据分析' | '诊断' | '策略' | '迁移';

export type LessonStatus = 'ready' | 'draft' | 'planned';

export interface Curriculum {
  chapters: Chapter[];
}

export interface Chapter {
  id: string; // ch01
  number: number;
  title: string;
  outcome: string; // 学习成果
  lessons: LessonMeta[];
}

export interface LessonMeta {
  id: string; // l01
  number: number;
  title: string;
  /** One-line promise of the lesson. */
  tagline: string;
  status: LessonStatus;
  estMinutes: number;
  /** Knowledge map: key concepts covered (draft for planned lessons). */
  knowledge: string[];
  /** Draft learning objectives (finalised in the lesson file when built). */
  objectives: string[];
  /** Planned main interaction / simulation. */
  interaction: string;
  /** IDs of lessons this builds on. */
  prerequisites?: string[];
}

// ───────────────────────── Lesson body ─────────────────────────

export interface Lesson {
  id: string;
  /** Bump when content changes meaningfully; learner data is preserved across versions. */
  version: number;
  lastVerified: string; // ISO date the facts were last checked against sources
  researchDoc: string; // path of the research log
  objectives: string[];
  /** Scenario that runs through the whole lesson. */
  scenario: { title: string; md: string };
  steps: Step[];
  practice: Practice;
  quiz: Question[];
  passScore: number; // percentage needed to mark the lesson as mastered
  summary: { keyPoints: string[]; mentalModel?: string };
  readings: Reading[];
  /** Honest notes about what is simplified, inferred or not yet verified. */
  caveats: string[];
}

export interface Step {
  id: string;
  title: string;
  /** Rough role of the step in the learning flow. */
  kind: 'hook' | 'learn' | 'explore' | 'case' | 'practice' | 'wrap';
  blocks: Block[];
}

export type Block =
  | { type: 'md'; md: string }
  | { type: 'callout'; tone: 'info' | 'tip' | 'warn' | 'assumption' | 'myth'; title?: string; md: string }
  | { type: 'dialogue'; lines: DialogueLine[] }
  | CheckBlock
  | { type: 'reveal'; id: string; prompt: string; placeholder?: string; answerMd: string }
  | { type: 'widget'; id: string; widget: string; props?: Record<string, unknown> };

export interface DialogueLine {
  who: 'mentor' | 'you' | 'boss' | 'agency' | 'sales' | 'dev';
  text: string;
}

/** Formative check inside a step: instant, explanatory feedback; never graded. */
export interface CheckBlock {
  type: 'check';
  id: string;
  /** 'predict' = asked before the explanation (prediction errors drive learning). */
  mode: 'predict' | 'check';
  prompt: string;
  multiple?: boolean;
  options: Option[];
  /** Shown after answering, regardless of correctness. */
  explain: string;
}

export interface Option {
  id: string;
  text: string;
  correct?: boolean;
  /** Why this option is right / wrong – the core of the feedback. */
  feedback: string;
}

// ───────────────────────── Assessment ─────────────────────────

interface QuestionBase {
  id: string;
  dimension: Dimension;
  prompt: string; // markdown
  /** Optional data/context shown with the question (markdown, may contain tables). */
  context?: string;
  explanation: string; // markdown, shown after submit
  /** Step to revisit if wrong. */
  reviewStepId?: string;
  points?: number; // default 1
}

export interface ChoiceQuestion extends QuestionBase {
  type: 'single' | 'multiple';
  options: Option[];
}

export interface OrderQuestion extends QuestionBase {
  type: 'order';
  /** Items in the CORRECT order; the UI shuffles them. */
  items: { id: string; text: string }[];
}

/** Open business question: no single right answer. Self-assessed against a rubric. */
export interface OpenQuestion extends QuestionBase {
  type: 'open';
  rubric: string[];
  reference: string; // reference thinking, incl. trade-offs
}

export type Question = ChoiceQuestion | OrderQuestion | OpenQuestion;

// ───────────────────────── Practice & readings ─────────────────────────

export interface Practice {
  title: string;
  intro: string;
  /** Hard safety rules shown before any real-account practice. */
  safety: string[];
  tasks: PracticeTask[];
  /** Alternative path if the learner lacks access. */
  fallback: string;
}

export interface PracticeTask {
  id: string;
  title: string;
  where: string; // where in Meta UI
  steps: string[];
  /** What to write down – stored in practice record. */
  record?: string;
}

export interface Reading {
  sourceId: string; // refers to resources catalog, e.g. L01-S03
  title: string;
  url: string;
  publisher: string;
  kind: '官方' | '行业经验' | '研究';
  why: string;
  accessed: string; // date verified accessible, or 'unverified'
}

// ───────────────────────── Resource library ─────────────────────────

export interface Source {
  id: string; // e.g. L01-S03 (matches resources/sources/*.md)
  title: string;
  url: string;
  publisher: string;
  kind: '官方' | '行业经验' | '研究' | '教学设计';
  /** accessed = opened & read; search-only = seen via search, not opened; inaccessible = blocked. */
  status: 'accessed' | 'search-only' | 'inaccessible';
  accessed: string; // date
  summary: string; // short Chinese summary (paraphrased)
  lessons: string[]; // lesson ids
}
