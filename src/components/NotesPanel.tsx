import { useEffect, useRef, useState, type ClipboardEvent, type DragEvent } from 'react';
import { useStore } from '../lib/store';
import { Markdown } from './Markdown';
import { uploadImage } from '../lib/images';

export interface NoteInsert {
  md: string;
  /** Changes on every request so the same text can be inserted twice. */
  n: number;
}

/** Per-lesson personal notes. Markdown, autosaved (debounced), with image paste/drop/upload. */
export function NotesPanel({ lessonId, title, onClose, insert }: { lessonId: string; title: string; onClose?: () => void; insert?: NoteInsert | null }) {
  const { data, apply } = useStore();
  const saved = data?.notes[lessonId]?.content ?? '';
  const [text, setText] = useState(saved);
  const [preview, setPreview] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [uploading, setUploading] = useState(0);
  const [err, setErr] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const latest = useRef(text);
  const area = useRef<HTMLTextAreaElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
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
    latest.current = v;
    setDirty(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => save(v), 700);
  };

  // Flush pending edits when leaving the lesson so the last keystrokes are never lost.
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    return () => {
      if (latest.current !== (data?.notes[lessonId]?.content ?? '')) save(latest.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  /** Inserts markdown at the cursor (or appends at the end when the editor isn't focused). */
  const insertAt = (md: string, atCursor: boolean) => {
    const cur = latest.current;
    const el = area.current;
    if (atCursor && el && document.activeElement === el) {
      const s = el.selectionStart;
      const e = el.selectionEnd;
      const next = cur.slice(0, s) + md + cur.slice(e);
      onChange(next);
      requestAnimationFrame(() => el.setSelectionRange(s + md.length, s + md.length));
    } else {
      onChange((cur ? cur.trimEnd() + '\n\n' : '') + md.trim() + '\n');
    }
  };

  useEffect(() => {
    if (insert) {
      setPreview(false);
      insertAt(insert.md, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [insert?.n]);

  const addImages = async (files: File[], atCursor: boolean) => {
    const images = files.filter((f) => f.type.startsWith('image/'));
    if (!images.length) return;
    setErr('');
    setUploading((n) => n + images.length);
    for (const f of images) {
      try {
        const url = await uploadImage(f);
        insertAt(`\n![${f.name && f.name !== 'image.png' ? f.name.replace(/\.[^.]+$/, '') : '图片'}](${url})\n`, atCursor);
      } catch (e) {
        setErr((e as Error).message);
      } finally {
        setUploading((n) => n - 1);
      }
    }
  };

  const onPaste = (e: ClipboardEvent<HTMLTextAreaElement>) => {
    const files = [...e.clipboardData.files].filter((f) => f.type.startsWith('image/'));
    if (files.length) {
      e.preventDefault();
      addImages(files, true);
    }
  };

  const onDrop = (e: DragEvent) => {
    setDragOver(false);
    const files = [...e.dataTransfer.files];
    if (files.some((f) => f.type.startsWith('image/'))) {
      e.preventDefault();
      addImages(files, true);
    }
  };

  const images = [...text.matchAll(/!\[[^\]]*\]\((\/api\/images\/[^)\s]+)\)/g)].map((m) => m[1]);

  return (
    <aside className="notes">
      <div className="notes-head">
        <div>
          <div className="notes-title">我的笔记</div>
          <div className="notes-sub">{title}</div>
        </div>
        <div className="notes-actions">
          <button className="btn ghost small" onClick={() => fileInput.current?.click()} title="插入图片（也可以直接粘贴截图或拖入图片）">插入图片</button>
          <button className="btn ghost small" onClick={() => setPreview((p) => !p)}>{preview ? '编辑' : '预览'}</button>
          {onClose && <button className="btn ghost small" onClick={onClose} aria-label="关闭笔记">✕</button>}
        </div>
      </div>
      <input
        ref={fileInput}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        multiple
        hidden
        onChange={(e) => {
          addImages([...(e.target.files ?? [])], false);
          e.target.value = '';
        }}
      />
      {preview ? (
        <div className="notes-preview">{text ? <Markdown md={text} /> : <p className="muted">还没有笔记。</p>}</div>
      ) : (
        <textarea
          ref={area}
          className={`notes-input ${dragOver ? 'drag-over' : ''}`}
          value={text}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => dirty && save(latest.current)}
          onPaste={onPaste}
          onDragOver={(e) => {
            if ([...e.dataTransfer.items].some((i) => i.type.startsWith('image/'))) {
              e.preventDefault();
              setDragOver(true);
            }
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          placeholder={'用自己的话记录：\n- 我原来以为……现在明白……\n- 这对我们的 ToB / ToC 业务意味着……\n- 还没想清楚的问题……\n\n支持 Markdown，自动保存。\n可直接粘贴截图（⌘V）或拖入图片。\n在课程正文中选中文字，可一键高亮并记到这里。'}
        />
      )}
      {!preview && images.length > 0 && (
        <div className="notes-thumbs" aria-label="本笔记中的图片">
          {images.map((u, i) => (
            <a key={u + i} href={u} target="_blank" rel="noreferrer" title="在新窗口查看原图">
              <img src={u} alt="" loading="lazy" />
            </a>
          ))}
        </div>
      )}
      <div className="notes-foot">
        {err ? <span className="notes-err">{err}</span> : uploading > 0 ? '图片上传中…' : dirty ? '正在保存…' : saved ? `已保存 · ${new Date(data!.notes[lessonId].updatedAt).toLocaleString('zh-CN')}` : '自动保存'} · {text.length} 字
      </div>
    </aside>
  );
}
