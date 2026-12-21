import { describe, expect, it } from 'vitest';
import { gradeAttempt, gradeQuestion } from '../src/lib/grading';
import { outstandingWrong, lessonMastery } from '../src/lib/mastery';
import { applyOps } from '../src/lib/ops';
import type { Question } from '../content/schema';
import type { LearnerData } from '../src/lib/types';

const single: Question = { id: 'a', type: 'single', dimension: '概念', prompt: '', explanation: '', options: [{ id: 'x', text: '', feedback: '', correct: true }, { id: 'y', text: '', feedback: '' }] };
const multi: Question = { id: 'b', type: 'multiple', dimension: '机制', prompt: '', explanation: '', options: [{ id: 'x', text: '', feedback: '', correct: true }, { id: 'y', text: '', feedback: '', correct: true }, { id: 'z', text: '', feedback: '' }] };
const order: Question = { id: 'c', type: 'order', dimension: '应用', prompt: '', explanation: '', items: [{ id: '1', text: '' }, { id: '2', text: '' }] };
const open: Question = { id: 'd', type: 'open', dimension: '策略', prompt: '', explanation: '', rubric: ['r1', 'r2', 'r3'], reference: '' };

describe('grading', () => {
  it('requires the exact set for multiple choice', () => {
    expect(gradeQuestion(multi, ['x']).correct).toBe(false);
    expect(gradeQuestion(multi, ['y', 'x']).correct).toBe(true);
    expect(gradeQuestion(multi, ['x', 'y', 'z']).correct).toBe(false);
  });
  it('grades order by position', () => {
    expect(gradeQuestion(order, ['1', '2']).correct).toBe(true);
    expect(gradeQuestion(order, ['2', '1']).correct).toBe(false);
  });
  it('never auto-scores open questions', () => {
    const g = gradeQuestion(open, 'my plan', 2);
    expect(g).toMatchObject({ correct: null, points: 0, selfScore: 2 });
  });
  it('computes a percentage over auto-graded points only', () => {
    const r = gradeAttempt([single, multi, order, open], { a: ['x'], b: ['x'], c: ['1', '2'], d: 'text' });
    expect(r).toMatchObject({ earned: 2, max: 3, score: 67 });
  });
});

describe('mastery & wrong-question book', () => {
  const base: LearnerData = { schemaVersion: 1, createdAt: '', updatedAt: '', lastVisit: null, lessons: {}, notes: {}, attempts: [], practice: {}, exams: {}, preferences: {} };
  const att = (score: number, answers: Record<string, boolean>, mode: 'full' | 'wrong-only' = 'full') => ({
    id: String(Math.random()), scope: 'lesson' as const, refId: 'l01', contentVersion: 1, mode, submittedAt: new Date().toISOString(), score, earned: 0, max: 0,
    answers: Object.fromEntries(Object.entries(answers).map(([k, v]) => [k, { answer: [], correct: v, earned: 0, points: 1 }])),
  });
  it('removes a question from the wrong list once answered correctly later', () => {
    let d = applyOps(base, [{ op: 'push', path: ['attempts'], value: att(50, { q1: false, q2: true }) }]);
    expect(outstandingWrong(d, 'lesson', 'l01')).toEqual(['q1']);
    d = applyOps(d, [{ op: 'push', path: ['attempts'], value: att(100, { q1: true }, 'wrong-only') }]);
    expect(outstandingWrong(d, 'lesson', 'l01')).toEqual([]);
  });
  it('derives mastery from progress and best full attempt', () => {
    expect(lessonMastery(base, 'l01')).toBe('not-started');
    const started = applyOps(base, [{ op: 'set', path: ['lessons', 'l01', 'startedAt'], value: 'x' }]);
    expect(lessonMastery(started, 'l01')).toBe('learning');
    const failed = applyOps(started, [{ op: 'push', path: ['attempts'], value: att(60, {}) }]);
    expect(lessonMastery(failed, 'l01')).toBe('needs-review');
    const passed = applyOps(failed, [{ op: 'push', path: ['attempts'], value: att(85, {}) }]);
    expect(lessonMastery(passed, 'l01')).toBe('mastered');
  });
});
