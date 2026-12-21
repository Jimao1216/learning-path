# Lesson 03 来源目录：六大广告目标与优化事件

- 访问日期：所有来源均为 **2026-12-21**
- 访问方式说明：Meta Business Help Center 页面是 JS 渲染的，普通抓取工具（web_fetch）无法转换正文。我们改用 `curl` 加 `facebookexternalhit/1.1` UA 获取原始 HTML，再从页面内嵌的 `__html` JSON 片段里还原英文正文，所以下面标为「已访问」的官方页面都读过完整正文。Meta for Developers 文档通过 `.md` 版本直接读取。
- 可靠性标签：**官方机制**（Meta 官方帮助中心、开发者文档、Blueprint）/ **行业经验**（从业者、媒体）/ **合理推断**（只拿到搜索摘要，或由多个来源推断）
- 访问状态：✅ 已访问全文；🟡 仅搜索摘要（未打开全文）；❌ INACCESSIBLE

## 一、来源目录表

| ID | 标题 | 发布方 | URL | 状态 | 可靠性 |
|---|---|---|---|---|---|
| L03-S01 | How to choose an ad objective in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/1438417719786914 | ✅ | 官方机制 |
| L03-S02 | Available conversion locations and events by objective in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/2035196646663270 | ✅ | 官方机制 |
| L03-S03 | About performance goals | Meta Business Help Center | https://www.facebook.com/business/help/355670007911605 | ✅ | 官方机制 |
| L03-S04 | Performance goals available by ad objective and conversion location in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/416997652473726 | ✅ | 官方机制 |
| L03-S05 | About ad goals and Meta Ads Manager campaign settings | Meta Business Help Center | https://www.facebook.com/business/help/2513967775738161 | ✅ | 官方机制 |
| L03-S06 | Optimization events（指标定义） | Meta Business Help Center | https://www.facebook.com/business/help/139628083350822 | ✅ | 官方机制 |
| L03-S07 | Differences between conversion optimizations in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/785425122495194 | ✅ | 官方机制 |
| L03-S08 | About performance goals for lead ads | Meta Business Help Center | https://www.facebook.com/business/help/782657799338685 | ✅ | 官方机制 |
| L03-S09 | Set up your CRM for qualified leads | Meta Business Help Center | https://www.facebook.com/business/help/279369167153556 | ✅ | 官方机制 |
| L03-S10 | Conversions API for CRM integration | Meta for Developers | https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration.md/ | ✅ | 官方机制 |
| L03-S11 | Specifications for Meta Pixel standard events | Meta Business Help Center | https://www.facebook.com/business/help/402791146561655 | ✅ | 官方机制 |
| L03-S12 | Best practices for web and app event optimization in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/847716789206621 | ✅ | 官方机制 |
| L03-S13 | Best practices guide: What to do when your ad is predicted to get zero conversions | Meta Business Help Center | https://www.facebook.com/business/help/197634954160445 | ✅ | 官方机制 |
| L03-S14 | About the learning phase for ad sets in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/112167992830700 | ✅ | 官方机制 |
| L03-S15 | About significant edits and the learning phase for Meta ads | Meta Business Help Center | https://www.facebook.com/business/help/316478108955072 | ✅ | 官方机制 |
| L03-S16 | How to edit Facebook and Instagram campaigns in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/2169779963333459 | ✅ | 官方机制 |
| L03-S17 | Transition existing campaigns, ad sets and ads to simplified ad objectives | Meta Business Help Center | https://www.facebook.com/business/help/3665092020444475 | ✅ | 官方机制 |
| L03-S18 | Ad objectives（营销介绍页） | Meta for Business | https://www.facebook.com/business/ads/ad-objectives | ✅（部分正文，目标卡片由 JS 渲染） | 官方机制 |
| L03-S19 | Advantage+ Campaign Experience for Sales, App, and Leads | Meta for Developers | https://developers.facebook.com/documentation/ads-commerce/marketing-api/advantage-campaigns.md/ | ✅（前半部分） | 官方机制 |
| L03-S20 | Selecting campaign objectives and conversion settings（Blueprint 课程） | Meta Blueprint | https://www.facebookblueprint.com/student/path/253165-selecting-objectives-course | 🟡 | 官方机制（仅课程简介，正文需登录未读） |
| L03-S21 | 21 Performance Goals: The Focus of Meta Ads Optimization（2024-02） | Jon Loomer Digital | https://www.jonloomer.com/performance-goals/ | ✅（前半部分） | 行业经验 |
| L03-S22 | Meta Campaign Objectives: Best Practices | Jon Loomer Digital | https://www.jonloomer.com/meta-campaign-objectives-best-practices/ | ✅（前半部分） | 行业经验 |
| L03-S23 | Meta ads campaign objectives and conversion events (2026) | Peachblue | https://peachblue.io/blog/meta-ads-campaign-objectives | ✅（前半部分） | 行业经验 |
| L03-S24 | Meta simplifies Advantage+ campaign setup, adds leads campaigns（2025-02） | Search Engine Land | https://searchengineland.com/meta-advantage-campaign-setup-leads-campaigns-451713 | 🟡 | 行业经验（媒体，仅搜索摘要） |
| L03-S25 | Facebook Lead Ads: How Instant Forms Work（表单类型 More volume / Higher intent） | Relevant Audience | https://www.relevantaudience.com/facebook-ads/facebook-lead-ads-instant-forms-guide/ | 🟡 | 合理推断（转述 Meta 说明，官方原文未打开） |
| L03-S26 | Meta 帮助中心「Instant form 表单类型」官方原文 | Meta Business Help Center | 未找到 URL | ❌ INACCESSIBLE（搜索未定位到官方文章） | — |

