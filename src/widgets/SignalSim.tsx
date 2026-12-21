import type { WidgetProps } from './index';
import { Slider } from './Slider';

interface S { budget?: number; cpa?: number; adSets?: number; moved?: boolean; moves?: number; done?: boolean }
interface P { mode?: 'structure' | 'learning'; threshold?: number; windowDays?: number; defaultBudget?: number; defaultCpa?: number; defaultAdSets?: number }

/** Teaching model: how budget, cost per optimization event and ad set count decide the signal each ad set gets. */
export function SignalSim({ state, onChange, mode = 'structure', threshold = 50, windowDays = 7, defaultBudget = 2000, defaultCpa = 40, defaultAdSets = 5 }: WidgetProps<S> & P) {
  const budget = state.budget ?? defaultBudget;
  const cpa = state.cpa ?? defaultCpa;
  const adSets = state.adSets ?? defaultAdSets;
  const perWindowBudget = (budget * windowDays) / 7;
  const total = perWindowBudget / cpa;
  const per = total / adSets;
  const ok = per >= threshold;
  const set = (patch: Partial<S>) => {
    const n = { budget, cpa, adSets, ...patch };
    const perN = ((n.budget * windowDays) / 7 / n.cpa) / n.adSets;
    const moves = (state.moves ?? 0) + 1;
    // Completing does not require crossing the line: recognising that it is out of reach is also a valid finding.
    onChange({ ...n, moved: true, moves, done: state.done || perN >= threshold || moves >= 4 });
  };
  const needBudget = Math.ceil((threshold * adSets * cpa * 7) / windowDays);
  const maxAdSets = Math.floor(total / threshold);
  const needCpa = Math.floor(perWindowBudget / (threshold * adSets));
  const money = (v: number) => `$${v.toLocaleString('en-US')}`;
  const barMax = Math.max(threshold * 1.6, per * 1.1);

  return (
    <div className="sim">
      <div className="w-head"><div><div className="w-kicker">模拟器 · {mode === 'structure' ? '结构与信号量' : '学习阶段与信号量'}</div><div className="w-title">{mode === 'structure' ? '把预算拆成更多 Ad Set，会发生什么？' : '这个 Ad Set 有足够的信号走出学习阶段吗？'}</div></div></div>
      <div className="w-sub">调整三个变量，观察每个 Ad Set 在 {windowDays} 天内能获得多少个优化事件，与约 {threshold} 个的参考线比较。</div>
      <div className="sim-grid">
        <Slider label="每周预算" value={budget} min={300} max={20000} step={100} format={money} onChange={(v) => set({ budget: v })} />
        <Slider label="每个优化事件的成本（CPA）" value={cpa} min={2} max={400} step={1} format={money} onChange={(v) => set({ cpa: v })} hint="事件越“深”（如成交、合格线索），通常越贵" />
        <Slider label="Ad Set 数量" value={adSets} min={1} max={24} step={1} format={(v) => `${v} 个`} onChange={(v) => set({ adSets: v })} />
      </div>
      <div className="sim-bars">
        {Array.from({ length: adSets }).map((_, i) => (
          <div key={i} className="sim-bar-row">
            <span className="sim-bar-label">Ad Set {i + 1}</span>
            <div className="sim-bar-track">
              <div className={`sim-bar ${ok ? 'ok' : 'low'}`} style={{ width: `${Math.min(100, (per / barMax) * 100)}%` }} />
              <div className="sim-threshold" style={{ left: `${(threshold / barMax) * 100}%` }} title={`参考线 ${threshold}`} />
            </div>
            <span className="sim-bar-val">{per < 10 ? per.toFixed(1) : Math.round(per)}</span>
          </div>
        ))}
      </div>
      <div className={`w-result ${ok ? 'good' : 'bad'}`}>
        <div className="verdict">{ok ? `每个 Ad Set 约 ${Math.round(per)} 个事件 / ${windowDays} 天：达到参考线，系统有足够信号学习` : `每个 Ad Set 只有约 ${per < 10 ? per.toFixed(1) : Math.round(per)} 个事件 / ${windowDays} 天：低于参考线，容易停在学习阶段（Learning limited）`}</div>
        <div className="small">
          账户整体每 {windowDays} 天约 {Math.round(total)} 个事件。要让每个 Ad Set 达到 {threshold} 个，可以：
          预算提高到 ≥ {money(needBudget)}/周；{maxAdSets >= 1 ? <>或把 Ad Set 合并到 ≤ {maxAdSets} 个；</> : <>（单靠合并不够：即使合并成 1 个，也只有约 {Math.round(total)} 个）；</>}或换一个更“浅”、单价 ≤ {money(Math.max(needCpa, 0))} 的优化事件。
        </div>
      </div>
      {state.moved && <p className="muted small">每次只动一个变量。哪个杠杆对你的业务最现实？如果在现实预算下怎么调都达不到，这本身就是重要发现——参考线只是诊断标尺，最终要看业务结果（如合格线索、预购）的成本是否可接受。</p>}
      <div className="callout callout-assumption">
        <div className="callout-title">模型假设与局限</div>
        <p>这是教学模型：假设预算在各 Ad Set 间平均分配、CPA 不随预算变化。现实中，加预算通常会推高边际成本（Lesson 25），系统也不会平均分配预算（Lesson 06）。“约 {threshold} 个 / {windowDays} 天”是 Meta 给出的参考，不是一个一到就切换的精确开关。</p>
      </div>
    </div>
  );
}
