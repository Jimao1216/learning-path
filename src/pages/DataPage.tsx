import { useRef, useState } from 'react';
import { useStore } from '../lib/store';

export default function DataPage() {
  const { data, reload } = useStore();
  const [msg, setMsg] = useState('');
  const file = useRef<HTMLInputElement>(null);
  const stats = {
    lessons: Object.values(data?.lessons ?? {}).filter((l) => l.startedAt).length,
    notes: Object.values(data?.notes ?? {}).filter((n) => n.content.trim()).length,
    attempts: data?.attempts.length ?? 0,
    practice: Object.values(data?.practice ?? {}).reduce((n, p) => n + Object.values(p.tasks ?? {}).filter((t) => t.done).length, 0),
  };
  const backup = async () => {
    const r = await fetch('/api/backup', { method: 'POST' }).then((r) => r.json());
    setMsg(r.file ? `已在 data/backups/ 生成备份：${r.file}` : '还没有可备份的数据。');
  };
  const onImport = async (f: File) => {
    if (!confirm('导入会用备份文件替换当前全部学习数据（替换前会自动备份当前数据）。继续？')) return;
    try {
      const json = JSON.parse(await f.text());
      const r = await fetch('/api/import', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(json) });
      if (!r.ok) throw new Error((await r.json()).error);
      await reload();
      setMsg('导入成功。');
    } catch (e) {
      setMsg(`导入失败：${(e as Error).message}`);
    }
  };
  return (
    <div className="page narrow">
      <h1>我的数据</h1>
      <p className="muted">所有学习数据只保存在你的电脑上：<code>data/learner-data.json</code>。服务每小时自动备份一次到 <code>data/backups/</code>（保留最近 40 份）。笔记中的图片保存在 <code>data/images/</code>，“导出完整备份”会把图片一并打包，导入时自动恢复。课程内容更新不会影响这些数据。</p>
      <div className="stats">
        <div><b>{stats.lessons}</b><span>已开始的课程</span></div>
        <div><b>{stats.notes}</b><span>篇笔记</span></div>
        <div><b>{stats.attempts}</b><span>次考核</span></div>
        <div><b>{stats.practice}</b><span>项实操完成</span></div>
      </div>
      <div className="row">
        <a className="btn primary" href="/api/export">导出完整备份（JSON）</a>
        <button className="btn" onClick={backup}>立即在本地生成备份</button>
        <button className="btn ghost" onClick={() => file.current?.click()}>从备份导入…</button>
        <input ref={file} type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && onImport(e.target.files[0])} />
      </div>
      {msg && <p className="callout callout-info">{msg}</p>}
      <p className="muted small">数据创建于 {data && new Date(data.createdAt).toLocaleString('zh-CN')} · 最近更新 {data && new Date(data.updatedAt).toLocaleString('zh-CN')}</p>
    </div>
  );
}