---

## 二、逐条摘要

### L03-S01 How to choose an ad objective in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 六个简化目标（simplified objectives）：**Awareness、Traffic、Engagement、Leads、App promotion、Sales**，并逐一给出用途：Awareness 触达最可能记住广告的人；Traffic 把人送到网站、App、Page 等目的地；Engagement 找最可能互动、发消息或在广告/Page 上采取行动的人；Leads 通过消息、电话或注册收集线索；App promotion 获取安装或 App 内行动；Sales 找最可能购买的人。
  - Sales 目标下“也可以优化其他行动，例如加入购物车”。
  - 在 Ad Center、Business Suite、Instagram 中的 ad goals 是“打包好的设置”，会在后台自动设置 campaign objective、conversion location 和 performance goal；Ads Manager 需要自己选这三项。
  - 三项定义：**Campaign objective** = 广告系列整体想要的结果；**Conversion location** = 希望人们在哪里行动；**Performance goal** = Ads Manager 优化投放所针对的具体结果。
  - 旧目标映射：Brand awareness/Reach/Video views/Store traffic → Awareness；Conversions 按转化位置拆到 Engagement、Leads 或 Sales；Messages 按转化位置拆到 Traffic/Engagement/Leads/Sales；Catalog sales → Sales。
- 支持结论：六大目标的官方定义；“目标—位置—性能目标”三层结构；新旧目标对照。

### L03-S02 Available conversion locations and events by objective
- 状态 ✅ ｜ 官方机制
- 要点：
  - 大多数目标要求选择 conversion location，部分位置还要选 conversion event（“告诉我们你希望受众采取的行动”）；并非所有位置都需要事件。
  - **Awareness**：位置为 On your ad，无需事件。**Traffic**：Website、App、Messenger、WhatsApp、Calls、Instagram profile，均无需事件。
  - **Leads**：Website（可选 Complete registration、Contact、Find location、**Lead**、Schedule、Search、Start trial、Submit application、Subscribe、View content）；Website and calls；Website and instant forms（Lead）；Instant forms、Messenger、Instagram、Calls、Instant forms and Messenger、WhatsApp（无需事件）；App。
  - **Sales**：Website（Add payment info、Add to cart、Add to wishlist、Complete registration、Donate、Initiate checkout、**Purchase**、Search、Start trial、Subscribe、View content）；App；Website and app；Website and in-store；Website and calls；Messenger；WhatsApp。
  - **Purchase 只出现在 Sales（及 App promotion 的 App 事件）下；Lead 只出现在 Leads 下**；Complete registration 在 Leads 和 Sales 下都可选。
- 支持结论：每个目标能选哪些位置和事件；Nova Pal 订阅/预购、Nova Arm 网站线索应放在哪个目标下。

