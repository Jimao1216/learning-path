import { Link } from 'react-router-dom';
import type { Lesson } from '../../content/schema';
import { useStore } from '../lib/store';
import { Markdown } from '../components/Markdown';
import { useEffect, useRef, useState } from 'react';

function RecordBox({ value, onSave, placeholder }: { value: string; onSave: (v: string) => void; placeholder: string }) {
  const [v, setV] = useState(value);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => setV(value), [value]);
  return (
    <textarea
      rows={3}
      value={v}
      placeholder={placeholder}
      onChange={(e) => {
        setV(e.target.value);
        clearTimeout(t.current);
        const next = e.target.value;
        t.current = setTimeout(() => onSave(next), 700);
      }}
      onBlur={() => v !== value && onSave(v)}
    />
  );
}

export default function LessonPractice({ lesson }: { lesson: Lesson }) {
  const { data, apply } = useStore();
  const rec = data?.practice[lesson.id]?.tasks ?? {};
  const pr = lesson.practice;
  const set = (taskId: string, patch: Record<string, unknown>) =>
    apply([
      { op: 'merge', path: ['practice', lesson.id, 'tasks', taskId], value: { ...patch, at: new Date().toISOString() } },
      { op: 'set', path: ['practice', lesson.id, 'updatedAt'], value: new Date().toISOString() },
    ]);
  const doneCount = pr.tasks.filter((t) => rec[t.id]?.done).length;
  return (
    <div className="practice">
      <div className="eyebrow">实操练习</div>
      <h1>{pr.title}</h1>
      <Markdown md={pr.intro} />
      <div className="callout callout-warn">
        <div className="callout-title">安全规则（真实账户）</div>
        <ul>{pr.safety.map((s) => <li key={s}><Markdown md={s} inline /></li>)}</ul>
      </div>
      <p className="muted">已完成 {doneCount} / {pr.tasks.length} 项。记录会自动保存到你的实践记录中。</p>
      {pr.tasks.map((t, i) => (
        <div key={t.id} className={`task ${rec[t.id]?.done ? 'task-done' : ''}`}>
          <div className="task-head">
            <span className="task-num">{i + 1}</span>
            <div>
              <div className="task-title">{t.title}</div>
              <div className="task-where">位置：<Markdown md={t.where} inline /></div>
            </div>
          </div>
          <ol>{t.steps.map((s) => <li key={s}><Markdown md={s} inline /></li>)}</ol>
          {t.record && <RecordBox value={rec[t.id]?.record ?? ''} placeholder={t.record} onSave={(v) => set(t.id, { record: v })} />}
          <label className="checkline">
            <input type="checkbox" checked={!!rec[t.id]?.done} onChange={(e) => set(t.id, { done: e.target.checked })} /> 已完成
          </label>
        </div>
      ))}
      <details className="fallback">
        <summary>没有权限或暂时无法访问真实后台？替代练习</summary>
        <Markdown md={pr.fallback} />
      </details>
      <div className="step-foot">
        <Link className="btn primary" to={`/lesson/${lesson.id}/quiz`}>去课后考核 →</Link>
      </div>
    </div>
  );
}
