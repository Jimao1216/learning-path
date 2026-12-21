import type { WidgetProps } from './index';

type Owner = 'us' | 'agency' | 'person';
type Outcome = 'safe' | 'risk' | 'lost';
interface Asset { id: string; name: string; role: string; allowed: Owner[]; events: Record<string, Record<Owner, [Outcome, string]>> }

const OWNERS: Record<Owner, string> = { us: '我们公司的 Business Portfolio', agency: '代理商的 Business Portfolio', person: '某位员工的个人账号（不在任何组合中）' };

const EVENTS = {
  agency: { title: '推演 A：半年后，你们决定更换代理商', short: '更换代理商' },
  person: { title: '推演 B：负责投放的同事离职，或他的个人账号被限制', short: '同事离职 / 个人号受限' },
} as const;

// Outcomes are derived from Meta Help Center rules (see resources/research/lesson-01-research.md, L01-S05/S11/S19/S22/S27/S30/S35).
const ASSETS: Asset[] = [
  {
    id: 'page', name: 'Facebook Page', role: '广告以它的名义出现；粉丝、评论、口碑都积累在这里', allowed: ['us', 'agency', 'person'],
    events: {
      agency: { us: ['safe', '移除合作伙伴即可，Page 和它的全部历史都在你手里。'], agency: ['risk', '一个 Page 只能属于一个组合。需要代理商配合从他们的组合中移除，你才能加入自己的组合——取决于对方是否配合。'], person: ['safe', '不受换代理影响……但看看推演 B。'] },
      person: { us: ['safe', 'Page 属于公司组合；只要还有其他不受影响的管理员，就能继续管理。'], agency: ['safe', '不受影响，但 Page 依然不在你手里。'], person: ['lost', 'Page 只由一个人的个人账号管理：人走了或账号被限制，公司可能失去对品牌主页的控制。'] },
    },
  },
  {
    id: 'ig', name: 'Instagram 专业账号', role: '品牌在 IG 上的身份；与 Page 连接后才能在 IG 用品牌身份投放', allowed: ['us', 'agency', 'person'],
    events: {
      agency: { us: ['safe', '移除合作伙伴即可。'], agency: ['risk', 'IG 账号同样只能属于一个组合，需要代理商先移除。新品发布前遇到这种情况会非常被动。'], person: ['safe', '不受换代理影响。'] },
      person: { us: ['safe', '不受影响。'], agency: ['safe', '不受影响，但不在你手里。'], person: ['lost', '账号登录凭据在个人手里，人员变动时极易失控。'] },
    },
  },
  {
    id: 'ad', name: '广告账户（Ad Account）', role: '花钱的地方：广告系列、历史表现数据、账单记录都在这里', allowed: ['us', 'agency', 'person'],
    events: {
      agency: { us: ['safe', '移除合作伙伴即可。历史数据、账单、广告结构全部保留，新代理接手即可继续。'], agency: ['lost', '在组合中创建的广告账户**永久属于该组合、无法转移**。对方也许愿意继续把账户共享给你使用，但控制权和历史数据始终取决于对方；想完全自主，只能新建账户从零开始。'], person: ['safe', '不受换代理影响……但看看推演 B。'] },
      person: { us: ['safe', '账户属于公司组合，不随个人离开。前提是组合里还有其他不受影响、且有相应权限的成员（例如第二位管理员）。'], agency: ['safe', '不受影响，但账户从来不属于你。'], person: ['lost', '个人广告账户依附于个人账号：人走了或个人号被限制，公司很可能无法再使用这个账户和它的历史。'] },
    },
  },
  {
    id: 'dataset', name: 'Dataset / Pixel', role: '网站转化信号：算法靠它学习“谁会留资/下单”', allowed: ['us', 'agency', 'person'],
    events: {
      agency: { us: ['safe', '转化历史留在你这里，新代理用同一个 dataset 继续积累信号。'], agency: ['lost', 'Dataset **不能删除也不能转移**到其他组合。对方可以继续共享给你，但这取决于对方；想完全自主，就要新建 dataset、重新部署代码，信号从零积累。'], person: ['safe', '不受换代理影响。'] },
      person: { us: ['safe', '不受影响。'], agency: ['safe', '不受影响，但不在你手里。'], person: ['risk', '挂在个人名下的 Pixel/广告账户，人员变动时使用权面临风险。'] },
    },
  },
  {
    id: 'domain', name: '域名验证（Domain）', role: '证明网站属于你；控制谁能编辑指向你网站的链接预览', allowed: ['us', 'agency'],
    events: {
      agency: { us: ['safe', '仍由你控制。'], agency: ['risk', '对方的组合在控制你的域名。需要对方解除，你才能在自己的组合里完成验证。'], person: ['safe', ''] },
      person: { us: ['safe', '不受影响。'], agency: ['safe', '不受影响，但控制权不在你。'], person: ['safe', ''] },
    },
  },
];