### L03-S03 About performance goals
- 状态 ✅ ｜ 官方机制
- 要点：
  - 选择 performance goal 就是告诉投放系统“尽可能高效地拿到这个结果”；它是**系统在广告竞价中为之出价的期望结果**。例如选 Maximize number of link clicks，广告会投给受众中最可能点击的人。
  - 投放系统基于所选 performance goal 用机器学习改进效果；**performance goal 可以与广告目标不同**，例如 Sales 目标下的广告组可以优化 link clicks。
  - 按目标列出全部 performance goal 及其含义（如 Maximize number of leads = 最可能留下联系方式的人；Maximize number of qualified leads = 留资后最可能转化的人；Maximize number of conversions = 最可能在网站上做出特定行动的人）。
  - 不同 performance goal 成本不同（转化通常比落地页浏览贵）；**经验规则：日预算至少为该 performance goal 平均成本的 10 倍**。
- 支持结论：“你优化什么就得到什么”的官方表述；目标 ≠ 优化事件；预算与优化深度的关系。

### L03-S04 Performance goals available by ad objective and conversion location
- 状态 ✅ ｜ 官方机制
- 要点：
  - 目标和转化位置共同决定可选 performance goal。
  - Leads：Website → Maximize number of leads / qualified leads；Website and calls、Website and instant forms → qualified leads；Instant forms → leads / qualified leads；Messenger、Instagram → leads / leads through messaging；WhatsApp → conversations / leads through messaging；Calls → calls。
  - Sales：Website → conversions、value of conversions（另有 landing page views、link clicks、daily unique reach、impressions）；Website and shop 的 conversion goals 只支持 Purchase 和点击归因。
  - Traffic：Website → landing page views、link clicks（另有 daily unique reach、conversations、impressions）。Awareness：reach、impressions、ad recall lift、ThruPlay、2 秒视频观看。
- 支持结论：可选项随目标和位置变化；同一个 performance goal（如 link clicks、impressions）会出现在多个目标中。

### L03-S05 About ad goals and Meta Ads Manager campaign settings
- 状态 ✅ ｜ 官方机制
- 要点：
  - Ad Center、Business Suite、Instagram、WhatsApp Business、Messenger 中的 ad goals 把多个 Ads Manager 设置“打包”为一个选择。
  - 映射示例：Get more website visitors → Traffic/Engagement/Leads/Sales + Website + Link clicks（有 Pixel 时为 Landing page views）；Get more leads → Leads + Instant forms + Leads；Get more website leads → Leads + Website + Conversions；Get more website purchases → Sales + Website + Conversions。
  - 在 Ads Manager 之外创建广告时，ad goal 可能默认为 **Automatic**（Meta 根据 CTA、内容、Page 设置自动挑选）；Ads Manager 中没有 Automatic。
- 支持结论：用 Boost / Business Suite 推广时系统会自动设置目标；为什么“随手 Boost”得到的往往是点击或互动。

### L03-S06 Optimization events（指标定义）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 优化事件在广告组中选择，是**系统在竞价中为之出价的结果，可以与广告系列目标不同**（例：Sales 目标、优化 link clicks）。
  - 选择出价策略时要考虑优化事件，帮助系统学会把广告展示给最可能在转化窗口内完成该事件的人。
  - 建议在上次重大修改后积累约 **50 个优化事件**再评估稳定性。
  - 计数基于所选归因设置。
- 支持结论：优化事件的官方定义；“系统学习信号”的含义。

### L03-S07 Differences between conversion optimizations
- 状态 ✅ ｜ 官方机制
- 要点：
  - 对比 Maximize number of conversions、Maximize value、Conversion leads optimization、Post-conversion optimization 等。
  - **Conversion leads optimization**：面向希望优化线索**质量**的线索广告主；事件源为 **CRM**，**需要 Conversions API**，需共享 lead_id；信号要求“每月超过 250 条线索”；归因为线索产生后 28 天；仅支持 Leads 目标。
  - Maximize number of conversions：信号要求 2 周内超过 100 次转化；支持 Engagement、Leads、Sales、App promotion。
  - Post-conversion optimization（可能尚未开放）：适合 28 天内的长转化周期，需 CRM/线下事件和 Conversions API。
