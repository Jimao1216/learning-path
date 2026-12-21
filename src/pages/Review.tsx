import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Lesson } from '../../content/schema';
import { allLessons, curriculum } from '../../content/curriculum';
import type { Question } from '../../content/schema';
import { loadLesson } from '../content-index';
import { useStore } from '../lib/store';
import { outstandingWrong, lessonAttempts } from '../lib/mastery';
import { Markdown } from '../components/Markdown';

const examModules = import.meta.glob<{ default: { questions: Question[] } }>('../../content/exams/*.ts');

// Expanding review intervals after a passing attempt (spaced retrieval practice).
const INTERVALS_DAYS = [1, 7, 21, 60];

export default function Review() {
  const { data } = useStore();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [exams, setExams] = useState<Record<string, Question[]>>({});
  useEffect(() => {
    Promise.all(allLessons.filter((l) => l.status === 'ready').map((l) => loadLesson(l.id))).then((ls) => setLessons(ls.filter(Boolean) as Lesson[]));
    Promise.all(
      curriculum.chapters.map(async (c) => {
        const loader = examModules[`../../content/exams/${c.id}.ts`];
        return loader ? ([c.id, (await loader()).default.questions] as const) : null;
      }),
    ).then((rs) => setExams(Object.fromEntries(rs.filter(Boolean) as [string, Question[]][])));
  }, []);

  const due = lessons
    .map((l) => {
      const passes = lessonAttempts(data, l.id).filter((a) => a.mode === 'full' && a.score >= l.passScore);
      if (!passes.length) return null;
      const lastPass = new Date(passes[passes.length - 1].submittedAt);
      const days = INTERVALS_DAYS[Math.min(passes.length - 1, INTERVALS_DAYS.length - 1)];
      const dueAt = new Date(lastPass.getTime() + days * 86400000);
      return { l, dueAt, isDue: dueAt <= new Date() };
    })
    .filter(Boolean) as { l: Lesson; dueAt: Date; isDue: boolean }[];

  const wrong = lessons.flatMap((l) => outstandingWrong(data, 'lesson', l.id).map((qid) => ({ l, q: l.quiz.find((q) => q.id === qid) })).filter((x) => x.q));
  const meta = (id: string) => allLessons.find((x) => x.id === id)!;
  const examWrong = Object.entries(exams).flatMap(([cid, qs]) =>
    outstandingWrong(data, 'chapter', cid).map((qid) => ({ c: curriculum.chapters.find((x) => x.id === cid)!, q: qs.find((x) => x.id === qid) })).filter((x) => x.q),
  );

  return (
    <div className="page narrow">
      <h1>复习</h1>
      <p className="muted">间隔复习比集中重读更能形成长期记忆。通过考核后，系统会在 1 天、1 周、3 周、2 个月后提醒你重测。</p>
      <h2>到期复习</h2>
      {due.length === 0 ? <p className="muted">还没有通过考核的课程。</p> : (
        <div className="lesson-rows">
          {due.map(({ l, dueAt, isDue }) => (
            <Link key={l.id} to={`/lesson/${l.id}/quiz`} className="lesson-row">
              <span className="num">{String(meta(l.id).number).padStart(2, '0')}</span>
              <span className="lr-main"><span className="lr-title">{meta(l.id).title}</span></span>
              <span className={`pill ${isDue ? 'm-needs-review' : 'm-mastered'}`}>{isDue ? '今天该复习了' : `下次：${dueAt.toLocaleDateString('zh-CN')}`}</span>
            </Link>
          ))}
        </div>
      )}
      <h2>错题本（{wrong.length + examWrong.length}）</h2>
      <p className="muted small">显示每道题“最近一次作答”仍然答错的题目。在对应课程的考核页选择「只练错题」即可重做，答对后自动移出。</p>
      {examWrong.map(({ c, q }) => (
        <div key={c.id + q!.id} className="question reviewed is-wrong">
          <div className="q-meta"><span>Chapter {String(c.number).padStart(2, '0')} 综合考核 · {c.title}</span><span className="tag">{q!.dimension}</span></div>
          <Markdown md={q!.prompt} className="q-prompt" />
          <div className="row">
            <Link className="btn small" to={`/chapter/${c.id}/exam`}>去重做</Link>
            {q!.reviewStepId && <Link className="btn ghost small" to={`/lesson/${q!.reviewStepId.split(':')[0]}?step=${q!.reviewStepId.split(':')[1] ?? ''}`}>复习相关步骤</Link>}
          </div>
        </div>
      ))}
      {wrong.length + examWrong.length === 0 ? <p className="muted">暂无错题。</p> : wrong.map(({ l, q }) => (
        <div key={l.id + q!.id} className="question reviewed is-wrong">
          <div className="q-meta"><span>Lesson {String(meta(l.id).number).padStart(2, '0')} · {meta(l.id).title}</span><span className="tag">{q!.dimension}</span></div>
          <Markdown md={q!.prompt} className="q-prompt" />
          <div className="row">
            <Link className="btn small" to={`/lesson/${l.id}/quiz`}>去重做</Link>
            {q!.reviewStepId && <Link className="btn ghost small" to={`/lesson/${l.id}?step=${q!.reviewStepId}`}>复习相关步骤</Link>}
          </div>
        </div>
      ))}
    </div>
  );
}
