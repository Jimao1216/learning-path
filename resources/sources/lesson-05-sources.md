# Lesson 05 来源目录：算法、学习阶段与转化信号

- 访问日期：所有来源均为 **2026-12-21**
- 访问方式说明：Meta Business Help Center 页面是 JS 渲染的，普通抓取工具（web_fetch）无法转换正文。我们改用 `curl` 加 `facebookexternalhit/1.1` UA 获取原始 HTML，再从页面内嵌的 `__html` JSON 片段里还原英文正文，所以下面标为「已访问」的官方页面都读过完整正文。Engineering at Meta、ai.meta.com、Meta for Business News、Meta for Developers 用普通浏览器 UA 直接抓取正文。
- 可靠性标签：**官方机制**（Meta 官方帮助中心、开发者文档、Newsroom、Engineering 博客）/ **行业经验**（从业者、媒体）/ **合理推断**（只拿到搜索摘要，或由多个来源推断）
- 访问状态：✅ 已访问全文；🟡 仅搜索摘要（未打开全文）；❌ INACCESSIBLE

## 一、来源目录表

| ID | 标题 | 发布方 | URL | 状态 | 可靠性 |
|---|---|---|---|---|---|
| L05-S01 | About the learning phase for ad sets in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/112167992830700 | ✅ | 官方机制 |
| L05-S02 | About learning limited | Meta Business Help Center | https://www.facebook.com/business/help/269269737396981 | ✅ | 官方机制 |
| L05-S03 | About significant edits and the learning phase for Meta ads | Meta Business Help Center | https://www.facebook.com/business/help/316478108955072 | ✅ | 官方机制 |
| L05-S04 | About ad delivery | Meta Business Help Center | https://www.facebook.com/business/help/1000688343301256 | ✅ | 官方机制 |
| L05-S05 | About ad auctions | Meta Business Help Center | https://www.facebook.com/business/help/430291176997542 | ✅ | 官方机制 |
| L05-S06 | Optimization events（指标定义） | Meta Business Help Center | https://www.facebook.com/business/help/139628083350822 | ✅ | 官方机制 |
| L05-S07 | About performance goals | Meta Business Help Center | https://www.facebook.com/business/help/355670007911605 | ✅ | 官方机制 |
| L05-S08 | Combine ad sets and campaigns to reduce audience fragmentation | Meta Business Help Center | https://www.facebook.com/business/help/2419480091640105 | ✅ | 官方机制 |
| L05-S09 | About managing ad volume | Meta Business Help Center | https://www.facebook.com/business/help/2720085414702598 | ✅ | 官方机制 |
| L05-S10 | Troubleshoot conversion optimization（预测零转化时怎么办） | Meta Business Help Center | https://www.facebook.com/business/help/197634954160445 | ✅ | 官方机制 |
| L05-S11 | Understand fluctuations in ad performance | Meta Business Help Center | https://www.facebook.com/business/help/1364841787225722 | ✅ | 官方机制 |
| L05-S12 | How to view activity history for your ads in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/289211751238030 | ✅ | 官方机制 |
| L05-S13 | About event match quality | Meta Business Help Center | https://www.facebook.com/business/help/765081237991954 | ✅ | 官方机制 |
| L05-S14 | Conversions API for CRM integration（Conversion Leads） | Meta for Developers | https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration.md/ | ✅ | 官方机制 |
| L05-S15 | Meta Andromeda: Supercharging Advantage+ automation with the next-gen personalized ads retrieval engine（2024-12-02） | Engineering at Meta | https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/ | ✅ | 官方机制（工程博客，数字为 Meta 自报） |
| L05-S16 | Meta's Generative Ads Model (GEM): The Central Brain Accelerating Ads Recommendation AI Innovation（2025-11-10） | Engineering at Meta | https://engineering.fb.com/2025/11/10/ml-applications/metas-generative-ads-model-gem-the-central-brain-accelerating-ads-recommendation-ai-innovation/ | ✅ | 官方机制（工程博客，数字为 Meta 自报） |
| L05-S17 | Meta's Generative Ads Model (GEM): Scaling the Central Model and Compute Engine for Frontier Ads AI（2026-10-13） | Engineering at Meta | https://engineering.fb.com/2026/10/13/ml-applications/generative-ads-model-gem-scaling-frontier-ads-ai/ | ✅ | 官方机制（工程博客，数字为 Meta 自报） |
| L05-S18 | New AI advancements drive Meta's ads system performance and efficiency（Meta Lattice，2023-05-11） | Meta AI Blog | https://ai.meta.com/blog/ai-ads-performance-efficiency-meta-lattice/ | ✅ | 官方机制（数字为 Meta 自报） |
| L05-S19 | AI Innovations in Meta's Ads Ranking Driving Advertiser Performance（2025-03-27） | Meta for Business News | https://www.facebook.com/business/news/ai-innovation-in-metas-ads-ranking-driving-advertiser-performance | ✅ | 官方机制（面向广告主的通俗解读） |
| L05-S20 | Troubleshoot ad delivery in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/236201204528536 | ✅ | 官方机制 |
| L05-S21 | The Learning Phase Is Just a Label（2025-10-15） | The Pubcast with Jon Loomer | https://pubcast.jonloomer.com/the-learning-phase-is-just-a-label/ | ✅ | 行业经验 |
| L05-S22 | Facebook Ads Edits that Trigger the Learning Phase | Jon Loomer Digital | https://www.jonloomer.com/facebook-ads-edits-learning-phase/ | 🟡（Cloudflare 拦截，只看到搜索摘要） | 行业经验 |
| L05-S23 | Meta Just Lowered the Advantage+ Learning Threshold to 25 Conversions（2026-08-12） | AdBeacon | https://www.adbeacon.com/meta-just-lowered-the-advantage-learning-threshold/ | ✅ | 合理推断（第三方说法，未获 Meta 官方原文证实） |
| L05-S25 | Customer information parameters（Conversions API） | Meta for Developers | https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters | ✅ | 官方机制 |
| L05-S24 | Meta 官方关于「学习阶段门槛降到 10 个事件」的说明 | Meta | 未找到 URL | ❌ INACCESSIBLE（帮助中心原文仍写约 50 个；未找到任何官方来源） | — |

