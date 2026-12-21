import type { WidgetProps } from './index';

interface Opt { id: string; name: string; results: number; resultLabel: string; business: number; note: string; weekly?: number }
interface Scenario { title: string; budget: number; businessLabel: string; options: Opt[]; lesson: string }

// Illustrative numbers only: constructed to show directional relationships, not Meta benchmarks.
const SCENARIOS: Record<'tob' | 'toc', Scenario> = {
  tob: {
    title: 'Nova Arm · 每月 $6,000，目标是销售认可的合格线索（SQL）',
    budget: 6000,
    businessLabel: 'SQL（销售合格线索）',
    options: [
      { id: 'click', name: '链接点击（Link clicks）', results: 4000, resultLabel: '次点击', business: 2, note: '系统去找“爱点击的人”。点击很便宜，但大多数人只是好奇，几乎不留资。' },
      { id: 'lpv', name: '落地页浏览（Landing page views）', results: 3000, resultLabel: '次落地页浏览', business: 4, note: '比点击好一点：至少页面加载完成了。但系统仍然不知道谁会留资。' },
      { id: 'web-lead', name: '网站线索（Lead 事件，Maximize number of leads）', results: 60, resultLabel: '条网站线索', business: 12, note: '系统开始学习“谁会在官网提交表单”。数量少很多，但质量明显更好。' },
      { id: 'form', name: '即时表单线索（表单类型：More volume；目标：Maximize number of leads）', results: 150, resultLabel: '条表单线索', business: 9, note: '表单在 Meta 内自动填充、填写门槛低，线索多而便宜；但不少是随手提交，需要销售大量筛选。（“More volume / Higher intent”是表单类型，和优化目标是两件事。）' },
      { id: 'cl', name: '即时表单 + 合格线索优化（Maximize number of qualified leads，原 Conversion leads）', results: 50, resultLabel: '条表单线索', business: 15, note: '假设前提：账户已通过 CRM 集成回传线索阶段，且此前积累了符合官方建议量级（约每月 200 条以上）的历史线索。系统学习的是“哪些线索会变成合格线索”，而不是“谁会留资”，所以线索更少但更合格（Lesson 20、26）。' },
    ],
    lesson: '单次结果成本最低的选项，不一定是单个 SQL 成本最低的选项。这个例子展示了一种常见的情况：优化事件越接近真正的业务结果，系统找到的人越接近你要的人，但事件也越少、越贵。是否如此，要用你账户里的 CRM 数据验证。',
  },
  toc: {
    title: 'Nova Pal · 预购已开放，每月 $8,000，目标是预购订单',
    budget: 8000,
    businessLabel: '预购订单',
    options: [
      { id: 'click', name: '链接点击（Link clicks）', results: 6000, resultLabel: '次点击', business: 30, note: '流量很多，但系统找的是“会点击的人”，不是“会下单的人”。' },
      { id: 'lpv', name: '落地页浏览（Landing page views）', results: 5000, resultLabel: '次落地页浏览', business: 38, note: '过滤掉了误触和没加载完的访问，但仍然离“购买意图”很远。' },
      { id: 'signup', name: '邮箱订阅（Lead / CompleteRegistration）', results: 1600, resultLabel: '个订阅', business: 64, note: '订阅者是对新品感兴趣的人，后续可以通过邮件和社群转化（Lesson 28）。事件量足够，系统学得动。', weekly: 400 },
      { id: 'purchase', name: '预购购买（Purchase）', results: 100, resultLabel: '笔预购', business: 100, note: '直接优化最终目标，在这个例子中单笔预购成本最低。每月约 100 个事件（约 25 个/周），低于约 50 个/周的参考线，可能处于 Learning limited；但只要预购成本可接受，Learning limited 本身并不等于失败（Lesson 05）。', weekly: 25 },
    ],
    lesson: '这个例子里，越接近最终目标的事件，单笔预购越便宜，但事件也越少。常见的取舍是：事件量太少、表现不稳定时，先用量足够且与购买相关的“中间事件”；如果直接优化购买的成本已经可接受，就不必为了退出学习阶段而换事件。这是行业经验，需要在你的账户中验证。',
  },
};

interface S { picked?: string; seen?: string[]; done?: boolean }

export function OptimizeSim({ state, onChange, scenario = 'tob' }: WidgetProps<S> & { scenario?: 'tob' | 'toc' }) {
  const sc = SCENARIOS[scenario];
  const seen = state.seen ?? [];
  const pick = (id: string) => {
    const s = seen.includes(id) ? seen : [...seen, id];
    onChange({ picked: id, seen: s, done: state.done || s.length >= 3 });
  };
  const cur = sc.options.find((o) => o.id === state.picked);
  const money = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`;
  const visible = sc.options.filter((o) => seen.includes(o.id));
  const bestBiz = visible.length ? Math.min(...visible.map((o) => sc.budget / o.business)) : 0;
  const bestResult = visible.length ? Math.min(...visible.map((o) => sc.budget / o.results)) : 0;
  return (
    <div className="sim">
      <div className="w-head"><div><div className="w-kicker">模拟器 · 你优化什么，就得到什么</div><div className="w-title">{sc.title}</div></div><div className="muted small">已尝试 {seen.length}/{sc.options.length}</div></div>
      <div className="w-sub">选择一个优化事件，看看同样的预算会换来什么。至少比较 3 个选项。</div>
      <div className="chips">
        {sc.options.map((o) => (
          <button key={o.id} type="button" className={`chip ${state.picked === o.id ? 'on' : ''}`} onClick={() => pick(o.id)}>{o.name}</button>
        ))}
      </div>
      {cur && (
        <div className="w-result">
          <div className="verdict">{cur.name}</div>
          <p className="small">{cur.note}</p>
        </div>
      )}
      {visible.length > 0 && (
        <table className="sim-table">
          <thead><tr><th>优化事件</th><th>Ads Manager 里的“结果”</th><th>单次结果成本</th><th>{sc.businessLabel}</th><th>每个{sc.businessLabel.split('（')[0]}的成本</th></tr></thead>
          <tbody>
            {sc.options.filter((o) => seen.includes(o.id)).map((o) => {
              const cpr = sc.budget / o.results;
              const cpb = sc.budget / o.business;
              return (
                <tr key={o.id} className={state.picked === o.id ? 'row-on' : ''}>
                  <td>{o.name}{o.weekly !== undefined && <div className="small muted">约 {o.weekly} 个事件/周</div>}</td>
                  <td>{o.results.toLocaleString('en-US')} {o.resultLabel}</td>
                  <td className={cpr === bestResult ? 'cell-best' : ''}>{cpr < 10 ? `$${cpr.toFixed(2)}` : money(cpr)}</td>
                  <td>{o.business}</td>
                  <td className={cpb === bestBiz ? 'cell-best' : ''}>{money(cpb)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {state.done && <div className="w-result good"><b>规律：</b>{sc.lesson}</div>}
      <div className="callout callout-assumption">
        <div className="callout-title">模型假设与局限</div>
        <p>所有数字均为人为构造的一种示例结果，用来展示从业者常见的方向性观察（优化越浅：结果越多越便宜、业务转化往往越差），不是 Meta 的基准数据，也不是必然规律。真实结果取决于产品、素材、受众、落地页与销售流程，必须在你的账户中验证。</p>
      </div>
    </div>
  );
}