- 支持结论：CRM 质量优化的门槛；“信号量”是官方明确的前提。

### L03-S08 About performance goals for lead ads
- 状态 ✅ ｜ 官方机制
- 要点：
  - 线索广告的 performance goal：**Maximize number of leads**（最可能留资的人，追求数量）、**Maximize number of qualified leads**（留资后最可能转化的人，追求质量）、Maximize number of leads through messaging（逐步推出）、Maximize value of conversions。
  - **Qualified leads 需要 Conversions API for CRM integration，可用于网站表单和 instant forms**。
  - 使用 CRM 集成 + qualified leads 的线索广告，**可能**比 Maximize number of leads 获得更低的“每条优质线索成本”。
  - 价值优化建议：至少 5 个不同价值、近 14 天 100+ 次转化；运行至少 3 周、每周 50+ 次转化；预算覆盖每周 50 次转化。
- 支持结论：数量 vs 质量两种线索优化；qualified leads（旧称 conversion leads）的前提。

### L03-S09 Set up your CRM for qualified leads
- 状态 ✅ ｜ 官方机制
- 要点：
  - Qualified leads 性能目标帮助线索广告触达更高质量的线索；建议连接 CRM，把线索信息发送给 Meta，并选择销售漏斗中的阶段。
  - 可以在 Ads Manager 创建线索广告时（Conversions → Leads 下拉 → Qualified leads）或在 Events Manager（添加数据源 → CRM）开始连接。
  - 需要业务组合；可直接集成 Conversions API 或使用第三方合作伙伴。
  - 学习期间，每次线索状态变化都要上传 CRM 事件。
- 支持结论：Nova Arm 的 CRM 质量优化路径；与 Lesson 01 的 System user 衔接。

### L03-S10 Conversions API for CRM integration（开发者文档）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 把 CRM 中的下游事件通过 Conversions API 回传，与网站 Conversions API 是**独立的集成**。
  - 原文写明：Conversion Leads performance goal **目前只兼容 Facebook/Instagram Lead Ads（Instant Forms）**——与 S08 “也可用于网站表单”的说法不一致。
  - 适配条件：使用 Instant Forms；CRM 中保存 15–17 位 Meta Lead ID；**每月至少 200 条线索**；至少每天上传一次；目标阶段在线索产生后 28 天内发生；目标阶段转化率在 **1%–40%** 之间。
  - 预计时间：集成 + 数据验证 + 漏斗配置 + 2–4 周训练期，总计约 3–4 周见效。
- 支持结论：CRM 质量优化的真实门槛与时间成本；官方文档之间的不一致需提示学员。

### L03-S11 Specifications for Meta Pixel standard events
- 状态 ✅ ｜ 官方机制
- 要点：
  - 标准事件由 Meta 预定义，用于记录转化、**优化转化**和建立受众。
  - **Lead**：提交信息、理解企业之后可能联系他（如提交表单、注册试用）。**CompleteRegistration**：提交信息以换取服务（例：订阅邮件）。**Purchase**：完成购买（如到达感谢/确认页）。
  - **Subscribe** 是开始**付费**订阅；**Schedule** 是预约到店；**StartTrial** 是开始免费试用。
  - PageView 包含在基础代码中。
- 支持结论：Nova Pal 邮箱订阅用 CompleteRegistration（而非 Subscribe）；Nova Arm 预约演示可用 Lead 或 Schedule。

### L03-S12 Best practices for web and app event optimization
- 状态 ✅ ｜ 官方机制
- 要点：
  - 新建或修改的事件最多需要 72 小时才能用于优化，提前几天设置。
  - 选择与 KPI 相关的事件；有合适的标准事件时优先用标准事件；自定义网站事件目前只能在 Sales、Leads、Engagement 中优化。
  - **选择优化量较高的事件**：最好在开始前 2 周内有 100 次以上转化（看 Ads Manager 的归因数据，而不是 Events Manager）。
  - **优化中、深漏斗事件**能带来更好结果；中深漏斗事件通常只有 1%–30% 的用户完成。
- 支持结论：“深度 vs 数量”的官方依据——两条建议同时成立，需要取舍。

