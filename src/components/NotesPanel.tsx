import { useEffect, useRef, useState } from 'react';
import { useStore } from '../lib/store';
import { Markdown } from './Markdown';

/** Per-lesson personal notes. Markdown, autosaved (debounced) to learner data. */
export function NotesPanel({ lessonId, title, onClose, quote }: { lessonId: string; title: string; onClose?: () => void; quote?: string }) {
  const { data, apply } = useStore();
  const saved = data?.notes[lessonId]?.content ?? '';
  const [text, setText] = useState(saved);
  const [preview, setPreview] = useState(false);
  const [dirty, setDirty] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const latest = useRef(text);
  latest.current = text;

  useEffect(() => {
    if (!dirty) setText(saved);
  }, [saved, dirty]);

  const save = (value: string) => {
    apply([{ op: 'set', path: ['notes', lessonId], value: { content: value, updatedAt: new Date().toISOString() } }]);
    setDirty(false);
  };

  const onChange = (v: string) => {
    setText(v);
    setDirty(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => save(v), 700);
  };

  // Flush on unmount so switching pages never loses the last keystrokes.
  useEffect(
    () => () => {
      clearTimeout(timer.current);
    },
    [],
  );
  useEffect(() => {
    return () => {
      if (latest.current !== (data?.notes[lessonId]?.content ?? '')) save(latest.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  useEffect(() => {
    if (quote) onChange((latest.current ? latest.current.trimEnd() + '\n\n' : '') + quote + '\n');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quote]);

  return (
    <aside className="notes">
      <div className="notes-head">
        <div>
          <div className="notes-title">我的笔记</div>
          <div className="notes-sub">{title}</div>
        </div>
        <div className="notes-actions">
          <button className="btn ghost small" onClick={() => setPreview((p) => !p)}>{preview ? '编辑' : '预览'}</button>
          {onClose && <button className="btn ghost small" onClick={onClose} aria-label="关闭笔记">✕</button>}
        </div>
      </div>
      {preview ? (
        <div className="notes-preview">{text ? <Markdown md={text} /> : <p className="muted">还没有笔记。</p>}</div>
      ) : (
        <textarea
          className="notes-input"
          value={text}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => dirty && save(text)}
          placeholder={'用自己的话记录：\n- 我原来以为……现在明白……\n- 这对我们的 ToB / ToC 业务意味着……\n- 还没想清楚的问题……\n\n支持 Markdown，自动保存。'}
        />
      )}
      <div className="notes-foot">{dirty ? '正在保存…' : saved ? `已保存 · ${new Date(data!.notes[lessonId].updatedAt).toLocaleString('zh-CN')}` : '自动保存'} · {text.length} 字</div>
    </aside>
  );
}