---

## 二、逐条摘要

### L05-S01 About the learning phase（学习阶段的定义与退出条件）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 学习阶段是投放系统「还需要了解这个 ad set 会怎样投放和表现」的时期；新建广告/ad set 或做了**重大编辑（significant edit）**后，系统都会探索最佳投放方式；Delivery 列显示 **Learning**。
  - 投放系统**永远不会停止学习**；ad set 在能稳定投放时退出学习阶段，**通常是在最后一次重大编辑后的一周内获得约 50 个结果**。可以添加 **Last significant edit** 与 **Results** 列来核对。
  - Shops 广告例外：至少 17 次网站购买 + 5 次 Meta 内购买。
  - 学习期表现更不稳定、CPA 通常更高，且「此时的结果不一定代表未来表现」。
  - 官方建议：学习期内先别改；避免不必要的编辑；避免过多广告和 ad set（合并相似 ad set = 合并学习）；使用现实的预算并避免频繁改预算；**不要试图完全避开学习阶段**，测试新素材和策略仍然必要。
  - 拿不到足够结果时 Delivery 列显示 **Learning limited**。
- 支持结论：学习阶段是什么、退出条件（约 50 / 7 天 / 自最后一次重大编辑起算）、学习期最佳实践。

### L05-S02 About learning limited（学习受限）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 当 ad set **不太可能**在最后一次重大编辑后一周内获得约 50 个优化事件时，Delivery 列显示 Learning limited；这个判断可能在新建或重大编辑后的任何时候出现。
  - **Learning limited 不是惩罚**，而是提示：在当前设置下预算没被有效使用，系统无法很好地优化。
  - 常见原因：受众太小、预算太低、出价或成本控制太低、**竞价重叠（auction overlap）**高、优化事件太少见、同时跑太多广告等。出价/成本控制过低时，悬停状态会有提示。
  - 官方修复办法：**合并 ad set 和 campaign**、**扩大受众**、**提高预算**、**提高出价或成本控制**、**改用更常发生的优化事件**（例如从 purchase 改为 add to cart）。
  - 可在 Columns 中添加 **Optimization events** 列；如果自最后一次重大编辑后拿到足够事件，状态会从 Learning limited 变为 Active。
