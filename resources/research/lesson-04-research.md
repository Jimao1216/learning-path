# Lesson 04 研究日志：广告竞价与流量分配机制

- 研究日期：2026-12-21
- 来源目录：`resources/sources/lesson-04-sources.md`（ID 格式 L04-Sxx）
- 方法说明：
  - Meta 帮助中心页面靠 JS 渲染，常规抓取会失败。我们用 curl 加爬虫 UA 拿到页面，再从内嵌 JSON 还原正文，因此 S01～S16、S20～S22 都是读过全文后整理的。
  - Meta for Business 新闻（S17、S18）、Engineering at Meta（S19）、开发者文档（S05、S23）直接读取正文；Jon Loomer 两篇（S24、S25）用 web_fetch 读取全文。
  - S26、S27 只拿到搜索摘要（🟡），仅用作“网上流行但不准确的说法”示例；S28（扣费规则）没有找到官方说明，标记为 INACCESSIBLE。

---

## 1. 调研问题清单

1. 官方当前怎么描述竞价赢家的判定？“出价 × 预估行动率 + 广告质量”这个公式现在还是官方写法吗？
2. Meta 对“赢了以后付多少钱”说了什么？是否公开二价规则？
3. 预估行动率和广告质量各自来自哪里？哪些属于低质量特征？
4. Ad relevance diagnostics 是什么？是不是竞价的输入？
5. 预算是怎么在一天/整个排期中花出去的（budget pacing / bid pacing）？日预算能超出多少？
6. 同一广告主的多个广告会不会互相竞价（auction overlap）？
7. CPM 由什么驱动？哪些是官方说法，哪些只是从业者经验？
8. 竞价之前还有哪些环节（检索、排序）？官方公开到什么程度？

---

## 2. 已核实事实（附来源）

### 2.1 竞价的赢家怎么定

| 事实 | 来源 |
|---|---|
| 每次有机会向某人展示广告就会进行一次竞价，每天数十亿次；目标受众包含此人的广告才有资格参赛 | S01 |
| 赢家是 **total value 最高** 的广告，受 **price floor（底价）** 约束；当前帮助中心原文：“The total value is a **combination of 3 major factors**”——Bid、Estimated action rates、Ad quality | S01 |
| “Together, estimated action rates and ad quality measure ad relevance”；更相关的广告可以击败出价更高的广告 | S01、S02 |
| 2020 年官方文章：“We find advertiser value by **multiplying an ad's bid by the estimated action rate** … We then **add the ad quality score**”——“出价 × 预估行动率 + 广告质量”写法的出处 | S18 |
| 2026-10-28 官方文章：最高出价或最大预算不会自动获胜；三个主要输入是 Your Bid / Ad Quality / Estimated Action Rate（文中写“three of the main inputs”，说明不止这三项） | S17 |
| 竞价之前有检索：Andromeda 从数千万候选广告中选出数千个，再由更复杂的 ranking 模型预测价值 | S19、S17 |
| 同一广告主的多条广告进入同一竞价时，只选 total value 最高的一条参赛，“your ads will not bid against one another”；跨广告账户也可能被识别为同一广告主 | S10 |

### 2.2 扣费（付多少钱）

| 事实 | 来源 |
|---|---|
| Meta 可能做各种竞价调整，“But such auction adjustments **will not cause us to charge you more than your bid**” | S01 |
| 底价“may affect whether an ad is shown and the price paid” | S01 |
| Bid cap 控制的是最高出价，不是实际成本；“never bids above your set amount” | S15、S12 |
| 拍卖购买方式下，线索（LEAD_GENERATION）和网站转化（OFFSITE_CONVERSIONS）优化目标只能按展示（IMPRESSIONS）计费 | S23 |
| **未找到**官方的具体扣费公式（如二价/VCG）。课程只陈述“不会超过出价” | S28（INACCESSIBLE） |

### 2.3 预估行动率与广告质量

