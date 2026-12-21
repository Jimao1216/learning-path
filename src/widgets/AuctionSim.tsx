import type { WidgetProps } from './index';
import { Slider } from './Slider';

interface S { bid?: number; ear?: number; quality?: number; wonLowBid?: boolean; done?: boolean }

const COMPETITORS = [
  { name: '竞品 A · 大品牌', bid: 80, ear: 1.0, quality: 0.2 },
  { name: '竞品 B · 小众新品', bid: 40, ear: 2.5, quality: 0.4 },
];

/**
 * Teaching model of Meta's published auction idea: total value = bid × estimated action rate + ad quality.
 * Units are abstract; Meta does not publish the real weights or charging rule.
 */
export function AuctionSim({ state, onChange }: WidgetProps<S>) {
  const bid = state.bid ?? 60;
  const ear = state.ear ?? 1.5;
  const quality = state.quality ?? 0.1;
  const value = (b: number, e: number, q: number) => (b * e) / 100 + q;
  const rows = [
    { name: '你 · Nova Pal', bid, ear, quality, you: true },
    ...COMPETITORS.map((c) => ({ ...c, you: false })),
  ].map((r) => ({ ...r, part1: (r.bid * r.ear) / 100, total: value(r.bid, r.ear, r.quality) }));
  const sorted = [...rows].sort((a, b) => b.total - a.total || (a.you ? 1 : -1));
  const winner = sorted[0];
  const EPS = 1e-9;
  const tie = sorted.length > 1 && Math.abs(sorted[0].total - sorted[1].total) < EPS;
  const youWin = winner.you && !tie;
  const youTied = tie && (sorted[0].you || sorted[1].you) && Math.abs(rows[0].total - sorted[0].total) < EPS;
  const highestBid = Math.max(...rows.map((r) => r.bid));
  const set = (patch: Partial<S>) => {
    const n = { bid, ear, quality, ...patch };
    const totals = [value(n.bid, n.ear, n.quality), ...COMPETITORS.map((c) => value(c.bid, c.ear, c.quality))];
    const win = totals[0] > Math.max(totals[1], totals[2]) + 1e-9;
    const lowBidWin = win && n.bid < Math.max(...COMPETITORS.map((c) => c.bid));
    onChange({ ...n, wonLowBid: state.wonLowBid || lowBidWin, done: state.done || lowBidWin });
  };
  const max = Math.max(...rows.map((r) => r.total), 1.8);

  return (
    <div className="sim">
      <div className="w-head"><div><div className="w-kicker">模拟器 · 一次广告竞价</div><div className="w-title">一位用户打开 Instagram，三条广告竞争同一个位置</div></div></div>
      <div className="w-sub">调整你的三个变量（均为虚构教学参数）。本模型中，总价值 = 出价 × 预估行动率 + 广告质量。目标：<b>在出价不是最高的情况下胜出</b>。</div>
      <div className="sim-grid">
        <Slider label="出价（愿为一次转化支付）" value={bid} min={20} max={150} step={5} format={(v) => `$${v}`} onChange={(v) => set({ bid: v })} hint="现实中多数情况下由出价策略自动决定" />
        <Slider label="预估行动率（这位用户转化的概率）" value={ear} min={0.5} max={5} step={0.1} format={(v) => `${v.toFixed(1)}%`} onChange={(v) => set({ ear: v })} hint="受素材与这位用户的相关性、历史信号影响" />
        <Slider label="广告质量" value={quality} min={0} max={0.8} step={0.05} format={(v) => v.toFixed(2)} onChange={(v) => set({ quality: v })} hint="受用户反馈、低质特征（如诱导互动、标题党）影响" />
      </div>
      <div className="auction-rows">
        {sorted.map((r, i) => (
          <div key={r.name} className={`auction-row ${r.you ? 'you' : ''}`}>
            <span className="auction-rank">{i + 1}</span>
            <div className="auction-main">
              <div className="auction-name">{r.name}{r.bid === highestBid && <span className="tag">出价最高</span>}{i === 0 && !tie && <span className="tag win">胜出</span>}{tie && i < 2 && <span className="tag">并列</span>}</div>
              <div className="sim-bar-track">
                <div className="auction-part bidpart" style={{ width: `${(r.part1 / max) * 100}%` }} />
                <div className="auction-part qpart" style={{ left: `${(r.part1 / max) * 100}%`, width: `${(r.quality / max) * 100}%` }} />
              </div>
              <div className="small muted">${r.bid} × {r.ear.toFixed(1)}% = {r.part1.toFixed(2)}　+ 质量 {r.quality.toFixed(2)}　= <b>{r.total.toFixed(2)}</b></div>
            </div>
          </div>
        ))}
        <div className="auction-legend small muted"><span className="lg bidpart" /> 出价 × 预估行动率　<span className="lg qpart" /> 广告质量</div>
      </div>
      <div className={`w-result ${youWin ? (bid < highestBid ? 'good' : 'mid') : youTied ? 'mid' : 'bad'}`}>
        {youTied
          ? <><b>并列。</b>总价值打平时，本模型不判定胜负——继续调整一个变量。</>
          : youWin
            ? bid < highestBid
              ? <><b>你胜出了，而且出价不是最高的。</b>这就是总价值的含义：系统选的是综合价值最高的广告，而不是出价最高的广告。</>
              : <><b>你胜出了，但出价是三者中最高的。</b>本任务要找的是另一条路：把出价调回 $80 以下，只改变另外两个变量中的一个，看能否胜出。</>
            : <><b>{winner.name} 胜出。</b>看看它的优势在哪一段：是出价，还是预估行动率和质量？建议每次只改一个变量。</>}
      </div>
      <div className="callout callout-assumption">
        <div className="callout-title">模型假设与局限</div>
        <p>“出价 × 预估行动率 + 广告质量”的写法来自 Meta 2020 年的官方文章；当前帮助中心只说总价值是这三个因素的组合，具体权重与运算方式未公开。真实系统中，预估行动率和广告质量由模型针对每位用户、每次展示分别预测。本模型简化了：竞品参数固定；不模拟底价（price floor）、预算节奏（pacing）和扣费金额（Meta 只说明不会收取超过你出价的费用，未公开精确扣费规则）。所有数字均为虚构，只用于理解“谁胜出”与三个变量的关系，不能用来推断实际花费。</p>
      </div>
    </div>
  );
}
