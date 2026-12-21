import type { WidgetProps } from './index';
import { Markdown } from '../components/Markdown';

/**
 * Generic "match each item to one option" drill with per-pair feedback.
 * Used for: tool finder (task → tool), permission planner (role → access bundle).
 * Learner may retry wrong items; done when every item is answered correctly.
 */
export interface DrillItem {
  id: string;
  prompt: string; // markdown
  options: { id: string; text: string; correct?: boolean; feedback: string }[];
}

export interface DrillState {
  picks?: Record<string, string>;
  firstTry?: Record<string, boolean>;
  done?: boolean;
}

export function ChoiceDrill({ state, onChange, items, kicker, title, sub, layout = 'list' }: WidgetProps<DrillState> & { items: DrillItem[]; kicker: string; title: string; sub: string; layout?: 'list' | 'chips' }) {
  const picks = state.picks ?? {};
  const firstTry = state.firstTry ?? {};
  const pick = (item: DrillItem, optId: string) => {
    const nextPicks = { ...picks, [item.id]: optId };
    const nextFirst = item.id in firstTry ? firstTry : { ...firstTry, [item.id]: !!item.options.find((o) => o.id === optId)?.correct };
    const done = items.every((it) => it.options.find((o) => o.id === nextPicks[it.id])?.correct);
    onChange({ picks: nextPicks, firstTry: nextFirst, done });
  };
  const solved = items.filter((it) => it.options.find((o) => o.id === picks[it.id])?.correct).length;
  const firstRight = Object.values(firstTry).filter(Boolean).length;
  return (
    <div>
      <div className="w-head"><div><div className="w-kicker">{kicker}</div><div className="w-title">{title}</div></div><div className="muted small">{solved}/{items.length}</div></div>
      <div className="w-sub">{sub}</div>
      <div className="w-grid">
        {items.map((it, i) => {
          const chosen = it.options.find((o) => o.id === picks[it.id]);
          return (
            <div key={it.id} className="drill-item">
              <div className="drill-prompt"><span className="drill-n">{i + 1}</span><Markdown md={it.prompt} inline /></div>
              <div className={layout === 'chips' ? 'chips' : 'drill-opts'}>
                {it.options.map((o) => {
                  const on = picks[it.id] === o.id;
                  const cls = on ? (o.correct ? 'good' : 'bad') : '';
                  return (
                    <button key={o.id} type="button" className={layout === 'chips' ? `chip ${cls}` : `opt small-opt ${on ? (o.correct ? 'opt-right' : 'opt-wrong') : ''}`} onClick={() => !chosen?.correct && pick(it, o.id)} disabled={!!chosen?.correct && !on}>
                      <Markdown md={o.text} inline />
                    </button>
                  );
                })}
              </div>
              {chosen && <div className={`opt-feedback ${chosen.correct ? 'fb-right' : 'fb-wrong'}`}><Markdown md={(chosen.correct ? '✓ ' : '✗ ') + chosen.feedback + (chosen.correct ? '' : ' **再选一次。**')} /></div>}
            </div>
          );
        })}
      </div>
      {state.done && <div className="w-result good">全部完成。第一次就选对 {firstRight}/{items.length} 项{firstRight < items.length ? '——选错的那几项，正是值得写进笔记的地方。' : '。'}</div>}
    </div>
  );
}
