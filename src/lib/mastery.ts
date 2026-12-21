import type { LearnerData, Attempt } from './types';
import type { Lesson } from '../../content/schema';

export type Mastery = 'not-started' | 'learning' | 'ready-for-quiz' | 'needs-review' | 'mastered';

export const masteryLabel: Record<Mastery, string> = {
  'not-started': '未开始',
  learning: '学习中',
  'ready-for-quiz': '待考核',
  'needs-review': '需复习',
  mastered: '已掌握',
};

export function lessonAttempts(data: LearnerData | null, lessonId: string): Attempt[] {
  return (data?.attempts ?? []).filter((a) => a.scope === 'lesson' && a.refId === lessonId);
}

/** Question IDs whose most recent graded answer was wrong (the 错题本). */
export function outstandingWrong(data: LearnerData | null, scope: 'lesson' | 'chapter', refId: string): string[] {
  const latest: Record<string, boolean> = {};
  for (const a of (data?.attempts ?? []).filter((x) => x.scope === scope && x.refId === refId)) {
    for (const [qid, ans] of Object.entries(a.answers)) if (ans.correct !== null) latest[qid] = ans.correct;
  }
  return Object.entries(latest).filter(([, ok]) => !ok).map(([qid]) => qid);
}

export function lessonMastery(data: LearnerData | null, lessonId: string, lesson?: Lesson | null): Mastery {
  const p = data?.lessons[lessonId];
  const attempts = lessonAttempts(data, lessonId).filter((a) => a.mode === 'full');
  const best = attempts.reduce((m, a) => Math.max(m, a.score), -1);
  const pass = lesson?.passScore ?? 80;
  if (best >= pass) return 'mastered';
  if (attempts.length > 0) return 'needs-review';
  if (p?.completedAt) return 'ready-for-quiz';
  if (p?.startedAt) return 'learning';
  return 'not-started';
}

export function stepProgress(data: LearnerData | null, lesson: Lesson) {
  const done = data?.lessons[lesson.id]?.completedSteps ?? {};
  const n = lesson.steps.filter((s) => done[s.id]).length;
  return { done: n, total: lesson.steps.length };
}