### L03-S13 What to do when your ad is predicted to get zero conversions
- 状态 ✅ ｜ 官方机制
- 要点：
  - 最大化转化数时，建议选择**每周至少约 50 次**的转化，系统需要这么多来学习；只计入归因窗口内的转化。
  - 购买是“最稀有的转化类型”；预测为 0 时，可改为更常见的事件，如加购或页面浏览——它们比帖子互动更可能导向购买。
  - Landing page view 比 link click 质量更高（页面加载完成才计数）。
  - 合并相似广告组可避免每个组数据太少（少于每周 50 次）。
- 支持结论：信号量不足时“上移一层”的官方建议；LPV vs link clicks。

### L03-S14 About the learning phase
- 状态 ✅ ｜ 官方机制
- 要点：
  - 学习期：新建或重大修改后，系统探索最佳投放方式；Delivery 列显示 “Learning”。
  - 通常在上次重大修改后**一周内约 50 个结果**时退出学习期。
  - 学习期表现不稳定、CPA 通常更高；结果不足时显示 **Learning limited**。
  - 建议：避免不必要编辑、避免过多广告组、使用现实的预算。
- 支持结论：优化事件太深、预算太少 → Learning limited 的机制。

### L03-S15 About significant edits and the learning phase
- 状态 ✅ ｜ 官方机制
- 要点：
  - 重大修改会让广告组重新进入学习期，包括：任何定向变化、任何创意变化、**任何优化事件变化**、新增广告、暂停 7 天以上、出价策略变化。
  - 预算、出价上限等是否算重大修改取决于幅度。
- 支持结论：频繁切换优化事件的代价。

### L03-S16 How to edit campaigns in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 原文：**You cannot change your published campaign objective**；要更换目标只能停掉并新建广告系列。
  - 广告组发布后**转化位置不能修改**；优化与投放（optimizing for / bid strategy）可以修改。
  - 编辑可能重启学习期或触发重新审核；编辑后无法撤销，也无法区分编辑前后的指标。
- 支持结论：选错目标的代价；练习中“只看草稿、不改在投广告”的理由。

### L03-S17 Transition to simplified ad objectives
- 状态 ✅ ｜ 官方机制
- 要点：
  - 2022 年推出 6 个简化目标；**2024 年 11 个旧目标停用**，可以通过复制/导入迁移到新目标。
  - 原 Traffic 和 App installs（现为 App promotion）功能不变，会自动过渡。
- 支持结论：旧教程中的 Conversions、Reach、Messages 等目标已经不存在。

### L03-S18 Ad objectives（Meta for Business 营销介绍页）
- 状态 ✅（部分正文）｜ 官方机制
- 要点：
  - 竞价系统会在 Facebook、Instagram、Messenger 上寻找更可能做出与目标相关行动的人；你需要通过目标告诉竞价系统你想完成什么。
  - 同一个优化目标可能出现在多个目标下（如视频观看同时在 Awareness 和 Engagement 中），应选择最接近整体营销目标的那个。
  - 各目标卡片内容由 JS 渲染，未能读取。
- 支持结论：“目标告诉系统你想要什么”的官方表述。

### L03-S19 Advantage+ Campaign Experience for Sales, App, and Leads（开发者文档）
- 状态 ✅（前半部分）｜ 官方机制
- 要点：
  - Advantage+ sales / app campaigns 是 Advantage+ shopping campaigns（ASC）与 Advantage+ app campaigns 的更新精简版；从 API v25.0 起不能再用旧方式创建 ASC/AAC。
  - 广告系列同时启用 Advantage+ audience、Advantage+ campaign budget、Advantage+ placements 时，即为 Advantage+ 状态；所有 Sales 和 App promotion 广告系列都可获得此前 ASC/AAC 的 AI 优化。
  - API 中目标名为 OUTCOME_SALES、APP_INSTALLS 等。
- 支持结论：Advantage+ 是“自动化设置”，不是第七个目标；目标与优化事件的选择仍由你决定（具体机制在 Chapter 02/03 展开）。

