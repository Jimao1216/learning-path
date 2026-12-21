import { Link } from 'react-router-dom';
import { curriculum, allLessons } from '../../content/curriculum';
import { useStore } from '../lib/store';
import { lessonMastery, masteryLabel } from '../lib/mastery';

export default function Home() {
  const { data } = useStore();
  const last = data?.lastVisit;
  const lastMeta = last ? allLessons.find((l) => l.id === last.lessonId) : null;
  const firstReady = allLessons.find((l) => l.status === 'ready');
  const mastered = allLessons.filter((l) => lessonMastery(data, l.id) === 'mastered').length;
  const ready = allLessons.filter((l) => l.status === 'ready').length;

  const target = lastMeta ?? firstReady;
  const href = lastMeta ? `/lesson/${lastMeta.id}${last?.stepId ? `?step=${last.stepId}` : ''}` : `/lesson/${firstReady?.id}`;

  return (
    <div className="page home">
      <section className="hero">
        <div>
          <div className="eyebrow">从零到 Growth Marketer 的 Meta 广告课程</div>
          <h1>理解机制，做出判断，<br />让广告为增长服务。</h1>
          <p className="muted">6 章 · 30 课 · 每课 30–45 分钟。已开放 {ready} 课 · 已掌握 {mastered} 课。</p>
        </div>
        {target && (
          <Link to={href} className="continue">
            <div className="small muted">{lastMeta ? '继续上次学习' : '从这里开始'}</div>
            <div className="continue-title">Lesson {String(target.number).padStart(2, '0')} · {target.title}</div>
            <div className="small">{target.tagline}</div>
            <span className="btn primary">{lastMeta ? '继续 →' : '开始第一课 →'}</span>
          </Link>
        )}
      </section>

      {curriculum.chapters.map((c) => (
        <section key={c.id} className="chapter">
          <div className="chapter-head">
            <div>
              <div className="eyebrow">Chapter {String(c.number).padStart(2, '0')}</div>
              <h2>{c.title}</h2>
              <div className="muted small">学习成果：{c.outcome}</div>
            </div>
            <Link className="btn ghost small" to={`/chapter/${c.id}/exam`}>章节综合考核</Link>
          </div>
          <div className="lesson-rows">
            {c.lessons.map((l) => {
              const m = lessonMastery(data, l.id);
              const isReady = l.status === 'ready';
              return (
                <Link key={l.id} to={`/lesson/${l.id}`} className={`lesson-row ${isReady ? '' : 'planned'}`}>
                  <span className="num">{String(l.number).padStart(2, '0')}</span>
                  <span className="lr-main">
                    <span className="lr-title">{l.title}</span>
                    <span className="lr-tag">{l.tagline}</span>
                  </span>
                  <span className="lr-meta">
                    {isReady ? <span className={`pill m-${m}`}>{masteryLabel[m]}</span> : <span className="pill planned">待开发</span>}
                    <span className="muted small">{l.estMinutes} 分钟</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
