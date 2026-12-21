import { useEffect, useState } from 'react';
import { NavLink, Route, Routes, useParams, Link, useSearchParams } from 'react-router-dom';
import type { Lesson } from '../../content/schema';
import { chapterOf, lessonMeta, loadLesson } from '../content-index';
import { useStore } from '../lib/store';
import { NotesPanel, type NoteInsert } from '../components/NotesPanel';
import { lessonMastery, masteryLabel } from '../lib/mastery';
import LessonLearn from './LessonLearn';
import LessonPractice from './LessonPractice';
import LessonQuiz from './LessonQuiz';
import LessonSummary from './LessonSummary';

export default function LessonLayout() {
  const { lessonId = '' } = useParams();
  const meta = lessonMeta(lessonId);
  const chapter = chapterOf(lessonId);
  const { data, apply } = useStore();
  const [lesson, setLesson] = useState<Lesson | null | undefined>(undefined);
  const [insert, setInsert] = useState<NoteInsert | null>(null);
  const [params] = useSearchParams();
  const notesOpen = (data?.preferences.notesOpen as boolean | undefined) ?? true;

  useEffect(() => {
    setLesson(undefined);
    loadLesson(lessonId).then(setLesson);
  }, [lessonId]);

  if (!meta || !chapter) return <div className="page"><h1>课程不存在</h1><Link to="/">返回课程目录</Link></div>;
  if (lesson === undefined) return <div className="loading">加载课程…</div>;
  if (lesson === null)
    return (
      <div className="page narrow">
        <div className="eyebrow">Chapter {chapter.number} · Lesson {String(meta.number).padStart(2, '0')}</div>
        <h1>{meta.title}</h1>
        <div className="callout callout-info">
          <div className="callout-title">这节课尚未开发</div>
          <p>按照项目计划，课程会在 Lesson 01 的教学标准确认后，按 Chapter 顺序逐节研究与开发。下面是这节课的知识地图草案（未经最终核实）。</p>
        </div>
        <h3>计划覆盖的知识点</h3>
        <ul>{meta.knowledge.map((k) => <li key={k}>{k}</li>)}</ul>
        <h3>学习目标（草案）</h3>
        <ul>{meta.objectives.map((k) => <li key={k}>{k}</li>)}</ul>
        <h3>计划中的核心交互</h3>
        <p>{meta.interaction}</p>
        <p className="muted">你仍然可以在右侧给这节课写笔记。</p>
        <NotesPanel lessonId={lessonId} title={meta.title} />
      </div>
    );

  const mastery = lessonMastery(data, lessonId, lesson);
  const p = data?.lessons[lessonId];
  const currentStep = params.get('step') ?? p?.currentStepId ?? lesson.steps[0].id;
  const toggleNotes = () => apply([{ op: 'set', path: ['preferences', 'notesOpen'], value: !notesOpen }]);
  // Adds a quote to this lesson's note: through the open panel (keeps unsaved typing) or directly to storage.
  const addToNotes = (md: string) => {
    if (notesOpen) setInsert({ md, n: Date.now() });
    else {
      const cur = data?.notes[lessonId]?.content ?? '';
      apply([{ op: 'set', path: ['notes', lessonId], value: { content: (cur ? cur.trimEnd() + '\n\n' : '') + md + '\n', updatedAt: new Date().toISOString() } }]);
    }
  };

  return (
    <div className={`lesson-shell ${notesOpen ? 'with-notes' : ''}`}>
      <aside className="lesson-side">
        <Link to="/" className="back">← 课程目录</Link>
        <div className="eyebrow side-eyebrow"><span className="ch-dot" aria-hidden="true" />Chapter {String(chapter.number).padStart(2, '0')} · Lesson {String(meta.number).padStart(2, '0')}</div>
        <h2 className="side-title">{meta.title}</h2>
        <span className={`pill m-${mastery}`}>{masteryLabel[mastery]}</span>
        <div className="side-group">学习</div>
        <ol className="step-list">
          {lesson.steps.map((s, i) => {
            const done = !!p?.completedSteps?.[s.id];
            const reachable = done || i === 0 || !!p?.completedSteps?.[lesson.steps[i - 1].id];
            return (
              <li key={s.id} className={`${done ? 'done' : ''} ${s.id === currentStep ? 'current' : ''}`}>
                {reachable ? <NavLink to={`/lesson/${lessonId}?step=${s.id}`} end>{s.title}</NavLink> : <span className="locked">{s.title}</span>}
              </li>
            );
          })}
        </ol>
        <div className="side-group">巩固</div>
        <nav className="side-links">
          <NavLink to={`/lesson/${lessonId}/practice`}>实操练习</NavLink>
          <NavLink to={`/lesson/${lessonId}/quiz`}>课后考核</NavLink>
          <NavLink to={`/lesson/${lessonId}/summary`}>总结与延伸阅读</NavLink>
        </nav>
        <button className="btn ghost small notes-toggle" onClick={toggleNotes}>{notesOpen ? '收起笔记' : '打开笔记'}</button>
      </aside>
      <main className="lesson-main">
        <Routes>
          <Route index element={<LessonLearn lesson={lesson} stepId={currentStep} lessonLabel={`Lesson ${String(meta.number).padStart(2, '0')}`} onQuote={addToNotes} />} />
          <Route path="practice" element={<LessonPractice lesson={lesson} />} />
          <Route path="quiz" element={<LessonQuiz lesson={lesson} />} />
          <Route path="summary" element={<LessonSummary lesson={lesson} />} />
        </Routes>
      </main>
      {notesOpen && <NotesPanel lessonId={lessonId} title={meta.title} onClose={toggleNotes} insert={insert} />}
    </div>
  );
}
