import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { applyHighlights, quoteMarkdown, readSelection } from '../lib/highlights';
import { useNavigate } from 'react-router-dom';
import type { Lesson } from '../../content/schema';
import { useStore } from '../lib/store';
import { Callout, Check, Dialogue, Reveal, WidgetBlock, gateDone, isGate } from '../components/Blocks';
import { Markdown } from '../components/Markdown';
import type { Op } from '../lib/types';

export default function LessonLearn({ lesson, stepId, lessonLabel, onQuote }: { lesson: Lesson; stepId: string; lessonLabel: string; onQuote: (md: string) => void }) {
  const { data, apply } = useStore();
  const navigate = useNavigate();
  const p = data?.lessons[lesson.id];
  const idx = Math.max(0, lesson.steps.findIndex((s) => s.id === stepId));
  const step = lesson.steps[idx];
  const base = ['lessons', lesson.id];
  const topRef = useRef<HTMLDivElement>(null);
  const [tool, setTool] = useState<{ x: number; y: number; below?: boolean; text?: string; inMd?: boolean; removeId?: string; flash?: string } | null>(null);
  const highlights = Object.entries(p?.highlights ?? {}).filter(([, h]) => h.stepId === step.id);

  // Re-apply highlights after every render (new blocks appear as the learner progresses).
  useLayoutEffect(() => {
    if (topRef.current) applyHighlights(topRef.current, highlights);
  });

  useEffect(() => {
    const hide = () => setTool((t) => (t?.flash ? t : null));
    window.addEventListener('scroll', hide, { passive: true });
    return () => window.removeEventListener('scroll', hide);
  }, []);

  const onMouseUp = (e: React.MouseEvent) => {
    const container = topRef.current;
    if (!container) return;
    if ((e.target as HTMLElement).closest('.hl-tool')) return;
    setTimeout(() => {
      const sel = readSelection(container);
      if (sel) {
        // Near the top the sticky header would cover the button, so show it below the selection instead.
        const below = sel.rect.top < 110;
        setTool({ x: sel.rect.left + sel.rect.width / 2, y: below ? sel.rect.bottom : sel.rect.top, below, text: sel.text, inMd: sel.inMd });
        return;
      }
      const mark = (e.target as HTMLElement).closest('mark.hl') as HTMLElement | null;
      if (mark?.dataset.hl) {
        const r = mark.getBoundingClientRect();
        const below = r.top < 110;
        setTool({ x: r.left + r.width / 2, y: below ? r.bottom : r.top, below, removeId: mark.dataset.hl });
      } else setTool(null);
    }, 0);
  };

  const saveHighlight = () => {
    if (!tool?.text) return;
    const id = `h${Date.now().toString(36)}`;
    if (tool.inMd) apply([{ op: 'set', path: [...base, 'highlights', id], value: { stepId: step.id, text: tool.text, at: new Date().toISOString() } }]);
    onQuote(quoteMarkdown(tool.text, { lessonLabel, stepLabel: `步骤 ${idx + 1}「${step.title}」`, href: `/lesson/${lesson.id}?step=${step.id}` }));
    window.getSelection()?.removeAllRanges();
    setTool({ ...tool, text: undefined, flash: '已记入笔记' });
    setTimeout(() => setTool(null), 1200);
  };

  const removeHighlight = () => {
    if (!tool?.removeId) return;
    apply([{ op: 'delete', path: [...base, 'highlights', tool.removeId] }]);
    setTool(null);
  };

  useEffect(() => {
    const ops: Op[] = [{ op: 'set', path: ['lastVisit'], value: { lessonId: lesson.id, stepId: step.id, at: new Date().toISOString() } }];
    ops.push({ op: 'set', path: [...base, 'currentStepId'], value: step.id });
    if (!p?.startedAt) ops.push({ op: 'set', path: [...base, 'startedAt'], value: new Date().toISOString() });
    apply(ops);
    window.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id, step.id]);

  // Progressive disclosure: show blocks up to and including the first unfinished interaction.
  const visible: typeof step.blocks = [];
  let blocked = false;
  for (const b of step.blocks) {
    visible.push(b);
    if (isGate(b) && !gateDone(b, p)) {
      blocked = true;
      break;
    }
  }

  const finishStep = () => {
    const now = new Date().toISOString();
    const ops: Op[] = [{ op: 'set', path: [...base, 'completedSteps', step.id], value: p?.completedSteps?.[step.id] ?? now }];
    const next = lesson.steps[idx + 1];
    if (next) {
      ops.push({ op: 'set', path: [...base, 'currentStepId'], value: next.id });
      apply(ops);
      navigate(`/lesson/${lesson.id}?step=${next.id}`);
    } else {
      if (!p?.completedAt) ops.push({ op: 'set', path: [...base, 'completedAt'], value: now });
      apply(ops);
      navigate(`/lesson/${lesson.id}/practice`);
    }
  };

  return (
    <div className="learn" ref={topRef} onMouseUp={onMouseUp}>
      {tool && (
        <div className={`hl-tool ${tool.below ? 'below' : ''}`} style={{ left: tool.x, top: tool.y }} onMouseDown={(e) => e.preventDefault()}>
          {tool.flash ? <span>✓ {tool.flash}</span> : tool.removeId ? <button onClick={removeHighlight}>取消高亮</button> : <button onClick={saveHighlight}>{tool.inMd ? '高亮并记入笔记' : '记入笔记'}</button>}
        </div>
      )}
      {idx === 0 && (
        <section className="lesson-intro">
          <div className="objectives">
            <div className="obj-title">学完这节课，你将能够</div>
            <ul>{lesson.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
          <div className="scenario">
            <div className="obj-title">贯穿本课的情境 · {lesson.scenario.title}</div>
            <Markdown md={lesson.scenario.md} />
          </div>
        </section>
      )}
      <div className="step-head">
        <div className="step-count">步骤 {idx + 1} / {lesson.steps.length}</div>
        <h1>{step.title}</h1>
        <div className="step-bar"><div style={{ width: `${((idx + (blocked ? 0.5 : 1)) / lesson.steps.length) * 100}%` }} /></div>
      </div>
      {visible.map((b, i) => {
        const key = 'id' in b ? b.id : `${step.id}-${i}`;
        switch (b.type) {
          case 'md':
            return <Markdown key={key} md={b.md} className="fade-in" />;
          case 'callout':
            return <Callout key={key} tone={b.tone} title={b.title} md={b.md} />;
          case 'dialogue':
            return <Dialogue key={key} lines={b.lines} />;
          case 'check':
            return (
              <Check
                key={key}
                block={b}
                saved={p?.checks?.[b.id]}
                onAnswer={(answer, correct) => apply([{ op: 'set', path: [...base, 'checks', b.id], value: { answer, correct, at: new Date().toISOString() } }])}
              />
            );
          case 'reveal':
            return <Reveal key={key} block={b} saved={p?.reveals?.[b.id]} onSave={(text) => apply([{ op: 'set', path: [...base, 'reveals', b.id], value: { text, at: new Date().toISOString() } }])} />;
          case 'widget':
            return <WidgetBlock key={key} block={b} state={p?.widgets?.[b.id] ?? {}} onChange={(s) => apply([{ op: 'set', path: [...base, 'widgets', b.id], value: s }])} />;
        }
      })}
      {blocked ? (
        <div className="gate-hint">完成上面的互动后，内容会继续展开。</div>
      ) : (
        <div className="step-foot fade-in">
          {idx > 0 && <button className="btn ghost" onClick={() => navigate(`/lesson/${lesson.id}?step=${lesson.steps[idx - 1].id}`)}>上一步</button>}
          <button className="btn primary" onClick={finishStep}>{idx + 1 < lesson.steps.length ? '完成，下一步 →' : '完成学习，去实操练习 →'}</button>
        </div>
      )}
    </div>
  );
}