| 事实 | 来源 |
|---|---|
| Estimated action rates：此人与此广告互动或转化的概率估计；clickbait 与 engagement bait 不会提升广告表现 | S01 |
| 预估行动率由 ML 模型根据此人站内外行为、广告内容、时段、人与广告的互动等预测；广告展示越多预测越准 | S18、S02 |
| Ad quality 来源：观看或隐藏广告者的反馈 + 低质特征评估（隐瞒信息、耸动语言、诱导互动） | S01、S06、S07 |
| 质量信号还包括：隐藏该广告主所有广告、因重复而隐藏、举报、**落地页跳出率与停留时长**；低质落地页特征：内容空洞、广告过多、弹窗插屏、内容拆页、误导性体验 | S07 |
| 2026 官方文章：质量覆盖点击后体验，并参考每年超 2 亿份关于购买满意度、配送延误、意外收费、是否被误导的调查 | S17 |
| 质量排名较低的广告往往成本更高；反复违规或未完成广告主验证，可能让整个 Page/域名/广告账户的广告被视为较低质量 | S06、S07 |
| “we subsidize relevant ads in the ad auction, so more relevant ads often cost less and see more results” | S13 |

### 2.4 Ad relevance diagnostics

| 事实 | 来源 |
|---|---|
| 三项：Quality ranking / Engagement rate ranking / Conversion rate ranking，均与“竞争同一受众的广告”比较 | S08 |
| 少于 500 次展示不提供；**不是竞价的输入**；是 Performance 预设的默认列 | S08 |
| 只用于诊断表现不佳的广告，不要为排名本身优化；质量低+转化低而互动正常 → 可能 click-baity | S09 |

### 2.5 Pacing 与预算花费

| 事实 | 来源 |
|---|---|
| Pacing = 逐次竞价调高/调低出价，或决定进入/跳过哪些竞价；budget pacing 与 bid pacing 实际是一个过程，依据剩余预算与剩余时间 | S04、S03 |
| 例：一周总预算遇到开头竞争加剧，pacing 会保留预算给后段更便宜的机会 | S03 |
| Standard pacing 进入所有相关竞价并在一天内调整出价；加速投放（API `no_pacing`）以最高出价进入所有竞价，可能提前花光 | S05 |
| 使用 CBO 时 budget pacing 在 Campaign 层，否则在 Ad set 层；频繁改预算会打乱 pacing | S05 |
| 日预算是一周平均，部分账户正在逐步推出“某天最多超出 75%、每周不超过 7 倍日预算” | S11、S12 |
| 成本随时间上升：系统先吃低成本机会，用完后转向更贵的机会 | S12 |

### 2.6 CPM 驱动因素

| 因素 | 标签 | 来源 |
|---|---|---|
| 竞争加剧（更多预算争同一批人） | 官方提及“increased auction competition”；需求增长 | S03、S13、S17 |
| 受众窄 / 版位少 → 可选的便宜机会少 | 官方（以成本/结果表述）；从业者明确指向 CPM | S13、S20、S05；S24 |
| 相关性/质量低 → 成本高 | 官方 | S06、S13 |
| 优化事件：为了更低转化成本，系统可能去买更贵的展示，所以 CPM 不是好的表现指标 | 官方 | S12 |
| 季节性（黑五到年末 CPM 大幅上升） | **行业经验**（官方只建议“为旺季预留预算”，未给数据） | S24、S25；S17 |
| 地理（部分国家更贵） | 行业经验 | S24 |
| 新广告组初期 CPM 偏高 | 行业经验（单一作者观察） | S24 |

---

## 3. 有争议或不确定的点

- **公式写法**：“出价 × 预估行动率 + 广告质量”出自 2020 年官方文章（S18）；当前帮助中心只说“combination of 3 major factors”（S01）。第三方还有“三者相乘”的错误写法（S27）。课程用 S18 的写法作为**教学模型**，并明确告诉学员：当前官方没有公开权重与具体运算。
- **扣费规则**：网上常说“Meta 是二价拍卖、付第二名的价格 + $0.01”（S26 一类旧文章）。Meta 当前官方只说“不会超过你的出价”，且有底价。课程不教二价。
- **“质量分”的单位**：出价是金额，行动率是概率，质量的单位与量纲未公开；模拟器中的单位为抽象单位。
- **CPM 的季节性幅度**：Jon Loomer 说节日期间 CPM 曾“翻倍到四倍”，为个人经验，各行业不同。

## 4. Meta 近期的变化（教学时要提醒学员「旧教程已经过时」）

- **Relevance score 已被 ad relevance diagnostics 取代**（S08）。
- 2026-10 官方文章强调检索（Andromeda）、GEM、序列学习、Lattice、GenRecs 等模型持续升级（S17）；质量信号扩展到购买体验调查。
- 出价策略名称：Cost cap → **Cost per result goal**，Minimum ROAS → **ROAS goal**，lowest cost → **Highest volume**（S15、S16）。
- 日预算“最多超 75%”的说法目前以“逐步推出”的措辞出现（S11）。
- “Campaign budget optimization”现称 Advantage+ campaign budget（S11）。

