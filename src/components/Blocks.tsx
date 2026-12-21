import { useState } from 'react';
import type { Block, CheckBlock as CheckT, DialogueLine } from '../../content/schema';
import { Markdown } from './Markdown';
import { sameSet } from '../lib/grading';
import { widgets } from '../widgets';
import type { LessonProgress } from '../lib/types';

const WHO: Record<DialogueLine['who'], { name: string; avatar: string }> = {
  mentor: { name: 'Maya · 增长导师', avatar: 'M' },
  you: { name: '你', avatar: '你' },
  boss: { name: '老板', avatar: '板' },
  agency: { name: '代理商', avatar: '代' },
  sales: { name: '销售', avatar: '销' },
  dev: { name: '开发', avatar: '开' },
};

export function Dialogue({ lines }: { lines: DialogueLine[] }) {
  return (
    <div className="dialogue">
      {lines.map((l, i) => (
        <div key={i} className={`bubble-row ${l.who === 'you' ? 'me' : ''}`}>
          <div className={`avatar av-${l.who}`}>{WHO[l.who].avatar}</div>
          <div className="bubble">
            <div className="bubble-name">{WHO[l.who].name}</div>
            <Markdown md={l.text} />
          </div>
        </div>
      ))}
    </div>
  );
}

const CALLOUT_LABEL = { info: '说明', tip: '实战经验', warn: '注意', assumption: '模型假设与局限', myth: '常见误区' } as const;

export function Callout({ tone, title, md }: { tone: keyof typeof CALLOUT_LABEL; title?: string; md: string }) {
  return (
    <div className={`callout callout-${tone}`}>
      <div className="callout-title">{title ?? CALLOUT_LABEL[tone]}</div>
      <Markdown md={md} />
    </div>
  );
}

export function Check({ block, saved, onAnswer }: { block: CheckT; saved?: { answer: string[]; correct: boolean }; onAnswer: (answer: string[], correct: boolean) => void }) {
  const [sel, setSel] = useState<string[]>(saved?.answer ?? []);
  const [retry, setRetry] = useState(false);
  const answered = !!saved && !retry;
  const right = block.options.filter((o) => o.correct).map((o) => o.id);
  const toggle = (id: string) => {
    if (answered) return;
    setSel((s) => (block.multiple ? (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]) : [id]));
  };
  const submit = () => {
    if (!sel.length) return;
    setRetry(false);
    onAnswer(sel, sameSet(sel, right));
  };
  return (
    <div className={`check ${answered ? (saved.correct ? 'is-right' : 'is-wrong') : ''}`}>
      <div className="check-kind">{block.mode === 'predict' ? '先猜一猜' : '理解检查'}{block.multiple ? ' · 多选' : ''}</div>
      <Markdown md={block.prompt} className="check-prompt" />
      <div className="options">
        {block.options.map((o) => {
          const picked = (answered ? saved.answer : sel).includes(o.id);
          const cls = answered ? (o.correct ? 'opt-right' : picked ? 'opt-wrong' : 'opt-dim') : picked ? 'opt-picked' : '';
          return (
            <div key={o.id} className="opt-wrap">
              <button type="button" className={`opt ${cls}`} onClick={() => toggle(o.id)} aria-pressed={picked}>
                <Markdown md={o.text} inline />
              </button>
              {answered && (picked || o.correct) && (
                <div className={`opt-feedback ${o.correct ? 'fb-right' : 'fb-wrong'}`}>
                  <Markdown md={o.feedback} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {!answered ? (
        <button className="btn primary" disabled={!sel.length} onClick={submit}>
          {block.mode === 'predict' ? '提交我的预测' : '提交'}
        </button>
      ) : (
        <div className="check-result">
          <div className="verdict">{saved.correct ? (block.mode === 'predict' ? '猜对了。看看你的理由是否也对：' : '正确。') : block.mode === 'predict' ? '和多数新手的直觉一样——这正是这一步要拆解的。' : '还差一点。'}</div>
          <Markdown md={block.explain} />
          {!saved.correct && (
            <button className="btn ghost small" onClick={() => { setRetry(true); setSel([]); }}>
              再试一次
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function Reveal({ block, saved, onSave }: { block: Extract<Block, { type: 'reveal' }>; saved?: { text: string }; onSave: (text: string) => void }) {
  const [text, setText] = useState(saved?.text ?? '');
  const shown = !!saved;
  return (
    <div className="reveal">
      <div className="check-kind">想一想，再看答案</div>
      <Markdown md={block.prompt} className="check-prompt" />
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={block.placeholder ?? '用一两句话写下你的想法（写下来比在脑子里想更有效）'} rows={3} disabled={shown} />
      {!shown ? (
        <button className="btn primary" disabled={text.trim().length < 4} onClick={() => onSave(text.trim())}>
          写好了，看参考思路
        </button>
      ) : (
        <div className="reveal-answer">
          <div className="verdict">参考思路 — 和你的想法对比一下</div>
          <Markdown md={block.answerMd} />
        </div>
      )}
    </div>
  );
}

/** Is a block an interaction the learner must complete before the step continues? */
export function isGate(b: Block) {
  return b.type === 'check' || b.type === 'reveal' || b.type === 'widget';
}

export function gateDone(b: Block, p: LessonProgress | undefined) {
  if (b.type === 'check') return !!p?.checks?.[b.id];
  if (b.type === 'reveal') return !!p?.reveals?.[b.id];
  if (b.type === 'widget') return !!(p?.widgets?.[b.id] as { done?: boolean } | undefined)?.done;
  return true;
}

export function WidgetBlock({ block, state, onChange }: { block: Extract<Block, { type: 'widget' }>; state: any; onChange: (s: any) => void }) {
  const W = widgets[block.widget];
  if (!W) return <div className="callout callout-warn">未找到交互组件：{block.widget}</div>;
  return (
    <div className="widget">
      <W state={state} onChange={onChange} {...(block.props ?? {})} />
    </div>
  );
}
