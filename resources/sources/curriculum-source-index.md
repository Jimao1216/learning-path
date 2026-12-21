# Meta 广告课程 · 预研来源索引（L02–L30）

> 生成日期：2026-12-21 ｜ 用途：给各课撰稿人的**初步**来源清单，不是最终引用。L01 由他人负责，不在本文件内。

## 使用说明

**链接状态**
- ✅ 已访问：2026-12-21 实际请求成功（HTTP 200，页面标题与主题一致）。注意：Meta Business Help Center（facebook.com/business/help/…）正文由 JS 渲染，本次只核对了**页面标题**，没有逐字读正文；中文备注主要依据搜索摘要和二手转述，撰稿前必须打开原文核对。
- ⚠️ 搜索可见但未打开：搜索结果里出现过，但没有成功抓取（Cloudflare 拦截或未尝试）。
- ❌ 无法访问：本次请求失败或返回 403。

**可靠性标签**
- 【官方机制】Meta 官方帮助中心、开发者文档、Meta for Business、Engineering at Meta
- 【行业经验】从业者博客或代理商经验（Jon Loomer、Foxwell、Common Thread Collective 等）
- 【研究】同行评审论文、Meta Research 或第三方实验研究

**通用提醒**：Meta 的产品名称、默认设置和阈值变化很快（例如 2025–2026 年改名为 Advantage+ campaign budget、Cost per result goal、ROAS goal、Engage-through 等）。凡是“数字、默认值、名称”，都放在各课的“关键待核实事实”里，撰稿时要在 Ads Manager 和帮助中心原文里重新核对。

