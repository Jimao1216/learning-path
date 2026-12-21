import type { Lesson } from '../content/schema';
import { allLessons, curriculum } from '../content/curriculum';

// Lesson bodies are code-split: content/lessons/<id>/index.ts must `export default` a Lesson.
const modules = import.meta.glob<{ default: Lesson }>('../content/lessons/*/index.ts');

export async function loadLesson(id: string): Promise<Lesson | null> {
  const loader = modules[`../content/lessons/${id}/index.ts`];
  return loader ? (await loader()).default : null;
}

export function lessonMeta(id: string) {
  return allLessons.find((l) => l.id === id) ?? null;
}

export function chapterOf(lessonId: string) {
  return curriculum.chapters.find((c) => c.lessons.some((l) => l.id === lessonId)) ?? null;
}

export function nextLesson(id: string) {
  const i = allLessons.findIndex((l) => l.id === id);
  return i >= 0 ? allLessons[i + 1] ?? null : null;
}