- 支持结论：Learning limited 的判定、原因清单与官方修复清单。

### L05-S03 About significant edits and the learning phase（重大编辑清单）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 每次编辑都会影响投放，但**只有重大编辑**会让 ad set 重新进入学习阶段。
  - **一定是重大编辑**：任何定向（targeting）改动；**任何广告创意改动**；任何优化事件改动；**往 ad set 里新增广告**；ad set **暂停 7 天或以上**（恢复后重新学习）；**出价策略（bid strategy）**改动。使用 Advantage+ campaign budget 时，切换 campaign 出价策略可能让多个 ad set 重新学习。
  - **视幅度而定**：ad set 花费限额（spending limit）、出价上限 / cost per result goal / ROAS goal 的数值、预算金额。例：预算从 $100 改到 $101 不太可能触发；改到 $1000 可能触发。Advantage+ campaign budget 下调整 campaign 预算可能让多个 ad set 重新学习。
  - FAQ：Advantage+ campaign budget 的初始学习时间与 ad set 预算相同；预算在 ad set 之间分配**不会**导致重新学习；在 ad set 层面的重大编辑**不会**让同 campaign 的其他 ad set 重新学习；新增 ad set **不会**让其他 ad set 重新学习；修改社会议题/政治广告的免责声明（disclaimer）**算**重大编辑。
- 支持结论：哪些编辑会/可能/不会重置学习。

### L05-S04 About ad delivery（投放系统概览）
- 状态 ✅ ｜ 官方机制
- 要点：
  - Meta 投放系统用**竞价 + 机器学习**决定在哪里、何时、给谁展示广告。
  - 每次有展示机会都会进行一次竞价；竞价考虑每条广告对**这个人**的相关性预测——估计此人认为广告高质量、并完成广告主期望行动的可能性；相关性更高的广告能以更低成本胜出。
  - 系统用机器学习**最小化每个优化事件的成本**；广告每展示一次，相关性预测就更准确；系统「还有很多要学」的时期叫学习阶段。
  - 同一 ad set 有多条广告时，系统展示对这个人最可能以最低优化事件成本达成结果的那条，所以广告分到的展示不均等。
  - 系统依据**对未来表现的预测**而非过去表现来决定下一次投放；因此官方常建议 Advantage+ placements 和宽泛受众。
- 支持结论：「为什么把广告推给这个人」的官方说法：相关性预测 + 竞价 + 持续学习。

### L05-S05 About ad auctions（竞价）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 每次展示机会都会进行一次竞价；受众包含此人的广告才有资格参与。
  - 胜出者是 **total value** 最高的广告（受底价影响）；total value 是三个主要因素的组合：**出价**、**预估行动率**（此人看到广告后完成期望结果的概率）、**广告质量**。
  - 预估行动率 + 广告质量 = 广告相关性；相关性更高的广告可能击败出价更高的广告。
  - Meta 可能出于质量、测试、合规等原因调整竞价，但不会让你支付超过出价的费用。
- 支持结论：L04 竞价公式与本课「预测」环节的衔接。

### L05-S06 Optimization events（指标）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 优化事件数 = 广告在所选**归因设置**下达成 ad set 当前优化结果的次数；它是系统在竞价中「为之出价」的结果，可以与 campaign 目标不同。
  - 建议查看自最后一次重大编辑以来的优化事件数，以判断投放是否稳定；**官方建议约 50 个，但有些 ad set 会更早稳定**。
  - 对需要时间才发生的事件，按 ad set 创建时选择的转化窗口计数（例如 1 天点击 + 1 天浏览）。
