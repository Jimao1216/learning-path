import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { curriculum, allLessons } from '../content/curriculum';
import { sources } from '../content/sources';
import type { Lesson } from '../content/schema';

const lessonDirs = fs.readdirSync(path.join(__dirname, '../content/lessons'));
const WIDGETS = ['ChoiceDrill', 'OwnershipSim', 'Troubleshooter', 'SignalSim', 'AuctionSim', 'OptimizeSim'];

describe('curriculum', () => {
  it('keeps the fixed 6 × 5 structure', () => {
    expect(curriculum.chapters).toHaveLength(6);
    curriculum.chapters.forEach((c) => expect(c.lessons).toHaveLength(5));
    expect(allLessons.map((l) => l.number)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
  });
  it('marks a lesson ready only if its content file exists', () => {
    for (const l of allLessons) if (l.status === 'ready') expect(lessonDirs).toContain(l.id);
  });
});

describe.each(lessonDirs)('lesson %s', (dir) => {
  let lesson: Lesson;
  it('loads', async () => {
    lesson = (await import(`../content/lessons/${dir}/index.ts`)).default;
    expect(lesson.id).toBe(dir);
  });

  it('has unique stable ids', () => {
    const ids = [
      ...lesson.steps.map((s) => s.id),
      ...lesson.steps.flatMap((s) => s.blocks.filter((b) => 'id' in b).map((b) => (b as { id: string }).id)),
      ...lesson.quiz.map((q) => q.id),
      ...lesson.practice.tasks.map((t) => t.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has answerable checks and questions', () => {
    for (const s of lesson.steps)
      for (const b of s.blocks) {
        if (b.type === 'check') {
          const n = b.options.filter((o) => o.correct).length;
          expect(n, b.id).toBeGreaterThan(0);
          if (!b.multiple) expect(n, b.id).toBe(1);
          b.options.forEach((o) => expect(o.feedback.length, `${b.id}/${o.id}`).toBeGreaterThan(3));
        }
        if (b.type === 'widget') expect(WIDGETS).toContain(b.widget);
      }
    for (const q of lesson.quiz) {
      if (q.type === 'single') expect(q.options.filter((o) => o.correct), q.id).toHaveLength(1);
      if (q.type === 'multiple') expect(q.options.filter((o) => o.correct).length, q.id).toBeGreaterThan(0);
      if (q.type === 'open') expect(q.rubric.length, q.id).toBeGreaterThan(2);
      if (q.reviewStepId) expect(lesson.steps.map((s) => s.id), q.id).toContain(q.reviewStepId);
    }
  });

  it('covers several assessment dimensions', () => {
    const dims = new Set(lesson.quiz.map((q) => q.dimension));
    for (const d of ['机制', '应用', '诊断', '策略', '迁移', '数据分析']) expect(dims, d).toContain(d);
  });

  it('only cites sources that exist in the catalog', () => {
    const text = JSON.stringify(lesson);
    const cited = [...new Set([...text.matchAll(/\[\[([A-Z0-9-]+)\]\]/g)].map((m) => m[1]))];
    const known = new Set(sources.map((s) => s.id));
    const missing = cited.filter((c) => !known.has(c));
    expect(missing).toEqual([]);
    for (const r of lesson.readings) expect(known.has(r.sourceId), r.sourceId).toBe(true);
  });
});

const examDir = path.join(__dirname, '../content/exams');
const examFiles = fs.existsSync(examDir) ? fs.readdirSync(examDir).filter((f) => f.endsWith('.ts')) : [];

describe.each(examFiles.length ? examFiles : ['(none)'])('chapter exam %s', (file) => {
  it('is well-formed and covers the assessment dimensions', async () => {
    if (file === '(none)') return;
    const exam = (await import(`../content/exams/${file}`)).default as { questions: import('../content/schema').Question[]; passScore: number };
    const ids = exam.questions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of exam.questions) {
      if (q.type === 'single') expect(q.options.filter((o) => o.correct), q.id).toHaveLength(1);
      if (q.type === 'multiple') expect(q.options.filter((o) => o.correct).length, q.id).toBeGreaterThan(0);
    }
    const dims = new Set(exam.questions.map((q) => q.dimension));
    for (const d of ['机制', '应用', '诊断', '策略', '迁移', '数据分析']) expect(dims, d).toContain(d);
    const known = new Set(sources.map((s) => s.id));
    const cited = [...JSON.stringify(exam).matchAll(/\[\[([A-Z0-9-]+)\]\]/g)].map((m) => m[1]);
    expect(cited.filter((c) => !known.has(c))).toEqual([]);
  });
});