## 5. 未能核实的内容

- Meta 的具体扣费规则（S28）。
- total value 各项的权重、质量分的量纲、底价的数值和设定方式——Meta 未公开。
- 不同国家/行业/季节的官方 CPM 基准——未找到官方数据（只引用从业者经验）。
- “新广告组前几天 CPM 偏高”——只有单一从业者观察（S24）。

## 6. 教学启示

### 6.1 学员常见误解（可以做成判断题）

1. “出价最高的就赢”——错，total value 才决定（S01、S17）。
2. “Meta 按第二名的价格收费”——官方未公开；只确认不超过出价（S01、S28）。
3. “Relevance diagnostics 低 → 竞价里直接被扣分”——诊断不是竞价输入（S08）；真正起作用的是背后的预估行动率与质量。
4. “标题党/诱导评论能拉高互动 → 更便宜”——官方明确 clickbait/engagement bait 不提升表现，且拉低质量（S01、S07）。
5. “开多个广告组/账户，多抢点流量”——同一广告主不会自己跟自己竞价，但重叠会挤掉参赛机会、分散学习（S10、S22）。
6. “日预算 = 每天精确花这么多”——日预算是周平均，可能某天超出（S11）。
7. “CPM 高 = 广告差”——优化转化时，系统可能故意买更贵的展示（S12）；CPM 也受竞争与季节影响。

### 6.2 ToB 案例：Nova Arm（窄而贵的 B2B 受众）

- 目标人群（制造业工程/采购决策者）规模小，又被工业自动化、SaaS、咨询等高客单价广告主争抢 → CPM 高是常态（合理推断 + S24 行业经验）。
- 对策方向：不要再进一步收窄受众/版位（S13、S20）；提升预估行动率与质量（专业清晰的素材、加载快且不误导的落地页，S07）；用线索质量（CRM 回传）而不是 CPM 判断好坏（S12）。

### 6.3 ToC 案例：Nova Pal（黑五档期发布）

- 黑五/年末竞争加剧，CPM 上升（S24、S25 行业经验；S17 官方建议为旺季预留预算）。
- 权衡：提前在淡季预热（邮箱订阅、社群），旺季用更强的优惠/礼品定位提高转化率抵消 CPM；或避开最拥挤的几天（合理推断）。

### 6.4 故障排查速查（可以做成交互式诊断树）

| 症状 | 首先检查 | 依据 |
|---|---|---|
| CPM 突然上涨，CTR/CVR 不变 | 是否旺季/竞争加剧；是否刚收窄受众或移除版位；是否刚上线（学习阶段） | S13、S20、S24 |
| CPM 高、CTR 低、质量排名 Below average | 素材是否有耸动/隐瞒信息/诱导互动；落地页体验 | S07、S09 |
| 广告组花不完预算 | 受众太窄、出价/成本目标太低、auction overlap | S05、S10、S21 |
| 某天花费超过日预算 | 正常（周平均，最多超 75%，部分账户） | S11 |
| 细分后发现“贵的版位拿到了更多预算” | Breakdown effect，看汇总层 | S14 |

### 6.5 审查后补充的教学边界（2026-12-21）

- 区分三者：**成本目标/出价控制**（竞价输入，不保证达成，S15、S16）、**单次竞价的实际出价**（系统按 pacing 动态调整，S04、S17）、**报表结果成本**（事后平均值，可能超过目标或 bid cap，S12）。“不超过出价”针对单次竞价，不是 CPA 上限；提高成本目标只能说“可能放宽竞价约束”，不预测花费或成本变化。
- 成本拆解统一写作 `CPA ≈ CPM ÷ (1000 × CTR × 点击后转化率)`，假设链接点击口径、归因设置一致、忽略浏览后转化。
- 邮箱订阅、Discord 活跃是品牌预热，不会自动成为 Meta 的预测信号；只有经 Pixel / Conversions API 合规采集回传的事件、经同意合规上传的名单才可能被使用，且不保证改善预测（合理推断，L05/Chapter 04 再核实）。
- Ad Library 只显示当前在投广告与开始日期，不能还原历史投放量或预算；竞争观察需自建时间序列。
- “日预算最多超出 75%”需先确认账户适用该逐步推出的政策、且当周预算未修改（S11）。
- AuctionSim 只比较排名（能否以更低出价胜出），不推断实际扣费或花费。
