import type { CSSProperties } from 'react';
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

  const totalHours = Math.round(allLessons.reduce((n, l) => n + l.estMinutes, 0) / 60);

  return (
    <div className="page home">
      <section className="hero">
        <div className="hero-copy">
          <div className="hero-kicker">从零到 Growth Marketer 的 Meta 广告课程</div>
          <h1>理解机制，做出判断，<br />让广告为增长服务</h1>
          {target && (
            <Link to={href} className="continue">
              <span className="continue-label">{lastMeta ? '继续上次学习' : '从这里开始'}</span>
              <span className="continue-title">Lesson {String(target.number).padStart(2, '0')} · {target.title}</span>
              <span className="continue-tag">{target.tagline}</span>
              <span className="btn primary">{lastMeta ? '继续学习' : '开始第一课'}<span aria-hidden="true">→</span></span>
              <span className="continue-ring" aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>

      <section className="stats home-stats" aria-label="学习进度">
        <div className="tile t-sage"><span>已开放</span><b>{ready}<small> / {allLessons.length} 课</small></b></div>
        <div className="tile t-sage"><span>已掌握</span><b>{mastered}<small> 课</small></b></div>
        <div className="tile t-sage"><span>全部课程</span><b>{curriculum.chapters.length}<small> 章 · 约 {totalHours} 小时</small></b></div>
      </section>

      {curriculum.chapters.map((c) => (
        <section key={c.id} id={c.id} className="chapter" style={{ '--ch': '#13757b', '--ch-tint': '#e4efea' } as CSSProperties}>
          <div className="chapter-head">
            <span className="ch-square" aria-hidden="true">{String(c.number).padStart(2, '0')}</span>
            <div className="chapter-text">
              <span className="ch-label">Chapter {String(c.number).padStart(2, '0')}</span>
              <h2>{c.title}</h2>
              <p className="chapter-outcome">{c.outcome}</p>
            </div>
            <Link className="btn small exam-btn" to={`/chapter/${c.id}/exam`}>章节综合考核</Link>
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
                    <span className="lr-min">{l.estMinutes} 分钟</span>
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
