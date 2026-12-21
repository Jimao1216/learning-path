import type { Question } from '../schema';

/**
 * Chapter 01 综合考核 · 广告基础与底层机制
 * Mixes L01–L05, uses NEW scenarios (not Nova Robotics) to test transfer.
 * reviewStepId format: "<lessonId>:<stepId>".
 */
const questions: Question[] = [
  {
    id: 'c1q01',
    type: 'single',
    dimension: '机制',
    prompt: `**新情境：Brewly**——一家卖咖啡订阅的 DTC 品牌。一位用户刷 Instagram 时看到了 Brewly 的广告。下面哪个描述**最符合**本章学到的投放机制？`,
    options: [
      { id: 'a', text: 'Brewly 出价最高，所以它的广告被展示', feedback: '竞价比较的是总价值，而不只是出价 [[L04-S01]]。出价最高的广告不一定胜出。' },
      { id: 'b', text: '这位用户在 Brewly 的投放范围内；系统从大量候选广告中挑出与他相关的一批，预测他完成 Brewly 优化事件的可能性，再结合出价和广告质量在竞价中选出总价值最高的广告', correct: true, feedback: '这把本章串起来了：投放范围 → 候选检索与预测 → 以出价、预估行动率和广告质量为主要因素的竞价 [[L05-S15]] [[L04-S01]]。' },
      { id: 'c', text: '这位用户曾经搜索过“咖啡”，所以系统一定会给他展示咖啡广告', feedback: '系统使用多种信号做预测，但不会因为某一个行为就“一定”展示某类广告；也无法从一次展示反推出具体原因。' },
      { id: 'd', text: 'Meta 随机挑选用户，再根据点击情况调整', feedback: '投放不是随机的：系统会预测哪些人更可能完成你选择的优化事件 [[L05-S04]]。' },
    ],
    explanation: '回答“为什么 Meta 把广告推给某个人”，可以按五个环节组织：**资格**（投放范围）→ **候选**（检索）→ **预测**（预估行动率）→ **竞价**（总价值）→ **学习**（结果回流，改进下一次预测）。注意：仅凭一次展示，不能断定具体是哪个原因。',
    reviewStepId: 'l05:wrap',
  },
  {
    id: 'c1q02',
    type: 'single',
    dimension: '应用',
    prompt: 'Brewly 请了一家代理商。代理商建议“为了省时间，广告账户和 Pixel 都在我们的 Business Portfolio 里建好，你们只管付钱”。最稳妥的回应是？',
    options: [
      { id: 'a', text: '同意，只要合同写明合作结束后归还', feedback: '合同约束不了平台规则：在组合中创建的广告账户不能转移 [[L01-S05]]，dataset 也不能转移 [[L01-S22]]。' },
      { id: 'b', text: '由 Brewly 自己的 Business Portfolio 创建广告账户和 dataset，再通过 Partner 把必要的任务权限共享给代理商', correct: true, feedback: '资产自持、访问按需授予 [[L01-S11]]。合作结束时移除 Partner 即可。' },
      { id: 'c', text: '让代理商把我们的登录账号拿去用', feedback: '共享登录凭据既不安全，也无法区分是谁做了什么。' },
    ],
    explanation: 'Lesson 01 的心智模型：**资产自己拥有，访问按需授予。** 广告账户与 dataset 的“出生地”决定了它永远属于谁。',
    reviewStepId: 'l01:ownership',
  },
  {
    id: 'c1q03',
    type: 'multiple',
    dimension: '概念',
    prompt: '下面哪些设置是在 **Ad Set** 层决定的？（多选）',
    options: [
      { id: 'a', text: '转化位置（conversion location，如 Website / Instant forms）', correct: true, feedback: '转化位置在 ad set 层设置 [[L02-S01]] [[L02-S07]]。' },
      { id: 'b', text: '效果目标（performance goal）', correct: true, feedback: '效果目标在 ad set 层设置 [[L02-S08]]。' },
      { id: 'c', text: '广告目标（objective，如 Sales、Leads）', feedback: '目标在 campaign 层选择 [[L02-S05]]。' },
      { id: 'd', text: '受众与版位', correct: true, feedback: '受众与版位在 ad set 层 [[L02-S01]]。' },
      { id: 'e', text: '广告文案与 CTA 按钮', feedback: '素材、文案和 CTA 属于 ad 层 [[L02-S04]]。' },
    ],
    explanation: '口诀：**Campaign 决定“要什么”**（目标，以及使用 Advantage+ campaign budget 时的预算）；**Ad Set 决定“向谁、在哪、为了什么结果、花多少”**；**Ad 决定“说什么、长什么样、点了去哪”**。',
    reviewStepId: 'l02:levels',
  },
  {
    id: 'c1q04',
    type: 'single',
    dimension: '机制',
    prompt: `Brewly 每周预算 $1,400，优化“首单购买（Purchase）”，单次购买成本约 $35。代理商想把它拆成 8 个 ad set（每个兴趣一组）。假设预算平均分配、CPA 相同且不变，以下判断哪一个最准确？`,
    options: [
      { id: 'a', text: '每个 ad set 每周约 5 个购买，远低于约 50 个/周的参考线，更可能长期处于学习阶段、结果不稳定；可以考虑合并 ad set，再用 breakdown 看年龄、地区、版位等表现（兴趣层面的拆分数据会因此丢失，这是取舍）', correct: true, feedback: '$1,400 ÷ $35 = 40 个/周，再分成 8 份 ≈ 5 个。约 50 个/周是 Meta 给出的退出学习阶段参考 [[L05-S01]]；官方也建议合并碎片化的 ad set [[L02-S27]]。' },
      { id: 'b', text: '拆得越细，系统越能精准找到每个兴趣人群，效果会更好', feedback: '每个 ad set 独立学习 [[L02-S24]]：拆分会把有限的信号分散到更多组里。' },
      { id: 'c', text: '只要账户总量 40 个/周接近 50，拆成几组都没关系', feedback: '学习阶段按 ad set 计算 [[L02-S24]]，不是按账户总量。' },
    ],
    explanation: '先算总量（预算 ÷ CPA），再除以 ad set 数——这是诊断结构问题最快的算术。约 50 是参考线，不是开关；但每组只有约 5 个，信号显然过于分散。',
    reviewStepId: 'l02:signal',
  },
  {
    id: 'c1q05',
    type: 'single',
    dimension: '策略',
    prompt: `**新情境：Helix**——一家卖工业检测软件的 B2B 公司，客单价高，销售周期 3 个月。老板看到“Traffic 目标的 CPC 只要 $0.8”，要求全部预算都投 Traffic。你最合适的建议是？`,
    options: [
      { id: 'a', text: '同意。CPC 越低，最终的客户也会越多', feedback: '系统会去找“最可能完成所选结果的人”——这里是点击 [[L03-S03]]，他们不一定是会留资、会成交的人。' },
      { id: 'b', text: '选择更接近业务结果的目标与优化事件（如 Leads 目标下优化线索），并用 CRM 中的合格线索成本来评估，而不是只看 CPC', correct: true, feedback: '“你优化什么，就得到什么”：效果目标决定系统在竞价中为哪种结果出价 [[L03-S03]]。最终要以业务结果（合格线索、商机）衡量。' },
      { id: 'c', text: '改投 Awareness，覆盖更多人', feedback: 'Awareness 优化触达/记忆度，离“获取销售线索”更远。' },
    ],
    explanation: '目标 ≠ 优化事件 ≠ 业务目标。便宜的点击可能对应昂贵的客户。',
    reviewStepId: 'l03:signal',
  },
  {
    id: 'c1q06',
    type: 'single',
    dimension: '数据分析',
    prompt: 'Helix 测试了两种优化方式，各花 $5,000（同一时期、同一受众，其他条件已核验一致）。根据下表，哪个结论最合理？',
    context: `| 方案 | 平台“结果” | 单次结果成本 | CRM 合格线索（SQL） |
|---|---|---|---|
| A：优化落地页浏览 | 2,500 次浏览 | $2.0 | 5 |
| B：优化网站线索（Lead） | 50 条线索 | $100 | 10 |`,
    options: [
      { id: 'a', text: 'A 更好，因为单次结果成本只有 $2', feedback: '两种“结果”根本不是同一件事，不能直接比较单次结果成本。' },
      { id: 'b', text: 'B 的每个 SQL 成本约 $500，A 约 $1,000；在这组数据下 B 更接近业务目标（样本仍较小，需要继续积累数据确认）', correct: true, feedback: '$5,000 ÷ 10 = $500；$5,000 ÷ 5 = $1,000。用同一把尺子（业务结果）比较。' },
      { id: 'c', text: '两者无法比较，因为平台结果类型不同', feedback: '平台结果不同，但都可以换算成同一个业务指标——每个 SQL 的成本。' },
    ],
    explanation: '比较不同优化方式时，统一换算成**同一个业务结果的成本**。5 和 10 个 SQL 的样本很小，结论需要更多数据确认（Lesson 24 会讲实验与样本量）。',
    reviewStepId: 'l03:lab',
  },
  {
    id: 'c1q07',
    type: 'single',
    dimension: '机制',
    prompt: '在一次竞价中，Brewly 的出价低于竞品，但 Brewly 的广告胜出了。最可能的解释是？',
    options: [
      { id: 'a', text: '系统出错了', feedback: '这是竞价设计的正常结果。' },
      { id: 'b', text: 'Brewly 的广告对这位用户的预估行动率更高和/或广告质量更好，总价值更高', correct: true, feedback: '总价值由出价、预估行动率与广告质量这三个主要因素组合决定 [[L04-S01]]。' },
      { id: 'c', text: 'Brewly 的预算更多', feedback: '预算影响能参与多少竞价与投放节奏，但单次竞价比较的是总价值 [[L04-S04]]。' },
      { id: 'd', text: 'Meta 会优先给新广告主流量', feedback: '没有这样的公开规则。' },
    ],
    explanation: '这也解释了为什么相关、优质的素材通常有助于降低成本：它提高了预估行动率和质量这两部分。',
    reviewStepId: 'l04:auction-basics',
  },
  {
    id: 'c1q08',
    type: 'multiple',
    dimension: '诊断',
    prompt: 'Brewly 的 ad set 已经在学习阶段 5 天。下面哪些操作属于 Meta 列出的、**会**让 ad set 重新进入学习阶段的重大编辑？（多选）',
    options: [
      { id: 'a', text: '更改优化事件（例如从 Add to cart 改成 Purchase）', correct: true, feedback: '改优化事件属于重大编辑 [[L05-S03]]。' },
      { id: 'b', text: '修改定向', correct: true, feedback: '定向变化属于重大编辑 [[L05-S03]]。' },
      { id: 'c', text: '在这个 ad set 中新增一条广告', correct: true, feedback: '新增广告属于重大编辑 [[L05-S03]]。' },
      { id: 'd', text: '在同一 campaign 中新增另一个 ad set', feedback: '新增 ad set 不会让现有 ad set 重新学习 [[L05-S03]]（新 ad set 自己从学习阶段开始）。' },
    ],
    explanation: '预算、出价/成本目标数值的修改是否算重大编辑取决于幅度 [[L05-S03]]。实践原则：**把改动集中、少量、有计划地做**，并记录在案。',
    reviewStepId: 'l05:learning-phase',
  },
  {
    id: 'c1q09',
    type: 'single',
    dimension: '诊断',
    prompt: `Helix 的线索 ad set 显示 **Learning limited**，每周约 12 条网站线索；但 CRM 显示这些线索的 SQL 成本在可接受范围内，且已稳定 4 周。最合理的做法是？`,
    options: [
      { id: 'a', text: '立即改成优化落地页浏览，让事件量超过 50', feedback: '为了“退出学习阶段”而牺牲业务质量，是本章反复提醒的陷阱。Learning limited 不是惩罚 [[L05-S02]]。' },
      { id: 'b', text: '保持现状、继续观察业务指标；同时评估能否在不损害质量的前提下合并其他 ad set 或增加相关信号', correct: true, feedback: '参考线是诊断标尺，最终看业务结果。合并结构、增加相关信号是可选的改进方向 [[L05-S02]] [[L05-S08]]。' },
      { id: 'c', text: '每天修改一次预算，帮系统“跳出”学习阶段', feedback: '频繁修改可能反复触发学习 [[L05-S03]]，只会更不稳定。' },
    ],
    explanation: 'Learning limited 是一种状态提示，不是失败判决。判断标准是：业务结果的成本与质量能否接受。',
    reviewStepId: 'l05:learning-limited',
  },
  {
    id: 'c1q10',
    type: 'single',
    dimension: '数据分析',
    prompt: 'Brewly 的 CPA 从 $30 涨到了约 $45。假设归因设置不变、只看点击后转化，使用 **CPA ≈ CPM ÷ (1000 × CTR × 点击后转化率)**。下表中，**主要驱动**是哪个指标的变化？',
    context: `| 指标 | 上月 | 本月 |
|---|---|---|
| CPM | $15 | $15.5 |
| 链接 CTR | 1.0% | 1.0% |
| 点击后转化率 | 5.0% | 3.4% |`,
    options: [
      { id: 'a', text: 'CPM 上涨', feedback: 'CPM 只涨了约 3%，解释不了约 50% 的 CPA 上升。' },
      { id: 'b', text: '链接 CTR 下降', feedback: 'CTR 没有变化。' },
      { id: 'c', text: '点击后转化率下降（从 5.0% 到 3.4%）', correct: true, feedback: '上月：15 ÷ (1000 × 1% × 5%) = $30；本月：15.5 ÷ (1000 × 1% × 3.4%) ≈ $45.6。主要是转化率下降——问题可能在落地页、价格、追踪或流量质量，Chapter 05 会系统练习这种拆解。' },
    ],
    explanation: '把 CPA 拆成 CPM、CTR、转化率三段，就能把“成本上涨”定位到竞价环境、素材吸引力或落地页/转化环节。',
    reviewStepId: 'l04:cpm-drivers',
  },
  {
    id: 'c1q11',
    type: 'single',
    dimension: '应用',
    prompt: 'Brewly 的工程师要把 CRM 里的“订阅续费”事件通过 Conversions API 回传给 Meta。应该用哪种身份授权？',
    options: [
      { id: 'a', text: '市场负责人的个人账号 token', feedback: '个人 token 依附于个人，人员变动时集成会中断。' },
      { id: 'b', text: 'System user，只分配所需 dataset 的权限', correct: true, feedback: 'System user 专为程序集成设计 [[L01-S13]]。' },
      { id: 'c', text: '让代理商用他们的身份来回传', feedback: '回传是公司系统与 Meta 之间的集成，不需要也不应该经过代理商的身份。' },
    ],
    explanation: '“人”用 People，“公司”用 Partners，“程序”用 System users。',
    reviewStepId: 'l01:permissions',
  },
  {
    id: 'c1q12',
    type: 'order',
    dimension: '机制',
    prompt: '按发生顺序排列：一条广告从“有机会展示”到“系统变得更聪明”的简化过程。',
    items: [
      { id: 'o1', text: '确认这位用户在广告的投放范围（受众、地区、版位等）内' },
      { id: 'o2', text: '从大量广告中检索出与这位用户可能相关的一批候选' },
      { id: 'o3', text: '预测这位用户对各候选广告的行动可能性与质量' },
      { id: 'o4', text: '竞价：选出总价值最高的广告并展示' },
      { id: 'o5', text: '用户的行动（或未行动）作为信号回流，用于后续预测' },
    ],
    explanation: '这正是本章学习成果的骨架：资格 → 检索 → 预测 → 竞价 → 学习 [[L05-S15]] [[L04-S01]]。真实系统的细节远比这复杂，Meta 只公开了其中一部分。',
    reviewStepId: 'l05:delivery-pipeline',
  },
  {
    id: 'c1q13',
    type: 'single',
    dimension: '迁移',
    prompt: `**新情境：一家牙科诊所**想获取预约，每月预算 $2,000，预计每个“提交预约”成本约 $80，只有官网预约表单（已安装 Lead 事件）。下列哪个方案最符合本章原则？`,
    options: [
      { id: 'a', text: 'Leads 目标、1 个 campaign、1 个 ad set（宽受众 + 本地地理范围），优化网站预约（Lead）事件；用诊所实际到诊数评估效果', correct: true, feedback: '每月约 25 个事件本来就少，更不该再拆。结构简洁、优化最接近业务且可追踪的事件、用真实到诊衡量——综合了 L02、L03、L05。' },
      { id: 'b', text: 'Traffic 目标，按 10 个兴趣各建一个 ad set，比较哪个兴趣最好', feedback: '浅目标加碎片化：点击很多，但系统不学“谁会预约”，每组信号也极少。' },
      { id: 'c', text: 'Sales 目标优化 Purchase 事件', feedback: '诊所没有在线购买事件；应选与业务结果匹配、且能被追踪的事件。' },
    ],
    explanation: '迁移的关键是同一套判断框架：**要什么结果 → 能追踪什么事件 → 每周大约有多少信号 → 结构是否让信号集中 → 用什么业务结果评估**。',
    reviewStepId: 'l03:tob-case',
  },
  {
    id: 'c1q14',
    type: 'single',
    dimension: '诊断',
    prompt: 'Brewly 的新设计师说：“我在 Ads Manager 里看不到公司的广告账户。”公司已把她加入 Business Portfolio（Basic 权限）。最先检查的是？',
    options: [
      { id: 'a', text: '她是否被分配了这个广告账户的任务权限（如 Manage campaigns 或 View performance），以及她是否在正确的组合下查看', correct: true, feedback: 'Basic 成员只能操作被分配的资产 [[L01-S03]]；任务权限见 [[L01-S04]]。' },
      { id: 'b', text: '直接给她组合 Full access', feedback: '用扩大权限来试错，是权限失控的开始。' },
      { id: 'c', text: '新建一个广告账户给她', feedback: '广告账户名额有限且不能删除 [[L01-S06]]，问题出在授权。' },
    ],
    explanation: '“加入组合”≠“能访问资产”。排查顺序：在哪个组合看 → 资产归谁 → 权限是否分配到人。',
    reviewStepId: 'l01:troubleshoot',
  },
  {
    id: 'c1q15',
    type: 'single',
    dimension: '策略',
    prompt: 'Brewly 计划在黑色星期五期间推广。代理商担心“旺季 CPM 会上涨，不如停投”。比较好的思考方式是？',
    options: [
      { id: 'a', text: '旺季竞争激烈，一律停投', feedback: '只看 CPM 会忽略转化率可能同时变化；是否投放要看最终 CPA 是否在可接受范围。' },
      { id: 'b', text: '旺季 CPM 上涨是常见的行业经验，但转化率也可能变化；用 CPA ≈ CPM ÷ (1000 × CTR × 转化率) 估算，对照业务可接受的 CPA 再决定，同时提前准备素材', correct: true, feedback: 'CPM 只是成本的一部分。旺季 CPM 上涨主要来自从业者经验 [[L04-S25]]，需要用自己的数据验证。' },
      { id: 'c', text: '把成本目标调到很高，确保赢下所有竞价', feedback: '总价值不只看出价 [[L04-S01]]；放宽成本控制也不保证结果成本更好，反而可能显著抬高成本。' },
    ],
    explanation: '策略判断要回到单位经济：一个结果值多少钱（Lesson 29 会深入），而不是只看单个指标的涨跌。',
    reviewStepId: 'l04:cases',
  },
  {
    id: 'c1q16',
    type: 'open',
    dimension: '迁移',
    prompt: `**综合方案题。** 选一个你熟悉的真实业务（可以是你的 ToB 机器人或 ToC 新品，也可以是其他），写一份 Meta 投放“底层设计”说明：

1. 资产与权限：谁拥有什么，代理商/同事/系统如何授权；
2. 目标与优化事件：选什么，为什么，有什么取舍；
3. 结构：几个 campaign / ad set，为什么；用简单算术估算每个 ad set 每周的信号量；
4. 你会如何判断“这套投放是否在为业务工作”（看哪些指标，哪些状态不必过度担心）。`,
    rubric: [
      '资产由公司自己的 Business Portfolio 拥有，代理商/系统使用 Partner / System user 等最小权限',
      '目标与优化事件尽量接近业务结果，并说明了与信号量之间的取舍',
      '结构简洁，给出了“预算 ÷ CPA ÷ ad set 数”的信号量估算',
      '没有把“约 50 个/周”当作硬开关；能说明在什么情况下可以接受 Learning limited',
      '用业务结果（如合格线索、成交、预购的成本）而不是平台浅层指标评估效果',
      '指出了至少一个具体风险或不确定性，并说明如何验证',
    ],
    reference: `**参考思路（以 ToB 线索为例）：**

- 资产：公司组合拥有 Page、IG、广告账户、dataset、域名；代理商为 Partner（Manage campaigns + Page Ads，负责表单线索时加 Leads + Use events dataset）；CRM 回传用 System user。
- 目标与事件：Leads 目标；起步优化网站 Lead（量相对充足）；CRM 回传合格线索，条件成熟后测试 Maximize number of qualified leads。
- 结构：1 个 campaign、1–2 个 ad set（只按真正不同的业务需求拆，例如不同国家有独立预算要求）。估算：$4,000/周 ÷ $100 ≈ 40 条/周；1 个 ad set 时约 40 条，拆成 4 组只剩约 10 条。
- 评估：每个 SQL / 商机的成本与数量；学习状态只作参考。主要风险：线索质量随量增长而下降——用 CRM 周报监控 SQL 率。

没有唯一正确答案，关键是**每个决定都能说出“为什么”**。`,
    explanation: '这道题没有自动评分。对照评估标准自评，未达成的项回到对应课程复习。',
    reviewStepId: 'l05:wrap',
  },
];

export default {
  version: 1,
  passScore: 80,
  intro:
    '本章综合考核混合了 Lesson 01–05 的内容，并换用全新的公司情境（咖啡订阅品牌 Brewly、B2B 软件 Helix、本地诊所），检验你能否把机制迁移到新问题上。建议学完 5 节课后再做。选择题与排序题自动评分，80% 为通过线；最后一道开放题对照评估标准自评。',
  questions,
};