**跨课通用来源**
| 来源 | 状态 | 说明 | 标签 |
|---|---|---|---|
| [Glossary of Meta Ad Terms](https://www.facebook.com/business/help/447834205249495) | ✅ | 官方术语表，适合统一中英文术语。 | 官方机制 |
| [Meta Blueprint](https://www.facebook.com/business/learn) | ✅ | 官方免费课程入口，可用来对照课程结构。 | 官方机制 |
| [Meta Certification](https://www.facebook.com/business/learn/certification) | ✅ | 认证考试入口，其中 Media Buying Professional 的考纲可用于检查课程覆盖面。 | 官方机制 |
| [Jon Loomer – The Master Brief](https://www.jonloomer.com/meta-ads-master-brief/) | ✅ | 资深从业者对 Meta 广告的完整打法，涵盖定向、value rules、归因、创意，适合做多课的交叉参考。 | 行业经验 |

---

## 第一章 基础认知

### L02 Campaign / Ad Set / Ad 三级结构
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [How to choose an ad objective in Meta Ads Manager](https://www.facebook.com/business/help/1438417719786914) | ✅ | 说明目标在 Campaign 层设置，并引出转化位置和效果目标（performance goal）的分层。 | 官方机制 |
| [About campaign budgets and ad set budgets](https://www.facebook.com/business/help/458847204894307) | ✅ | 预算可以放在 Campaign 层或 Ad Set 层，可用来解释各层分别负责什么。 | 官方机制 |
| [Combine ad sets and campaigns to reduce audience fragmentation](https://www.facebook.com/business/help/2419480091640105) | ✅ | 官方建议合并结构、减少碎片化，可用于讲“结构要简洁”。 | 官方机制 |
| [About managing ad volume](https://www.facebook.com/business/help/2720085414702598) | ✅ | 一个 Ad Set 里放多少条广告，以及广告太多对学习的影响。 | 官方机制 |
| [Marketing API – Advantage+ Campaign Experience](https://developers.facebook.com/documentation/ads-commerce/marketing-api/advantage-campaigns) | ✅ | 说明 ASC/AAC 已并入 Advantage+ sales/app 新结构，一个 Campaign 可以有多个 Ad Set。 | 官方机制 |

**关键待核实事实**
- Advantage+ sales campaign 是否已完全取代旧的 ASC，旧 ASC 迁移有什么限制（开发者文档提到超过 50 条广告的 ASC 不能迁移）。
- 单个 Ad Set 推荐的广告数量上限（过去常说 6 条；“About managing ad volume”的当前表述需要核对）。
- “Advantage+ On/Off”开关会显示在 Campaign 的哪些位置（参见 [What Turns Advantage+ On and Off](https://www.facebook.com/business/help/906206294602874) ✅）。

### L03 六大广告目标（ODAX）与优化事件
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [How to choose an ad objective in Meta Ads Manager](https://www.facebook.com/business/help/1438417719786914) | ✅ | 六大目标（Awareness、Traffic、Engagement、Leads、App promotion、Sales）的官方定义和适用场景。 | 官方机制 |
| [Meta for Business – Ad Campaign Objectives](https://www.facebook.com/business/ads/ad-objectives) | ✅ | 面向营销人员的目标介绍页。 | 官方机制 |
| [Optimization events](https://www.facebook.com/business/help/139628083350822) | ✅ | 优化事件的定义，是 L05 学习阶段的前置概念。 | 官方机制 |
| [Differences Between Conversion Optimizations](https://www.facebook.com/business/help/785425122495194) | ✅ | 不同转化优化方式的区别。 | 官方机制 |
| [About performance goals for lead ads](https://www.facebook.com/business/help/782657799338685) | ✅ | 以 Leads 为例，说明目标、转化位置和效果目标的组合。 | 官方机制 |

**关键待核实事实**
- 每个目标下当前可选的效果目标（performance goal）列表，以 Ads Manager 实际界面为准。
- Sales 目标下能否选择 Add to cart 等非购买事件。
- 用 Business Suite 或 Instagram 推广时，系统是否会自动设置目标、转化位置和效果目标。

### L04 广告竞价与流量分配机制
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About Ad Auctions](https://www.facebook.com/business/help/430291176997542) | ✅ | 总价值由出价、预估行动率和广告质量组成；有底价；同一广告主的多条广告不会互相竞价。 | 官方机制 |
| [About ad delivery](https://www.facebook.com/business/help/1000688343301256) | ✅ | 投放系统概览：相关性更高的广告可以用更低成本赢得竞价。 | 官方机制 |
| [About Bid and Budget Pacing](https://www.facebook.com/business/help/571961726580148) | ✅ | 出价和预算节奏（pacing）的官方说明。 | 官方机制 |
| [Marketing API – Pacing and Scheduling](https://developers.facebook.com/documentation/ads-commerce/marketing-api/bidding/overview/pacing-and-scheduling) | ✅ | 标准 pacing 会进入所有相关竞价，并在一天内调整出价；使用 CBO 时 pacing 发生在 Campaign 层。 | 官方机制 |
| [About ad quality for Meta ads](https://www.facebook.com/business/help/423781975167984) | ✅ | 广告质量的来源，包括用户反馈和低质量特征（如诱导互动、标题党）。 | 官方机制 |
| [Understand auction overlap](https://www.facebook.com/business/help/537699989762051) | ✅ | 竞价重叠的概念和影响。 | 官方机制 |
| [Meta news – How Meta's Ads System Matches Your Ad to the Right Person](https://www.facebook.com/business/news/how-metas-ads-system-matches-your-ad-to-the-right-person) | ✅ | 官方科普：广告如何经过检索和排序后进入竞价。 | 官方机制 |

**关键待核实事实**
- 公式是“出价 × 预估行动率 + 广告质量”还是三者“综合”。帮助中心目前写的是“combination”，相加的写法来自 2020 年的官方文章，撰稿时要注明出处。
- 底价（price floor）的当前表述。
- 每日预算可超支的比例（二手资料说最多 75%，一周最多 7 倍）。

### L05 算法、学习阶段与转化信号
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About the learning phase](https://www.facebook.com/business/help/112167992830700) | ✅ | 学习阶段定义：在最后一次重大编辑后的一周内，约 50 个结果后退出。 | 官方机制 |
| [About Learning Limited](https://www.facebook.com/business/help/269269737396981) | ✅ | “学习受限”的判定条件和处理办法。 | 官方机制 |
| [About significant edits and the learning phase](https://www.facebook.com/business/help/316478108955072) | ✅ | 哪些编辑会让广告重新进入学习阶段。帮助中心的例子：预算从 $100 改到 $101 一般不会，改到 $1000 可能会。 | 官方机制 |
| [Engineering at Meta – Andromeda](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/) | ✅ | 检索阶段模型：模型容量提升 10,000 倍，召回率提升 6%，部分人群的广告质量提升 8%。 | 研究/官方机制 |
| [Engineering at Meta – GEM (2025-11)](https://engineering.fb.com/2025/11/10/ml-applications/metas-generative-ads-model-gem-the-central-brain-accelerating-ads-recommendation-ai-innovation/) | ✅ | 排序阶段的基础模型 GEM，会利用广告和自然内容中的互动序列。 | 研究/官方机制 |
| [Engineering at Meta – GEM 2026](https://engineering.fb.com/2026/10/13/ml-applications/generative-ads-model-gem-scaling-frontier-ads-ai/) | ✅ | 2026 年的 GEM：统一的中心模型，转化提升 18.9%、CTR 提升 12%（Meta 自报数据）。 | 研究/官方机制 |
| [Meta news – AI Innovation in Meta's Ads Ranking](https://www.facebook.com/business/news/ai-innovation-in-metas-ads-ranking-driving-advertiser-performance) | ✅ | 面向广告主的排序 AI 解读。 | 官方机制 |
| [Jon Loomer – Learning Phase（2020）](https://www.jonloomer.com/facebook-ads-learning-phase/) | ⚠️ | 经典解读，但年代较旧，只能作为背景。 | 行业经验 |

**关键待核实事实**
- 退出学习阶段需要“约 50 个优化事件 / 7 天”，这一表述目前仍然有效；Shops 广告另有阈值（17 次网站购买 + 5 次 Meta 内购买，来源为二手资料）。
- 有二手说法称 2024 年起购买优化的门槛降到 10 个事件。**来源不可靠**，必须在帮助中心原文中核实；找不到就不要写。
- 广告暂停多少天后会重新进入学习阶段（二手资料说 7 天以上）。
- GEM 和 Andromeda 的提升数字都是 Meta 自报，必须注明。

---

## 第二章 账户搭建

### L06 Campaign 设置与预算
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About Advantage+ campaign budget](https://www.facebook.com/business/help/153514848493595) | ✅ | CBO 新名称；预算会实时分配给效果更好的 Ad Set。 | 官方机制 |
| [Set up Meta Advantage+ Campaign Budget](https://www.facebook.com/business/help/343242619559352) | ✅ | 设置步骤。 | 官方机制 |
| [About campaign budgets and ad set budgets](https://www.facebook.com/business/help/458847204894307) | ✅ | 对比 CBO 和 ABO。 | 官方机制 |
| [About Daily Budgets](https://www.facebook.com/business/help/190490051321426) / [About Lifetime Budgets](https://www.facebook.com/business/help/1844835042445690) | ✅ | 日预算与总预算的区别。 | 官方机制 |
| [About budget scheduling](https://www.facebook.com/business/help/633318028866693) / [How budget scheduling works with daily budget](https://www.facebook.com/business/help/328076209682620) / [How to set up](https://www.facebook.com/business/help/219673497541595) | ✅ | 预算排期：在高需求时段临时提高预算。 | 官方机制 |
| [About ad set spend limits with campaign budget](https://www.facebook.com/business/help/454681230514942) | ✅ | 在 CBO 下给 Ad Set 设置最低或最高花费。 | 官方机制 |
| [Choose your budget strategy for Advantage+ campaigns](https://www.facebook.com/business/help/1602924913861363) | ✅ | Advantage+ 活动的预算策略。 | 官方机制 |

**关键待核实事实**
- 日预算单日最多可超出多少（二手资料：75%）、每周上限（7 倍）。
- 预算排期的上限（二手资料：不超过日预算 8 倍，最多 50 个高需求时段），是否只适用于日预算。
- Sales、Leads、App 目标是否默认开启 Advantage+ campaign budget；开关切换后是否有 2 小时冷却期。
- Campaign spending limit 的帮助页本次**没有找到并核实**，撰稿人需要自行补充。

### L07 Ad Set 设置与转化位置
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [How to choose an ad objective](https://www.facebook.com/business/help/1438417719786914) | ✅ | 目标、转化位置和效果目标三者的关系。 | 官方机制 |
| [About lead ads with instant form](https://www.facebook.com/business/help/761812391313386) | ✅ | 转化位置之一：即时表单。 | 官方机制 |
| [Create a Lead Ad that Optimizes for Website and Instant Forms](https://www.facebook.com/business/help/1438863853809586) | ✅ | 组合转化位置：网站 + 即时表单。 | 官方机制 |
| [Marketing API – Ads that Click to WhatsApp](https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/messaging-ads/click-to-whatsapp) | ✅ | 转化位置之一：消息（WhatsApp）。 | 官方机制 |
| [WhatsApp Business – Ads that click to WhatsApp guide](https://whatsappbusiness.com/resources/resource-library/ads-that-click-to-whatsapp-smb-guide/) | ✅ | 面向中小商家的消息广告实操。 | 官方机制 |

**关键待核实事实**
- 每个目标下可选的转化位置（网站、App、消息、通话、即时表单，以及各种组合）。
- “网站 + 即时表单”组合是否只支持“最大化潜在客户数量”。
- “About conversion location”的官方帮助页本次**没有找到**，需要补充。

### L08 受众定向与 Advantage+ Audience
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About Advantage+ audience](https://www.facebook.com/business/help/273363992030035) | ✅ | 由 AI 寻找受众；输入的条件默认是“建议”而不是硬性限制。 | 官方机制 |
| [About Audience controls and Audience suggestions](https://www.facebook.com/business/help/938372127764391) | ✅ | 硬性控制项（地区、最低年龄、语言、排除受众）和建议项的区别。 | 官方机制 |
| [Use audience suggestions, controls and value rules](https://www.facebook.com/business/help/2016171032241412) | ✅ | 建议、控制项和 value rules 一起使用。 | 官方机制 |
| [About custom audiences](https://www.facebook.com/business/help/744354708981227) / [About lookalike audiences](https://www.facebook.com/business/help/164749007013531) | ✅ | 自定义受众和类似受众。 | 官方机制 |
| [About Advantage+ detailed targeting](https://www.facebook.com/business/help/128066880933676) / [About Advantage+ lookalike](https://www.facebook.com/business/help/1212225059146059) | ✅ | 定向的自动扩展。 | 官方机制 |
| [About value rules](https://www.facebook.com/business/help/535014515741813) | ✅ | 按人群调高或调低出价，可替代硬性限制。 | 官方机制 |
| [How to set audience and placement controls](https://www.facebook.com/business/help/1438478636941047) | ✅ | 账户层面的受众和版位控制。 | 官方机制 |

**关键待核实事实**
- 当前有哪些硬性控制项，在不同目标下是否一样。
- 转化类目标下能否关闭 Advantage+ audience 并改用原有受众选项。
- Jon Loomer 观察到 Meta 会自动把约 20–25% 的预算花在再营销人群上，这是**行业经验**，不是官方数据。

### L09 版位、出价策略与投放时间
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [Choose Ad Placements](https://www.facebook.com/business/help/175741192481247) | ✅ | 手动版位与 Advantage+ placements。 | 官方机制 |
| [How the delivery system works using Advantage+ placements](https://www.facebook.com/business/help/965529646866485) | ✅ | 自动版位的工作原理。 | 官方机制 |
| [About Meta Bid Strategies](https://www.facebook.com/business/help/1619591734742116) | ✅ | 出价策略总览。 | 官方机制 |
| [About highest volume](https://www.facebook.com/business/help/721453268045071) / [About Highest Value](https://www.facebook.com/business/help/168777633739990) | ✅ | 自动出价：最大化数量或价值。 | 官方机制 |
| [About cost per result goal](https://www.facebook.com/business/help/272336376749096) / [Best practices](https://www.facebook.com/business/help/176339196621566) | ✅ | 原 Cost cap，控制平均成本。 | 官方机制 |
| [About Bid Cap](https://www.facebook.com/business/help/272503946776144) / [Best practices](https://www.facebook.com/business/help/586282251886816) | ✅ | 限制单次竞价的出价。 | 官方机制 |
| [About ROAS goal](https://www.facebook.com/business/help/1113453135474912) / [Set up](https://www.facebook.com/business/help/288309751798466) | ✅ | 原 Minimum ROAS，设定最低回报目标。 | 官方机制 |
| [About cost and bid controls](https://www.facebook.com/business/help/491846184627504) | ✅ | 成本控制和出价控制总述。 | 官方机制 |

**关键待核实事实**
- 出价策略的当前名称（Highest volume、Cost per result goal、Bid cap、ROAS goal）。
- 建议起始值：Cost goal 比近期平均成本高 10–20%，ROAS goal 比近期平均 ROAS 低 10–20%（来自二手转述）。
- 广告排期（dayparting）是否仍然只能配合总预算使用。

### L10 搭建完整广告草稿
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [How to create a campaign using Advantage+ audience](https://www.facebook.com/business/help/793748385630490) | ✅ | 从建 Campaign 到发布的完整流程。 | 官方机制 |
| [Facebook Ads Guide（规格）](https://www.facebook.com/business/ads-guide) | ✅ | 各版位素材的尺寸和规格。 | 官方机制 |
| [How to add URL parameters to your ads](https://www.facebook.com/business/help/1016122818401732) | ✅ | 在草稿阶段就加好 UTM。 | 官方机制 |
| [What Turns Advantage+ On and Off](https://www.facebook.com/business/help/906206294602874) | ✅ | 草稿检查清单中需要确认的自动化开关。 | 官方机制 |
| [Best practices to improve Meta ad quality and performance](https://www.facebook.com/business/help/1767120243598011) | ✅ | 发布前检查。 | 官方机制 |

**关键待核实事实**
- “推荐设置（Recommended setup）”与“手动设置”的当前界面流程。
- 草稿状态是否会保存，发布后需要多长时间审核。

---

## 第三章 创意与用户洞察

### L11 用户需求与决策路径
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [HBR – Know Your Customers' "Jobs to Be Done"](https://hbr.org/2016/09/know-your-customers-jobs-to-be-done) | ✅ | JTBD 框架，用于定义用户需求。 | 研究 |
| [Think with Google – Navigating purchase behavior (Messy Middle)](https://www.thinkwithgoogle.com/consumer-insights/consumer-journey/navigating-purchase-behavior-and-decision-making/) | ✅ | 决策路径中“探索—评估”的循环模型。 | 研究 |
| [Jon Loomer – What is Creative Diversification?](https://www.jonloomer.com/andromeda-3/) | ✅ | 针对不同人群和情境制作创意，可以把用户需求和素材角度连起来。 | 行业经验 |
| [Meta news – Demystifying Creative Diversification](https://www.facebook.com/business/news/demystifying-creative-diversification) | ✅ | 官方提出按 persona 或使用场景做差异化素材。 | 官方机制 |

**关键待核实事实**
- 本课以方法论为主，Meta 官方没有专门讲“决策路径”的帮助页。避免把非 Meta 的研究说成 Meta 的结论。
- Messy Middle 是 Google 的研究，引用时要注明。

### L12 创意策略（Andromeda、创意多样化）
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [Meta news – Unlocking the Power of Diversification with Meta Andromeda](https://www.facebook.com/business/news/the-creative-advantage-unlocking-the-power-of-diversification-with-meta-andromeda) | ✅ | 官方说明 Andromeda 与创意多样化的关系。 | 官方机制 |
| [Meta news – Demystifying Creative Diversification](https://www.facebook.com/business/news/demystifying-creative-diversification) | ✅ | 区分“多样化”和“迭代”。 | 官方机制 |
| [Engineering at Meta – Andromeda](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/) | ✅ | 技术原理一手来源。 | 研究 |
| [Jon Loomer – Meta Andromeda: What It Means](https://www.jonloomer.com/meta-andromeda/) | ✅ | 从业者解读：保持宽泛定向，靠创意去匹配人群。 | 行业经验 |
| [About creative fatigue recommendations](https://www.facebook.com/business/help/1346816142327858) | ✅ | “创意受限 / 创意疲劳”状态与官方建议。 | 官方机制 |
| [Foxwell – Creative Testing Frameworks 2026](https://www.foxwelldigital.com/blog/the-meta-creative-testing-frameworks-top-brands-use-in-2026) | ✅ | Andromeda 之后，品牌从单独测试 Ad Set 转向直接放进主活动测试。 | 行业经验 |

**关键待核实事实**
- 官方是否给出“每个 Ad Set 的广告数”或“每条广告最多 10 个素材”的建议。
- “创意疲劳”的判定阈值：二手资料说成本超过历史 2 倍算疲劳，低于 2 倍算“受限”。
- “相似素材会被合并检索”属于行业推测，官方没有明确的数字。

### L13 Hook、文案、CTA 与素材形式
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [Facebook Ads Guide](https://www.facebook.com/business/ads-guide) | ✅ | 各格式的规格和字数建议。 | 官方机制 |
| [Creative best practices for text in ads](https://www.facebook.com/business/help/223409425500940) | ✅ | 广告文案的官方最佳实践。 | 官方机制 |
| [Hook rate（指标定义）](https://www.facebook.com/business/help/1591938568393543) | ✅ | 官方的 Hook rate 指标，可量化 Hook 的效果。 | 官方机制 |
| [About Video Ad Metrics](https://www.facebook.com/business/help/1792720544284355) / [3-Second Video Plays](https://www.facebook.com/business/help/743427195703387) / [ThruPlay cost](https://www.facebook.com/business/help/1796060333844808) | ✅ | 视频前几秒的效果指标。 | 官方机制 |
| [Motion – Creative Benchmarks 2026（经 runneth.com 转载）](https://runneth.com/library/research/creative-benchmarks-2026/) | ⚠️ | 统计了约 57.9 万条创意，约 5% 是“赢家”；原始出处是否为 Motion 官网**需要核实**。 | 行业经验 |

**关键待核实事实**
- Hook rate 的官方计算方式（是否为 3 秒播放 ÷ 曝光）。
- 行业常说的“Hook rate ≥ 30% 算好”**不是官方标准**。
- Advantage+ creative 增强项的当前列表。

### L14 Meta Ad Library 竞品研究
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [Meta Ad Library](https://www.facebook.com/ads/library/) | ✅ | 工具本身，可公开访问。 | 官方机制 |
| [About the Meta Ad Library](https://www.facebook.com/business/help/2405092116183307) | ✅ | 收录范围、更新时效和 Page Transparency 信息。 | 官方机制 |
| [Ad Library API](https://www.facebook.com/ads/library/api/) | ❌ | 请求返回 403；API 主要覆盖政治/社会议题广告以及欧盟/英国投放的广告。 | 官方机制 |
| [Foxwell – How to Test Creatives on Meta in 2026](https://www.foxwelldigital.com/blog/how-to-test-creatives-on-meta-in-2026-the-ultimate-guide-for-brands-and-media-buyers) | ✅ | 可把竞品洞察转成测试简报。 | 行业经验 |

**关键待核实事实**
- 广告首次曝光后多久进入 Ad Library（二手资料：24 小时内）。
- 普通商业广告是否显示花费和覆盖人数：仅在欧盟/英国显示，政治广告另有规则。
- 投放时长只能作为广告“存活”的参考，不能直接说明效果好。

### L15 素材测试与迭代
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [Set Up a Creative Test in Meta Ads Manager](https://www.facebook.com/business/help/1423851372208214) | ✅ | 官方的创意测试功能。 | 官方机制 |
| [Jon Loomer – Meta's Creative Testing Tool](https://www.jonloomer.com/meta-creative-testing/) | ✅ | 可测 2–5 条广告；系统复制当前广告用于测试，原广告不参与测试。 | 行业经验 |
| [Foxwell – How to Test Creatives on Meta in 2026](https://www.foxwelldigital.com/blog/how-to-test-creatives-on-meta-in-2026-the-ultimate-guide-for-brands-and-media-buyers) | ✅ | ABO、CBO 和混合测试结构的对比。 | 行业经验 |
| [About creative fatigue recommendations](https://www.facebook.com/business/help/1346816142327858) | ✅ | 何时需要迭代素材。 | 官方机制 |
| [How to analyze ad creative performance in Ads Reporting](https://www.facebook.com/business/help/243916866413404) | ✅ | 创意层面的报表分析。 | 官方机制 |

**关键待核实事实**
- 创意测试的可测广告数（2–5 条，部分账户可能更多）、预算占比建议（不超过 20%）、默认测试时长（7 天）、对比指标。
- 这个功能是否已全量上线。

---

## 第四章 追踪与归因

### L16 Pixel、Dataset 与 Events Manager
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About Meta Pixel](https://www.facebook.com/business/help/742478679120153) | ✅ | Pixel 的官方概述。 | 官方机制 |
| [Get started with the Meta Pixel（开发者）](https://developers.facebook.com/documentation/meta-pixel/get-started) | ✅ | 安装 Pixel 的技术说明。 | 官方机制 |
| [Meta Pixel API reference](https://developers.facebook.com/documentation/meta-pixel/reference) | ✅ | 事件和参数的参考文档。 | 官方机制 |
| [Differences Between Event Counts in Ads Manager, Ads Reporting and Events Manager](https://www.facebook.com/business/help/337196340694086) | ✅ | 不同后台数据口径为什么不一致。 | 官方机制 |

**关键待核实事实**
- Dataset 与 Pixel ID 的关系：二手资料说 Dataset ID 就是 Pixel ID。
- AEM 的“8 个事件”限制是否仍然存在（2025 年有报道称已放宽），**必须核实**。
- Meta Pixel Helper 和 Test Events 工具的名称是否有变化。

### L17 标准事件与自定义转化
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [Specifications for Meta Pixel Standard Events](https://www.facebook.com/business/help/402791146561655) | ✅ | 标准事件列表和参数。 | 官方机制 |
| [About custom conversions for web](https://www.facebook.com/business/help/780705975381000) | ✅ | 自定义转化的规则和限制。 | 官方机制 |
| [Meta Pixel API reference](https://developers.facebook.com/documentation/meta-pixel/reference) | ✅ | 标准事件的代码写法。 | 官方机制 |
| [Optimization events](https://www.facebook.com/business/help/139628083350822) | ✅ | 哪些事件可以作为优化目标。 | 官方机制 |

**关键待核实事实**
- 每个账户可创建的自定义转化数量上限。
- Purchase 事件是否必须带 value 和 currency 参数。

### L18 Conversions API（EMQ、去重）
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About Conversions API](https://www.facebook.com/business/help/2041148702652965) | ✅ | CAPI 的官方概述。 | 官方机制 |
| [Conversions API（开发者）](https://developers.facebook.com/docs/marketing-api/conversions-api/) | ✅ | 技术文档入口。 | 官方机制 |
| [Handling Duplicate Pixel and Conversions API Events](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events) | ✅ | 用 event_id + event_name 去重。 | 官方机制 |
| [About Deduplication for Pixel and CAPI](https://www.facebook.com/business/help/823677331451951) | ✅ | 面向广告主的去重说明。 | 官方机制 |
| [About event match quality](https://www.facebook.com/business/help/765081237991954) | ✅ | EMQ 评分（0–10）及提升方法。 | 官方机制 |

**关键待核实事实**
- 去重时间窗口：开发者文档说 48 小时内只计第一次，需要核实当前文本。
- EMQ 的“好/差”区间官方是否有明确说明；二手资料常说 6 分以上算好，这不是官方标准。
- 服务器事件 server-event 参数文档的新路径（⚠️）：https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event

### L19 归因设置与增量（Incrementality）
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About Attribution Models and Attribution Settings](https://www.facebook.com/business/help/460276478298895) | ✅ | 归因窗口和归因模型。 | 官方机制 |
| [About Facebook's attribution system](https://www.facebook.com/business/help/458681590974355) | ✅ | 归因体系总述。 | 官方机制 |
| [Set Up Engage-through](https://www.facebook.com/business/help/1055388958765938) | ✅ | engaged-view 已更名或扩展为 engage-through。 | 官方机制 |
| [Compare Attribution Settings](https://www.facebook.com/business/help/854500742637772) | ✅ | 在报表中对比不同归因窗口。 | 官方机制 |
| [About Incremental Attribution](https://www.facebook.com/business/help/2366718460372682) / [How to use](https://www.facebook.com/business/help/644554008179419) | ✅ | 增量归因的新功能。 | 官方机制 |
| [About Conversion Lift](https://www.facebook.com/business/help/221353413010930) | ✅ | 用随机对照实验测量增量。 | 官方机制 |
| [Jon Loomer – Click-Through Attribution Now Requires a Link Click](https://www.jonloomer.com/click-through-attribution-link-click/) | ✅ | 2026 年变化：点击归因只计链接点击，其他点击归入 engage-through（1 天窗口）。 | 行业经验 |
| [Gordon et al. 2019, Marketing Science（EconPapers 索引）](https://econpapers.repec.org/RePEc:inm:ormksc:v:38:y:2019:i:2:p:193-225) | ⚠️ | 基于 Facebook 的 15 个随机对照实验，发现观察性方法经常高估广告效果。DOI 页面被拦截，未能打开。 | 研究 |

**关键待核实事实**
- 默认归因窗口：7 天点击 + 1 天浏览 + 1 天 engage-through？需要核实。
- engage-through 的视频观看阈值：5 秒，或视频不足 5 秒时看完 97%。
- 点击归因“只计链接点击”的生效日期。
- 增量归因是否已全量上线。

### L20 UTM、GA4、CRM 与数据校验
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [How to add URL parameters to your ads](https://www.facebook.com/business/help/1016122818401732) | ✅ | 在 Ads Manager 中设置 UTM。 | 官方机制 |
| [Specifications for dynamic URL parameters](https://www.facebook.com/business/help/2360940870872492) | ✅ | 动态参数，如 {{campaign.name}}。 | 官方机制 |
| [GA4 – URL builders](https://support.google.com/analytics/answer/10917952) / [Campaigns and traffic sources](https://support.google.com/analytics/answer/11242841) | ✅ | GA4 端如何接收 UTM。 | 官方机制（Google） |
| [About Conversion Count Differences vs Third-Party Tools](https://www.facebook.com/business/help/147965221941551) | ✅ | Meta 与 GA4 数据为什么对不上。 | 官方机制 |
| [Conversions API for CRM integration](https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration) | ✅ | 回传 CRM 线索阶段的数据，以及 Conversion Leads 的前置条件。 | 官方机制 |
| [About CRM System Integrations for Lead Ads](https://www.facebook.com/business/help/301355140655035) | ✅ | CRM 对接方式。 | 官方机制 |

**关键待核实事实**
- 以名称为基础的动态参数，是否取首次发布时的名称（改名后不会更新）。
- Conversion Leads 的前置条件：每月 200 条以上线索、28 天内完成转化、转化率在 1%–40% 之间；是否已支持网站表单。

---

## 第五章 数据分析与优化

### L21 核心指标
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [CPM](https://www.facebook.com/business/help/753932008002620) / [CTR (link)](https://www.facebook.com/business/help/877711998984611) / [CTR (All)](https://www.facebook.com/business/help/928745330472862) / [CPC (link)](https://www.facebook.com/business/help/683065845109838) | ✅ | 各指标的官方定义。 | 官方机制 |
| [Frequency](https://www.facebook.com/business/help/1546570362238584) / [About Reach Metrics](https://www.facebook.com/business/help/710746785663278) | ✅ | 频次 = 曝光 ÷ 覆盖人数，属于估算值。 | 官方机制 |
| [Cost per Result](https://www.facebook.com/business/help/762109693832964) / [Result Rate](https://www.facebook.com/business/help/856603834384968) | ✅ | CPA 和转化率口径。 | 官方机制 |
| [Purchase ROAS](https://www.facebook.com/business/help/721503286071276) / [Website Purchase ROAS](https://www.facebook.com/business/help/1283504535023899) | ✅ | 两种 ROAS 的区别。 | 官方机制 |
| [Link Clicks vs Landing Page Views](https://www.facebook.com/business/help/172641445757289) / [Clicks (All) vs Link Clicks](https://www.facebook.com/business/help/674769555983979) | ✅ | 常见的口径误区。 | 官方机制 |
| [About Estimated, In Development and Third-party Metrics](https://www.facebook.com/business/help/metrics-labeling) | ✅ | 哪些指标是估算值。 | 官方机制 |

**关键待核实事实**
- CVR 没有统一的官方字段，课程需要自己定义口径（例如结果 ÷ 链接点击）。
- ROAS 的数值会随归因设置变化，对比不同时期时必须使用同一归因设置。

### L22 广告报表与 Breakdown
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [Navigate to Breakdowns in Ads Manager](https://www.facebook.com/business/help/1798966537090251) | ✅ | Breakdown 的入口。 | 官方机制 |
| [Specifications for Breakdowns in Ads Reporting](https://www.facebook.com/business/help/334565827335725) | ✅ | 哪些 Breakdown 可以组合，有哪些限制。 | 官方机制 |
| [About Meta Ads Reporting](https://www.facebook.com/business/help/487269218011981) / [Customize Columns](https://www.facebook.com/business/help/1452248935049010) | ✅ | 报表工具和自定义列。 | 官方机制 |
| [Create Custom Metrics](https://www.facebook.com/business/help/698045821051774) | ✅ | 自定义指标。 | 官方机制 |
| [Insights API Breakdowns（开发者）](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/breakdowns) | ✅ | 通过 API 获取的 Breakdown 维度。 | 官方机制 |
| [Use audience segments for breakdown reporting](https://www.facebook.com/business/help/424052537147870) | ✅ | 按新客、互动用户、老客拆分报表。 | 官方机制 |

**关键待核实事实**
- 站外转化可用的 Breakdown 维度很有限（只有年龄、性别、国家、版位等）。
- 按小时拆分时不显示去重类指标。

### L23 转化漏斗诊断
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [Understand fluctuations in ad performance](https://www.facebook.com/business/help/1364841787225722) | ✅ | 官方给出的效果波动原因。 | 官方机制 |
| [About ad relevance diagnostics](https://www.facebook.com/business/help/403110480493160) / [How to use](https://www.facebook.com/business/help/436113280262012) | ✅ | 质量排名、互动率排名、转化率排名三项诊断。 | 官方机制 |
| [Link Clicks vs Landing Page Views](https://www.facebook.com/business/help/172641445757289) | ✅ | 点击到落地页之间的流失。 | 官方机制 |
| [Troubleshoot ad delivery: hasn't delivered enough](https://www.facebook.com/business/help/1725302974308722) | ✅ | 广告花不出去时的排查。 | 官方机制 |
| [Troubleshoot reasons why ad metrics may not add up](https://www.facebook.com/business/help/1098122253564910) | ✅ | 数据对不上时的排查。 | 官方机制 |

**关键待核实事实**
- 相关性诊断的三项排名是否仍在，是否需要至少 500 次曝光才显示。
- 机会分数（Opportunity Score）的最新说明，参见 [开发者文档](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/performance-recommendations) ✅。

### L24 A/B Test 与 Lift Study
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About A/B testing](https://www.facebook.com/business/help/1738164643098669) | ✅ | 官方 A/B 测试工具。 | 官方机制 |
| [Best practices for A/B tests](https://www.facebook.com/business/help/290009911394576) / [Tips](https://www.facebook.com/business/help/135668260430624) | ✅ | 测试时长、单变量原则等。 | 官方机制 |
| [About confidence in your tests](https://www.facebook.com/business/help/239549606692303) / [How winners are determined](https://www.facebook.com/business/help/166313650471318) | ✅ | 置信度和胜出判定方式。 | 官方机制 |
| [Create an A/B Test in Experiments Tool](https://www.facebook.com/business/help/3506622486044209) | ✅ | 在 Experiments 工具里建测试。 | 官方机制 |
| [About Conversion Lift](https://www.facebook.com/business/help/221353413010930) | ✅ | Lift 研究。 | 官方机制 |
| [GeoLift（Meta 开源）](https://facebookincubator.github.io/GeoLift/) | ✅ | 地理实验法测量增量。 | 研究 |
| [HBR – The Surprising Power of Online Experiments](https://hbr.org/2017/09/the-surprising-power-of-online-experiments) | ✅ | 实验方法论背景。 | 研究 |

**关键待核实事实**
- 测试时长 1–30 天，官方建议至少 7 天。
- 胜出置信度阈值：二手资料说 A/B 测试 65%、Lift 测试 90%，需要核实。
- 建议统计功效（power）≥ 80%。

### L25 预算调整、止损与 Scaling
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About significant edits and the learning phase](https://www.facebook.com/business/help/316478108955072) | ✅ | 调整预算会不会重新进入学习阶段。 | 官方机制 |
| [About budget scheduling](https://www.facebook.com/business/help/633318028866693) | ✅ | 有计划地临时提高预算。 | 官方机制 |
| [About Advantage+ campaign budget](https://www.facebook.com/business/help/153514848493595) | ✅ | 通过 CBO 扩量。 | 官方机制 |
| [About cost per result goal](https://www.facebook.com/business/help/272336376749096) | ✅ | 用成本控制来止损。 | 官方机制 |
| [Jon Loomer – Master Brief](https://www.jonloomer.com/meta-ads-master-brief/) | ✅ | 反对过度拆分结构，谨慎使用出价控制。 | 行业经验 |
| [CTC – Complete Guide to Ecommerce Contribution Margin](https://commonthreadco.com/blogs/coachs-corner/the-complete-guide-to-ecommerce-contribution-margin) | ✅ | 用边际贡献而不是 ROAS 来决定是否加预算。 | 行业经验 |

**关键待核实事实**
- 常说的“每次加预算不超过 20%”**不是官方规定**。官方只给了定性例子，二手资料中有人错误地把它说成官方规则。
- 官方没有发布止损阈值，课程里的止损规则需要标为“经验法则”。

---

## 第六章 场景实战

### L26 ToB 线索获取与质量
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About Instant Form Types](https://www.facebook.com/business/help/252352181957512) | ✅ | 三种表单类型：More volume、Higher intent、Rich creative。 | 官方机制 |
| [Set Up Your CRM for Qualified Leads](https://www.facebook.com/business/help/279369167153556) | ✅ | 优化“合格线索”的 CRM 设置。 | 官方机制 |
| [Conversions API for CRM integration](https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration) | ✅ | Conversion Leads 的技术前置条件。 | 官方机制 |
| [How to enable phone verification](https://www.facebook.com/business/help/898260175547909) | ✅ | 用手机验证提高线索质量。 | 官方机制 |
| [Best Practices to Create Lead Ads](https://www.facebook.com/business/help/435270316658768) / [Respond to Leads](https://www.facebook.com/business/help/2246428158756947) | ✅ | 建表单和跟进线索的最佳实践。 | 官方机制 |
| [Meta for Business – Lead ads with forms](https://www.facebook.com/business/ads/ad-objectives/lead-generation/lead-ads-with-forms) | ✅ | 官方产品页，含效果数据（属于营销口径）。 | 官方机制 |
| [Meta news – More quality leads this Q5](https://www.facebook.com/business/news/more-quality-leads-this-q5-with-metas-latest-ai-enabled-updates) | ✅ | 线索质量相关的新功能。 | 官方机制 |
| [About Expired Leads](https://www.facebook.com/business/help/1526849577619206) | ✅ | 线索的保留期限。 | 官方机制 |

**关键待核实事实**
- Higher intent 表单是否只投放到移动端的 Facebook/Instagram Feed。
- 效果目标的当前名称：“Maximize number of qualified leads”还是“Conversion leads”。
- 线索在后台保留 90 天后过期。

### L27 ToC 新品冷启动与需求验证
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About the learning phase](https://www.facebook.com/business/help/112167992830700) | ✅ | 冷启动预算要能支撑约 50 个事件；事件不够时改用更上游的事件优化。 | 官方机制 |
| [Create a campaign to acquire new customers](https://www.facebook.com/business/help/1740191093676743) | ✅ | 获取新客的活动设置。 | 官方机制 |
| [About A/B testing](https://www.facebook.com/business/help/1738164643098669) | ✅ | 测试不同卖点、报价，验证需求。 | 官方机制 |
| [Set Up a Creative Test](https://www.facebook.com/business/help/1423851372208214) | ✅ | 低成本测试不同角度。 | 官方机制 |
| [Foxwell – Creative Testing Frameworks 2026](https://www.foxwelldigital.com/blog/the-meta-creative-testing-frameworks-top-brands-use-in-2026) | ✅ | 测试的节奏和结构。 | 行业经验 |

**关键待核实事实**
- Meta 官方没有专门讲“需求验证”的文档。冒烟测试、假门测试属于方法论，需要标为行业经验。
- 新账户、新 Pixel 在冷启动期的限制（如花费上限）需要另外核实。
- **缺口**：没有找到高质量的“需求验证”专题来源。

### L28 再营销、邮箱与社群转化
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [About custom audiences](https://www.facebook.com/business/help/744354708981227) | ✅ | 自定义受众总览。 | 官方机制 |
| [About customer list custom audiences](https://www.facebook.com/business/help/341425252616329) / [Formatting guidelines](https://www.facebook.com/business/help/2082575038703844) | ✅ | 上传邮箱、手机号名单。 | 官方机制 |
| [About engagement custom audiences](https://www.facebook.com/business/help/1090330204367211) | ✅ | 按互动行为建受众。 | 官方机制 |
| [How to use Advantage+ custom audience](https://www.facebook.com/business/help/414975413946182) | ✅ | 自定义受众作为“建议”使用。 | 官方机制 |
| [Create audience segments](https://www.facebook.com/business/help/1212227546879178) / [How to replicate existing customer budget cap](https://www.facebook.com/business/help/1142614290190459) | ✅ | 新客与老客分层；老客预算上限的替代做法。 | 官方机制 |
| [About Exclusion-Only Custom Audiences](https://www.facebook.com/business/help/1011010098188443) | ✅ | 排除已转化用户。 | 官方机制 |
| [Ads that click to WhatsApp（开发者）](https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/messaging-ads/click-to-whatsapp) | ✅ | 社群和私信转化。 | 官方机制 |

**关键待核实事实**
- 老客预算上限功能是否已经取消（帮助中心标题显示需要“替代做法”，说明可能已取消）。
- 网站自定义受众的最长回溯天数（180 天）和互动受众的最长回溯天数（365 天）。
- 客户名单的最低匹配人数。

### L29 CAC、ROAS、LTV 商业模型
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [a16z – 16 Startup Metrics](https://a16z.com/16-startup-metrics/) | ✅ | CAC 与 LTV 的标准定义。 | 行业经验 |
| [CTC – Complete Guide to Ecommerce Contribution Margin](https://commonthreadco.com/blogs/coachs-corner/the-complete-guide-to-ecommerce-contribution-margin) | ✅ | 用边际贡献衡量投放效果，说明“ROAS 高不等于赚钱”。 | 行业经验 |
| [CTC – The Modeling System That Powers 30%+ Revenue Growth](https://commonthreadco.com/blogs/ecommerce-playbook/the-modeling-system-that-powers-30-revenue-growth) | ✅ | 按 cohort 建 LTV 模型和预测。 | 行业经验 |
| [About ROAS goal](https://www.facebook.com/business/help/1113453135474912) / [About Highest Value](https://www.facebook.com/business/help/168777633739990) | ✅ | 把商业目标落到出价策略上。 | 官方机制 |
| [Robyn（Meta 开源 MMM）](https://facebookexperimental.github.io/Robyn/) | ✅ | 营销组合模型（MMM），用于渠道层面的预算分配。 | 研究 |
| [Measured – Incrementality Analysis of Meta](https://www.measured.com/blog/incrementality-analysis-meta-platform-performance/) | ✅ | 第三方增量研究，iROAS 中位数为 2.16。存在利益相关，需要注明。 | 研究 |

**关键待核实事实**
- 平台 ROAS 与增量 ROAS 的差别，课程里必须讲清楚。
- 引用第三方研究数据时要注明样本和发布方。

### L30 毕业项目
| 来源 | 状态 | 支撑内容 | 标签 |
|---|---|---|---|
| [Meta Certification（Media Buying Professional 考纲）](https://www.facebook.com/business/learn/certification) | ✅ | 用作能力自检清单。 | 官方机制 |
| [Jon Loomer – Master Brief](https://www.jonloomer.com/meta-ads-master-brief/) | ✅ | 完整的账户打法，可作为参考模板。 | 行业经验 |
| [Glossary of Meta Ad Terms](https://www.facebook.com/business/help/447834205249495) | ✅ | 统一项目报告中的术语。 | 官方机制 |
| [Meta Ad Measurement 总览](https://www.facebook.com/business/measurement) | ✅ | 项目的测量方案设计。 | 官方机制 |

**关键待核实事实**
- 认证考纲的版本：二手资料说是 2026 年 2 月版。
- 毕业项目会用到前面各课的“待核实”项，要在项目发布前统一复核一次。

---

## 已知缺口（供后续补充）
1. 没有找到并核实 **Campaign spending limit**、**About conversion location**、**广告排期（dayparting）** 的官方帮助页。
2. Motion 创意基准的原始出处（motionapp.com）没有核实，目前只找到 runneth.com 的转载。
3. Meta Blueprint 的具体课程页面没有逐一列出，只核实了入口页。
4. L11 和 L27 缺少 Meta 官方方法论来源，主要依靠通用营销研究。
5. Jon Loomer 的部分旧文（engaged-view、2020 年的学习阶段解读）没有打开；CTC 页面能打开，但页面 `<title>` 异常，正文需要人工确认。
6. 有几个 Meta 学术研究来源只有索引页（如 Gordon et al. 2019），全文被付费墙或 Cloudflare 拦截。
