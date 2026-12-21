import type { Question } from '../../content/schema';
import type { AttemptAnswer } from './types';

export function sameSet(a: string[], b: string[]) {
  return a.length === b.length && a.every((x) => b.includes(x));
}

/** Grades one question. Open questions are not auto-graded (correct = null, 0 auto points). */
export function gradeQuestion(q: Question, answer: string[] | string, selfScore?: number): AttemptAnswer {
  const points = q.points ?? 1;
  if (q.type === 'open') return { answer, correct: null, earned: 0, points: 0, selfScore };
  const given = Array.isArray(answer) ? answer : [answer];
  let correct = false;
  if (q.type === 'single' || q.type === 'multiple') {
    const right = q.options.filter((o) => o.correct).map((o) => o.id);
    correct = sameSet(given, right);
  } else if (q.type === 'order') {
    correct = given.length === q.items.length && q.items.every((it, i) => given[i] === it.id);
  }
  return { answer: given, correct, earned: correct ? points : 0, points };
}

export function gradeAttempt(questions: Question[], answers: Record<string, string[] | string>, selfScores: Record<string, number> = {}) {
  const graded: Record<string, AttemptAnswer> = {};
  let earned = 0;
  let max = 0;
  for (const q of questions) {
    const g = gradeQuestion(q, answers[q.id] ?? [], selfScores[q.id]);
    graded[q.id] = g;
    earned += g.earned;
    max += g.points;
  }
  return { answers: graded, earned, max, score: max ? Math.round((earned / max) * 100) : 0 };
}
