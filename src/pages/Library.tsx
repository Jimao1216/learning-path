import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { sources } from '../../content/sources';
import { allLessons } from '../../content/curriculum';

const STATUS = { accessed: '✅ 已阅读', 'search-only': '⚠️ 仅搜索结果', inaccessible: '❌ 无法访问' } as const;

export default function Library() {
  const [q, setQ] = useState('');
  const [lesson, setLesson] = useState('all');
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'center' });
  }, [hash]);
  const list = sources.filter((s) => (lesson === 'all' || s.lessons.includes(lesson)) && (!q || `${s.title}${s.summary}${s.publisher}${s.id}`.toLowerCase().includes(q.toLowerCase())));
  const used = allLessons.filter((l) => sources.some((s) => s.lessons.includes(l.id)));
  return (
    <div className="page narrow">
      <h1>学习资料库</h1>
      <p className="muted">每节课核心知识的来源。“官方”代表 Meta 公开的机制与规则；“行业经验”是从业者观点，应在你的账户里验证。完整研究记录见项目 <code>resources/</code> 目录。</p>
      <div className="row">
        <input className="search" placeholder="搜索资料…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={lesson} onChange={(e) => setLesson(e.target.value)}>
          <option value="all">全部课程</option>
          {used.map((l) => <option key={l.id} value={l.id}>Lesson {String(l.number).padStart(2, '0')} · {l.title}</option>)}
        </select>
      </div>
      {list.map((s) => (
        <article key={s.id} id={s.id} className={`source ${hash === '#' + s.id ? 'target' : ''}`}>
          <div className="reading-top"><span className={`tag k-${s.kind}`}>{s.kind}</span><span className="muted small">{s.id} · {s.publisher} · {STATUS[s.status]} · {s.accessed}</span></div>
          <a href={s.url} target="_blank" rel="noreferrer" className="reading-title">{s.title} ↗</a>
          <p className="small">{s.summary}</p>
        </article>
      ))}
    </div>
  );
}
