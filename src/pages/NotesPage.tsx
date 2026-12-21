import { useState } from 'react';
import { Link } from 'react-router-dom';
import { allLessons } from '../../content/curriculum';
import { useStore } from '../lib/store';
import { Markdown } from '../components/Markdown';
import { embedImages } from '../lib/images';

function download(name: string, text: string, type = 'text/markdown') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export default function NotesPage() {
  const { data } = useStore();
  const [q, setQ] = useState('');
  const notes = allLessons
    .map((l) => ({ l, n: data?.notes[l.id] }))
    .filter((x) => x.n && x.n.content.trim())
    .filter((x) => !q || x.n!.content.toLowerCase().includes(q.toLowerCase()) || x.l.title.toLowerCase().includes(q.toLowerCase()));

  const exportAll = async () => {
    const md = allLessons
      .filter((l) => data?.notes[l.id]?.content.trim())
      .map((l) => `## Lesson ${String(l.number).padStart(2, '0')} · ${l.title}\n\n_更新于 ${new Date(data!.notes[l.id].updatedAt).toLocaleString('zh-CN')}_\n\n${data!.notes[l.id].content}\n`)
      .join('\n---\n\n');
    // Images are embedded so the exported file is self-contained; in-app links are made absolute.
    const self = (await embedImages(md)).replace(/\]\((\/(lesson|library)[^)]*)\)/g, (_m, p) => `](${location.origin}${p})`);
    download(`meta-ads-academy-notes-${new Date().toISOString().slice(0, 10)}.md`, `# Meta Ads Academy · 我的笔记\n\n${self}`);
  };

  const highlight = (text: string) => {
    if (!q) return text;
    const esc = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(esc, 'gi'), (m) => `==${m}==`);
  };

  return (
    <div className="page narrow">
      <div className="row between">
        <h1>我的笔记</h1>
        <button className="btn" onClick={exportAll}>导出全部（Markdown）</button>
      </div>
      <input className="search" placeholder="搜索笔记内容或课程名…" value={q} onChange={(e) => setQ(e.target.value)} />
      {notes.length === 0 ? <p className="muted">{q ? '没有匹配的笔记。' : '还没有笔记。在任何一节课中打开右侧笔记面板即可记录。'}</p> : notes.map(({ l, n }) => (
        <article key={l.id} className="note-card">
          <div className="row between">
            <Link to={`/lesson/${l.id}`} className="note-lesson">Lesson {String(l.number).padStart(2, '0')} · {l.title}</Link>
            <span className="muted small">{new Date(n!.updatedAt).toLocaleString('zh-CN')}</span>
          </div>
          <Markdown md={highlight(n!.content)} />
        </article>
      ))}
    </div>
  );
}