### L03-S20 Selecting campaign objectives and conversion settings（Blueprint）
- 状态 🟡 ｜ 官方机制（仅课程简介）
- 要点：
  - 课程简介：介绍 Ads Manager 中可用的广告目标，以及与每个目标相关的转化位置、转化事件和 performance goal。
  - 两节：Campaign objectives in Meta Ads Manager（7 分钟）、Conversion settings at the ad set level（13 分钟）。
  - 课程正文需要登录，未读。
- 支持结论：可作为学员的官方延伸学习入口。

### L03-S21 21 Performance Goals（Jon Loomer，2024-02）
- 状态 ✅（前半部分）｜ 行业经验
- 要点：
  - 作者认为 performance goal 是创建广告系列时最被低估的选择；在宽泛定向时代，它也决定系统在你的定向之外找谁。
  - 截至 2024 年 2 月，21 种 performance goal 可以通过 71 种“目标 + 位置”组合选到；**无论从哪个目标走到 Impressions，投放方式都一样**，Sales 目标下选 Impressions 并不会让系统额外追求购买（界面还会给警告）。
  - Conversion Leads（当时名称）只在 Leads + Instant Forms 下可选，适合销售跟进成交、线索量较大的场景。
  - 文章数据为 2024 年，具体组合已有变化（如 qualified leads 现已扩展到网站位置，见 S04、S08）。
- 支持结论：“目标只是入口，优化事件决定投放”的从业者佐证。

### L03-S22 Meta Campaign Objectives: Best Practices（Jon Loomer）
- 状态 ✅（前半部分）｜ 行业经验
- 要点：
  - ODAX（Outcome-Driven Ad Experiences）于 2022 年把目标简化为六个。
  - 目标会改变可选的转化位置和 performance goal，但影响到此为止；不同目标下的同一 performance goal 投放方式相同。
  - Awareness 独有 Reach 与 Ad recall lift；作者对 Traffic 目标持保留态度：link clicks/LPV 只会带来大量点击，需要质量时应优化能反映质量的事件。
- 支持结论：Traffic 目标“好看但不一定有生意”的行业经验。

### L03-S23 Meta ads campaign objectives and conversion events（Peachblue，2026）
- 状态 ✅（前半部分）｜ 行业经验
- 要点：
  - 汇总六大目标、转化位置与常见 performance goal，并给出指向 Meta 帮助中心的原文链接（本课已逐一核对 S02、S04、S05、S13、S16）。
  - 建议：选择你愿意为之付费的结果所对应的目标，再选**发生得足够频繁的最深事件**。
  - Results 列按目标和设置计数：Traffic 广告组的“结果”是点击，购买优化的广告组的“结果”是购买——同一列，含义不同。
- 支持结论：“结果”列口径随优化事件变化；诊断时先看结果到底是什么。

### L03-S24 Meta simplifies Advantage+ campaign setup, adds leads campaigns（Search Engine Land，2025-02）
- 状态 🟡 ｜ 行业经验（媒体，仅搜索摘要）
- 要点：
  - 2025 年 2 月，Meta 宣布精简 Advantage+ 设置，将 AI 优化自动应用于 sales、app、leads 广告系列。
  - 推出 Advantage+ leads campaigns；Meta 称早期测试中每条合格线索成本降低约 10%（Meta 自报数据）。
  - 全文未打开（连接失败）。
- 支持结论：Leads 目标同样被纳入 Advantage+ 体系（仅作背景，细节留到后续课程核实）。

### L03-S25 Facebook Lead Ads: How Instant Forms Work（Relevant Audience）
- 状态 🟡 ｜ 合理推断（转述 Meta 说明）
- 要点：
  - Instant form 有三种类型：More volume（默认，便于快速提交）、Higher intent（增加“企业可能联系你”的提示和确认信息的回顾页）、Rich creative。
  - 转述 Meta：Higher intent 适合每条线索都需要跟进或进一步筛选的情况，且只投放到移动端 Facebook Feed 与 Instagram feed。
  - 多个第三方指南（powerads.group、feedback-studios.com）说法一致，但官方原文未打开。
- 支持结论：Instant forms “量大但质量参差”的取舍（标注为未经官方原文核实）。

### L03-S26 Instant form 表单类型官方原文
- 状态 ❌ INACCESSIBLE
- 要点：
  - 多次搜索未定位到官方帮助中心文章 URL，因此 S25 的内容只能作为转述使用。
