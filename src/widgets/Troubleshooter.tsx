import type { WidgetProps } from './index';
import { Markdown } from '../components/Markdown';

interface Stage { q: string; options: { id: string; text: string; correct?: boolean; feedback: string }[] }
interface Case { id: string; title: string; symptom: string; stages: Stage[]; lesson: string }
interface TState { attempts?: Record<string, string[]>; done?: boolean }

// Attempts are keyed per case AND stage ("caseId:stageIndex"): option ids repeat across stages.
const key = (c: Case, si: number) => `${c.id}:${si}`;
const stageCleared = (attempts: Record<string, string[]>, c: Case, si: number) =>
  (attempts[key(c, si)] ?? []).some((id) => c.stages[si].options.find((o) => o.id === id)?.correct);

export function Troubleshooter({ state, onChange, cases }: WidgetProps<TState> & { cases: Case[] }) {
  const attempts = state.attempts ?? {};
  const stageOf = (c: Case) => {
    let s = 0;
    while (s < c.stages.length && stageCleared(attempts, c, s)) s++;
    return s;
  };
  const choose = (c: Case, si: number, optId: string) => {
    const next = { ...attempts, [key(c, si)]: [...(attempts[key(c, si)] ?? []), optId] };
    const done = cases.every((cc) => cc.stages.every((_, i) => stageCleared(next, cc, i)));
    onChange({ attempts: next, done });
  };
  return (
    <div>
      <div className="w-head"><div><div className="w-kicker">诊断台</div><div className="w-title">三个真实会遇到的故障</div></div><div className="muted small">{cases.filter((c) => stageOf(c) === c.stages.length).length}/{cases.length} 已解决</div></div>
      <div className="w-sub">像排查问题的负责人一样：先做最可能、成本最低、风险最小的检查。每一步都有反馈，选错也没关系。</div>
      {cases.map((c) => {
        const cleared = stageOf(c);
        return (
          <div key={c.id} className="ts-case">
            <div className="ts-title">{c.title}</div>
            <div className="ts-symptom"><Markdown md={c.symptom} /></div>
            {c.stages.slice(0, Math.min(cleared + 1, c.stages.length)).map((st, si) => {
              const tried = attempts[key(c, si)] ?? [];
              return (
                <div key={si} className="ts-stage">
                  <div className="ts-q"><Markdown md={st.q} inline /></div>
                  <div className="drill-opts">
                    {st.options.map((o) => {
                      const was = tried.includes(o.id);
                      return (
                        <button key={o.id} type="button" disabled={si < cleared} className={`opt small-opt ${was ? (o.correct ? 'opt-right' : 'opt-wrong') : ''}`} onClick={() => !was && choose(c, si, o.id)}>
                          <Markdown md={o.text} inline />
                        </button>
                      );
                    })}
                  </div>
                  {tried.map((id) => {
                    const o = st.options.find((x) => x.id === id)!;
                    return <div key={id} className={`opt-feedback ${o.correct ? 'fb-right' : 'fb-wrong'}`}><Markdown md={(o.correct ? '✓ ' : '✗ ') + o.feedback} /></div>;
                  })}
                </div>
              );
            })}
            {cleared === c.stages.length && <div className="w-result good"><Markdown md={'**这个案例的规律：**' + c.lesson} /></div>}
          </div>
        );
      })}
    </div>
  );
}