interface SimState { owners?: Record<string, Owner>; ran?: Record<string, boolean>; event?: keyof typeof EVENTS | null; done?: boolean }

export function OwnershipSim({ state, onChange }: WidgetProps<SimState>) {
  const owners: Record<string, Owner> = state.owners ?? { page: 'agency', ig: 'person', ad: 'agency', dataset: 'agency', domain: 'agency' };
  const ran = state.ran ?? {};
  const event = state.event ?? null;
  const allUs = ASSETS.every((a) => owners[a.id] === 'us');
  const update = (patch: Partial<SimState>) => {
    const next = { owners, ran, event, ...state, ...patch };
    next.done = !!(next.ran?.agency && next.ran?.person && ASSETS.every((a) => next.owners?.[a.id] === 'us'));
    onChange(next);
  };
  const setOwner = (id: string, o: Owner) => update({ owners: { ...owners, [id]: o }, event: null });
  const run = (e: keyof typeof EVENTS) => update({ event: e, ran: { ...ran, [e]: true } });

  const results = event ? ASSETS.map((a) => ({ a, r: a.events[event][owners[a.id]] })) : [];
  const safe = results.filter((x) => x.r[0] === 'safe').length;

  return (
    <div className="own-sim">
      <div className="w-head"><div><div className="w-kicker">模拟器 · 归属推演</div><div className="w-title">如果这些资产归别人所有，会发生什么？</div></div></div>
      <div className="w-sub">这里比较的是几种不同的**初始搭建方式**（资产一开始建在谁名下），而不是把已有资产转来转去。默认配置就是代理商的提议：“账户、Pixel 我们都帮你建好”。先直接推演看看后果；再改变每个资产的初始归属，直到两个推演都“可控”。</div>
      <div className="own-table">
        {ASSETS.map((a) => (
          <div key={a.id} className="own-row">
            <div className="own-asset"><b>{a.name}</b><span>{a.role}</span></div>
            <div className="chips">
              {(['us', 'agency', 'person'] as Owner[]).map((o) => (
                <button key={o} type="button" className={`chip ${owners[a.id] === o ? 'on' : ''}`} disabled={!a.allowed.includes(o)} title={!a.allowed.includes(o) ? '域名验证必须在业务组合中完成' : ''} onClick={() => setOwner(a.id, o)}>
                  {o === 'us' ? '我们的组合' : o === 'agency' ? '代理商组合' : '员工个人号'}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="row">
        {(Object.keys(EVENTS) as (keyof typeof EVENTS)[]).map((e) => (
          <button key={e} className={`btn ${event === e ? 'primary' : ''}`} onClick={() => run(e)}>▶ {EVENTS[e].short}{ran[e] ? ' ✓' : ''}</button>
        ))}
      </div>
      {event && (
        <div className={`w-result ${safe === ASSETS.length ? 'good' : safe >= 3 ? 'mid' : 'bad'}`}>
          <div className="verdict">{EVENTS[event].title} —— {safe}/{ASSETS.length} 项资产可控</div>
          <ul className="own-results">
            {results.map(({ a, r }) => (
              <li key={a.id} className={`o-${r[0]}`}>
                <span className="o-badge">{r[0] === 'safe' ? '可控' : r[0] === 'risk' ? '受制于人' : '无法收回'}</span>
                <b>{a.name}</b>（{OWNERS[owners[a.id]]}）：<span dangerouslySetInnerHTML={{ __html: r[1].replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') || '—' }} />
              </li>
            ))}
          </ul>
        </div>
      )}
      {!state.done && ran.agency && ran.person && !allUs && <p className="muted small">提示：有没有一种初始搭建方式，让两个推演都“全部可控”？</p>}
      {state.done && <div className="w-result good"><b>你找到了规则：</b>资产由品牌方自己的 Business Portfolio 拥有；代理商和员工只获得“访问权”。合作结束或人员变动时，收回访问即可，资产与历史数据不受影响。</div>}
      <div className="callout callout-assumption"><div className="callout-title">模型假设与局限</div><p>结果依据 Meta 帮助中心公开规则简化而来（组合内创建的广告账户不能转移，dataset 不能转移，每个资产只能属于一个组合）。“无法收回”指<b>所有权</b>无法转到你名下，不等于一定无法使用——对方仍可能共享给你；“受制于人”表示需要对方配合；“可控”也以组合内有其他不受影响、权限完整的成员为前提。真实情况还受限制范围、账户状态、地区政策等影响。</p></div>
    </div>
  );
}