- 支持结论：「50」是一个建议值而非精确开关；计数受归因设置影响。

### L05-S07 About performance goals
- 状态 ✅ ｜ 官方机制
- 要点：
  - 选择 performance goal 就是告诉系统「尽可能高效地拿到这个结果」；它是系统在竞价中为之出价的结果。
  - 系统基于所选 goal 用机器学习改善表现；goal 可以与 campaign 目标不同。
  - 部分 goal 需要 Pixel/SDK 回传事件。
- 支持结论：performance goal（优化目标）与优化事件的关系（承接 L03）。

### L05-S08 Combine ad sets and campaigns to reduce audience fragmentation
- 状态 ✅ ｜ 官方机制
- 要点：
  - 合并相似 ad set 能让系统更高效地为预算找机会；官方例子：按「狗 / 狗玩具 / 狗项圈」拆 3 个 ad set 会把受众切碎，合并成 1 个更好。
  - 同时跑太多 ad set，每个 ad set 学习机会更少、结果更少、在学习阶段停留更久、学习期花费更多。
  - 需要细分报表时，用 **breakdowns** 而不是拆 ad set。
  - Meta 在 Account Overview / opportunity score 中逐步推出合并建议，并可用自动规则合并。
- 支持结论：合并是 Learning limited 的首要修复方向。

### L05-S09 About managing ad volume
- 状态 ✅ ｜ 官方机制
- 要点：
  - 同时投放的广告太多，每条广告的展示更少，更少的广告能退出学习阶段，学习期间花费更多，「太多广告可能导致更差表现」。
  - 建议：合并 ad set（按受众、地区、版位、语言拆分时都可以合并并用 breakdowns）；减少每个 ad set 的广告数但保持素材多样（**一条广告最多可含 10 个素材**）；用多文本优化、dynamic creative 等。
  - 测试新素材仍重要，但要给系统足够机会学习每条广告。
- 支持结论：广告数量与学习效率的权衡。

### L05-S10 Troubleshoot conversion optimization（预测零转化）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 优化转化数量时，官方建议选择**每周至少约 50 次**的转化，系统需要这么多数据来学习。
  - **只有发生在所选归因设置内的转化才计入这 50**（例：1 天点击归因下，点击 3 天后的购买不计入）。
  - 预测零转化时：选择更常见的转化（如 add to cart、page view 代替 purchase），或优化 landing page views；先建立网站流量与客户基础。
  - 再不行就检查定向（过窄或不相关）、创意、出价策略。
- 支持结论：代理事件（proxy event）的官方依据；归因设置影响学习计数。

### L05-S11 Understand fluctuations in ad performance
- 状态 ✅ ｜ 官方机制
- 要点：
  - 部分账户的日预算有弹性：某些天最多超支 75%，但每周不超过日预算的 7 倍。
  - 看整体结果，至少观察**一个完整周**；按小时等细分会看到会自行抵消的波动。
  - 关注所选优化事件的成本，而不是 CPM 等与优化目标无关的指标。
  - 系统先拿低成本机会，之后成本可能上升；**学习期内成本可能超过 cost per result goal 或 bid cap**。
- 支持结论：「日波动≠需要干预」；评估周期至少一周。

### L05-S12 How to view activity history（编辑历史）
- 状态 ✅ ｜ 官方机制
- 要点：
  - Ads Manager 记录 campaign / ad set / ad 的所有更改：谁改的、改了什么、什么时候改的。
  - 路径：Ads Manager → 选择 Campaigns / Ad sets / Ads → 选中对象 → 右侧 **Activity history**。
  - 可按活动类型（Budget、Bid、Targeting、Audience、Run status、Schedule、Ads 等）和 Changed by（个人、自动规则名、business identity、Meta）筛选。
- 支持结论：只读排查「谁在频繁修改」的官方工具。

