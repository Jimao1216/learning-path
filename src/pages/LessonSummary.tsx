import { Link } from 'react-router-dom';
import type { Lesson } from '../../content/schema';
import { Markdown } from '../components/Markdown';
import { nextLesson } from '../content-index';

export default function LessonSummary({ lesson }: { lesson: Lesson }) {
  const next = nextLesson(lesson.id);
  return (
    <div className="summary">
      <div className="eyebrow">总结与延伸阅读</div>
      <h1>核心知识总结</h1>
      {lesson.summary.mentalModel && <div className="mental-model"><div className="obj-title">一句话心智模型</div><Markdown md={lesson.summary.mentalModel} /></div>}
      <ol className="keypoints">{lesson.summary.keyPoints.map((k) => <li key={k}><Markdown md={k} inline /></li>)}</ol>
      <div className="callout callout-tip"><div className="callout-title">用自己的话总结一遍</div><p>合上这页，在右侧笔记里用 3–5 句话写出这节课最重要的内容，再回来对照。主动回忆比重读有效得多。</p></div>
      <h2>延伸阅读</h2>
      <div className="readings">
        {lesson.readings.map((r) => (
          <a key={r.sourceId} className="reading" href={r.url} target="_blank" rel="noreferrer">
            <div className="reading-top"><span className={`tag k-${r.kind}`}>{r.kind}</span><span className="muted small">{r.publisher} · {r.sourceId}</span></div>
            <div className="reading-title">{r.title}</div>
            <div className="small">{r.why}</div>
          </a>
        ))}
      </div>
      <h2>本课的诚实说明</h2>
      <ul className="caveats">{lesson.caveats.map((c) => <li key={c}><Markdown md={c} inline /></li>)}</ul>
      <p className="muted small">事实最后核实日期：{lesson.lastVerified} · 研究记录：<code>{lesson.researchDoc}</code></p>
      {next && <div className="step-foot"><Link className="btn primary" to={`/lesson/${next.id}`}>下一课：{next.title} →</Link></div>}
    </div>
  );
}
