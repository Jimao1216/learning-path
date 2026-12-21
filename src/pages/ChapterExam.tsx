import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { curriculum } from '../../content/curriculum';
import type { Lesson, Question } from '../../content/schema';
import { loadLesson } from '../content-index';
import { QuizRunner } from '../components/QuizRunner';

interface Exam { version: number; passScore: number; intro: string; questions: Question[] }
const exams = import.meta.glob<{ default: Exam }>('../../content/exams/*.ts');

export default function ChapterExam() {
  const { chapterId = '' } = useParams();
  const chapter = curriculum.chapters.find((c) => c.id === chapterId);
  const [exam, setExam] = useState<Exam | null | undefined>(undefined);
  const [lessons, setLessons] = useState<Record<string, Lesson>>({});
  useEffect(() => {
    const loader = exams[`../../content/exams/${chapterId}.ts`];
    if (loader) loader().then((m) => setExam(m.default));
    else setExam(null);
    const ids = curriculum.chapters.find((c) => c.id === chapterId)?.lessons.map((l) => l.id) ?? [];
    Promise.all(ids.map(loadLesson)).then((ls) => setLessons(Object.fromEntries(ls.filter(Boolean).map((l) => [l!.id, l!]))));
  }, [chapterId]);
  // Exam questions reference review targets as "<lessonId>:<stepId>".
  const reviewLink = (ref: string) => {
    const [lid, sid] = ref.split(':');
    return `/lesson/${lid}${sid ? `?step=${sid}` : ''}`;
  };
  const stepTitle = (ref: string) => {
    const [lid, sid] = ref.split(':');
    const meta = chapter?.lessons.find((l) => l.id === lid);
    const step = lessons[lid]?.steps.find((s) => s.id === sid);
    return meta ? `Lesson ${String(meta.number).padStart(2, '0')} · ${step?.title ?? meta.title}` : ref;
  };
  if (!chapter) return <div className="page"><h1>章节不存在</h1></div>;
  return (
    <div className="page narrow">
      <Link to="/" className="back">← 课程目录</Link>
      <div className="eyebrow">Chapter {String(chapter.number).padStart(2, '0')} · 综合考核</div>
      <h1>{chapter.title}</h1>
      <p className="muted">学习成果：{chapter.outcome}</p>
      {exam === undefined ? <p>加载中…</p> : exam === null ? (
        <div className="callout callout-info"><div className="callout-title">尚未开放</div><p>章节综合考核会在本章 5 节课全部开发完成后编写。它将混合本章各课内容、更换业务情境，测试机制理解、数据诊断与策略迁移。</p></div>
      ) : (
        <>
          <div className="callout callout-info"><div className="callout-title">关于这场考核</div><p>{exam.intro}</p></div>
          <QuizRunner questions={exam.questions} scope="chapter" refId={chapter.id} contentVersion={exam.version} passScore={exam.passScore} reviewLink={reviewLink} stepTitle={stepTitle} />
        </>
      )}
    </div>
  );
}