### L05-S13 About event match quality（EMQ）
- 状态 ✅ ｜ 官方机制
- 要点：
  - EMQ 适用于通过 Conversions API 发送、action source 为 Website 的网站事件；表示随事件发送的客户信息参数在**匹配到 Meta 账户**上的有效程度。
  - 匹配越好，越能把转化归因到广告，并**把广告投给更可能转化的人**，可能带来更好表现和更低 CPA。
  - 分数 0–10，基于客户信息质量和匹配比例；使用**最近 48 小时**数据。
  - 高优先级参数：Email、Click ID；中优先级：Phone、External ID、Browser ID 等。必须有合法权利并获得必要同意；联系信息须按开发者文档哈希，但 Click ID（fbc）等参数**不得哈希**（见 S25）。
- 支持结论：「信号质量」的官方定义（Chapter 04 预告）。

### L05-S14 Conversions API for CRM integration（Maximize number of qualified leads，旧称 Conversion Leads）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 用 Conversions API 把 CRM 中的下游线索阶段回传给 Meta，并使用 **Conversion Leads** performance goal（Ads Manager 现称 Maximize number of qualified leads），可能获得更高质量、更可能成交的线索；**兼容条件**：目前只兼容 **Lead Ads（Instant Forms）**。
  - 「是否适合」的适配建议（guidelines，非硬门槛）：**每月至少约 200 条线索**；每天至少上传一次；要优化的线索阶段在生成线索后 **28 天内**发生；该阶段转化率约 **1%–40%**；最好在 CRM 中保存 Meta Lead ID。
  - 估计约 3–4 周见效，其中包含 Meta 端 2–4 周的漏斗分析与训练期。
- 支持结论：ToB 线索「质量 vs 数量」的官方折中方案及门槛。

### L05-S15 Meta Andromeda（检索）
- 状态 ✅ ｜ 官方机制（工程博客，数字为 Meta 自报）
- 要点：
  - **检索（retrieval）是多阶段广告推荐系统的第一步**：从数千万候选广告中选出几千条相关候选；下一阶段由更大更复杂的**排序（ranking）模型**预测对人和广告主的价值，决定最终展示。
  - Andromeda 让检索模型容量提升约 10,000 倍；Meta 自报召回率 +6%、部分人群广告质量 +8%。
  - 设计目标之一是应对 Advantage+ 与生成式 AI 带来的素材数量激增（分层索引）。
- 支持结论：「候选检索 → 排序预测 → 竞价」的公开描述。

### L05-S16 GEM（2025）
- 状态 ✅ ｜ 官方机制（工程博客，数字为 Meta 自报）
- 要点：
  - GEM 是 Meta 的广告推荐**基础模型**，通过知识迁移增强下游排序模型；训练数据包括广告与**自然内容**中的用户互动。
  - 挑战之一：点击、转化等有意义信号**非常稀疏**，模型要从海量但不平衡的数据中学习。
  - 自报：2025 年 Q2 Instagram 广告转化 +5%、Facebook Feed +3%。
- 支持结论：排序模型从互动与转化信号中学习；信号稀疏是公开承认的难点。

### L05-S17 GEM（2026）
- 状态 ✅ ｜ 官方机制（工程博客，数字为 Meta 自报）
- 要点：
  - 2026 代 GEM 从各平台/版位分别优化转向**单一中心基础模型**，跨 Facebook、Instagram、Reels 等联合预测点击与转化。
  - 公开说明：在数据丰富的点击任务上学到的表示可以迁移到**数据稀疏的转化任务**。
  - 自报：转化 +18.9%、CTR +12%。
- 支持结论：系统层面的模型可以跨广告主/版位共享学习——但这不等于单个 ad set 不需要自己的信号（合理推断）。

### L05-S18 Meta Lattice（2023）
- 状态 ✅ ｜ 官方机制（数字为 Meta 自报）
- 要点：
  - Lattice 用一个大模型架构替代众多按目标/版位分开的小模型，跨数据集与优化目标预测广告表现。
  - 专门处理**延迟反馈**：互动可能在几秒内（点击）也可能几天后（购买）发生。
  - 设计目标之一是在**数据更不细粒度**（隐私法规变化）的环境下保持表现，并能在数据少时跨领域泛化（冷启动）。
- 支持结论：延迟转化与信号稀缺是 Meta 公开承认的建模挑战。

### L05-S19 AI Innovations in Meta's Ads Ranking（2025-03）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 面向广告主介绍 GEM（「超级大脑」）、Lattice（「大图书馆」）、Andromeda（「私人礼宾」）等。
  - Andromeda 被描述为排序流程的第一步：从数千万广告缩小到几千条候选。
  - 自报：Lattice 广告质量约 +12%、转化最多 +6%；GEM 在 Reels 转化最多 +5%。
- 支持结论：用通俗比喻理解公开的系统组件。

### L05-S20 Troubleshoot ad delivery
- 状态 ✅ ｜ 官方机制
- 要点：
  - 先理解「正常表现」再排查；使用 Advantage+ campaign budget 时从 campaign 层排查，ad set 预算时从 ad set 层排查。
  - 列出常见场景：未投放、投放不足、变慢或停止、竞价重叠、成本太高等。
- 支持结论：排查的层级顺序。

### L05-S21 The Learning Phase Is Just a Label（Jon Loomer）
- 状态 ✅ ｜ 行业经验
- 要点：
  - 从业者通行基准是「7 天约 50 个优化事件」；作者认为它已更像**指南而非硬规则**，并提到「50 或 25 或其他数字」。
  - 作者观察到：按文档应触发学习的「新增广告」，在他的一次实际操作中并没有重新进入 Learning——说明标签行为与文档不总是一致。
  - 观点：算法**一直在学习**；「Learning」只是标签，不必恐惧；无法退出学习也不是死刑；被 Meta 标为高表现的 ad set 可以较大幅度加预算而不重新学习（作者经验，未核实官方原文）。
- 支持结论：经验视角下的「别把学习阶段当迷信」。

### L05-S22 Facebook Ads Edits that Trigger the Learning Phase（Jon Loomer）
- 状态 🟡 ｜ 行业经验
- 要点：
  - 搜索摘要：逐项解释改优化事件、新增广告、暂停 7 天以上等会重置学习，与 S03 一致。
  - 正文被 Cloudflare 拦截，未阅读全文。
- 支持结论：仅作背景，不单独支撑结论。

### L05-S23 AdBeacon：「Advantage+ 学习门槛降到 25」
- 状态 ✅ ｜ 合理推断（第三方说法，未获官方证实）
- 要点：
  - 声称 Advantage+ Shopping 的学习门槛 2026 年从 50 降到 25、Advantage+ App 降到约 15，并引用「有的广告主看到 3 天 10 次」的说法。
  - 文章自己承认「推出并不一致，连资深观察者都无法对当前数字达成一致」，「没有一致的公开确认」。
  - 我们在 Meta 帮助中心（S01、S02、S06、S10，均于 2026-12-21 读取）中**没有**找到这些数字，官方原文仍为「约 50 / 一周」。
- 支持结论：作为「如何辨别非官方数字」的反例；课程不采用这些数字。

### L05-S24 「门槛降到 10」的官方来源
- 状态 ❌ INACCESSIBLE（未找到）
- 要点：
  - 课程索引标注的「2024 年起购买优化门槛降到 10 个事件」说法，没有找到任何 Meta 官方原文；只在 S23 中以「changelog 说有人看到」的形式出现。
  - 结论：**不写入课程事实**，只作为辨析案例。
- 支持结论：无。

### L05-S25 Customer information parameters（Conversions API）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 系统设计上不接受未哈希的联系信息：em（邮箱）、ph（电话）、fn/ln、db、ge、ct、st、zp、country 均为 **Hashing required**（先规范化，再 SHA-256）。
  - **fbc（Click ID，来自 _fbc cookie 或 fbclid）、fbp（Browser ID）、client_ip_address、client_user_agent、lead_id 等为 Do not hash**；external_id 为 Hashing recommended。
  - 使用 Meta Business SDK 时哈希自动完成；同时发送 IP 与 user agent 可能改善匹配。
- 支持结论：邮箱需 SHA-256 哈希、Click ID 不得哈希。
