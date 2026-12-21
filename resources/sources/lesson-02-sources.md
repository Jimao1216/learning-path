# Lesson 02 来源目录：Campaign / Ad Set / Ad 三级结构

- 访问日期：所有来源均为 **2026-12-21**
- 访问方式说明：Meta Business Help Center 页面是 JS 渲染的，普通抓取工具（web_fetch）无法转换正文。沿用 L01 的方法：`curl` 加 `facebookexternalhit/1.1` UA 获取原始 HTML，再从页面内嵌的 `__html` JSON 片段里还原英文正文，所以下面标为「已访问」的官方页面都读过完整正文。Meta for Developers 页面直接用 curl 获取静态 HTML。Jon Loomer 页面用 web_fetch 获取（curl 被 Cloudflare 拦截）。
- 可靠性标签：**官方机制**（Meta 官方帮助中心、开发者文档）/ **行业经验**（从业者、媒体）/ **合理推断**（只拿到搜索摘要，或由多个来源推断）
- 访问状态：✅ 已访问全文；🟡 仅搜索摘要（未打开全文）；❌ INACCESSIBLE

## 一、来源目录表

| ID | 标题 | 发布方 | URL | 状态 | 可靠性 |
|---|---|---|---|---|---|
| L02-S01 | About advertising levels in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/621956575422138 | ✅ | 官方机制 |
| L02-S02 | About campaigns, ad sets and ads in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/706063442820839 | ✅ | 官方机制 |
| L02-S03 | How do I create a campaign in Meta Ads Manager? | Meta Business Help Center | https://www.facebook.com/business/help/1658289035439772 | ✅ | 官方机制 |
| L02-S04 | How to create an ad in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/1006187918591258 | ✅ | 官方机制 |
| L02-S05 | How to choose an ad objective in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/1438417719786914 | ✅ | 官方机制 |
| L02-S06 | About ad goals and Meta Ads Manager campaign settings | Meta Business Help Center | https://www.facebook.com/business/help/2513967775738161 | ✅ | 官方机制 |
| L02-S07 | Available conversion locations and events by objective in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/2035196646663270 | ✅ | 官方机制 |
| L02-S08 | About performance goals | Meta Business Help Center | https://www.facebook.com/business/help/355670007911605 | ✅ | 官方机制 |
| L02-S09 | About campaign budgets and ad set budgets | Meta Business Help Center | https://www.facebook.com/business/help/458847204894307 | ✅ | 官方机制 |
| L02-S10 | About Advantage+ campaign budget | Meta Business Help Center | https://www.facebook.com/business/help/153514848493595 | ✅ | 官方机制 |
| L02-S11 | Best practices for Advantage+ campaign budget | Meta Business Help Center | https://www.facebook.com/business/help/2177212182495139 | ✅ | 官方机制 |
| L02-S12 | Choose your budget strategy for Advantage+ campaigns | Meta Business Help Center | https://www.facebook.com/business/help/1602924913861363 | ✅ | 官方机制 |
| L02-S13 | About ad set spend limits with Advantage+ campaign budget | Meta Business Help Center | https://www.facebook.com/business/help/454681230514942 | ✅ | 官方机制 |
| L02-S14 | What turns Advantage+ on and Advantage+ off | Meta Business Help Center | https://www.facebook.com/business/help/906206294602874 | ✅ | 官方机制 |
| L02-S15 | About the Advantage+ campaign experience | Meta Business Help Center | https://www.facebook.com/business/help/1292656978738967 | ✅ | 官方机制 |
| L02-S16 | Create a campaign in the Advantage+ campaign experience | Meta Business Help Center | https://www.facebook.com/business/help/830005979993164 | ✅ | 官方机制 |
| L02-S17 | About Advantage+ leads campaigns | Meta Business Help Center | https://www.facebook.com/business/help/992035952809423 | ✅ | 官方机制 |
| L02-S18 | About Advantage+ sales campaigns | Meta Business Help Center | https://www.facebook.com/business/help/1362234537597370 | ✅ | 官方机制 |
| L02-S19 | Advantage+ Campaign Experience for Sales, App, and Leads（Marketing API，更新于 2026-06-17） | Meta for Developers | https://developers.facebook.com/documentation/ads-commerce/marketing-api/advantage-campaigns | ✅ | 官方机制 |
| L02-S20 | How to choose a Special Ad Category | Meta Business Help Center | https://www.facebook.com/business/help/298000447747885 | ✅ | 官方机制 |
| L02-S21 | About A/B testing for Meta Ads | Meta Business Help Center | https://www.facebook.com/business/help/1738164643098669 | ✅ | 官方机制 |
| L02-S22 | Ways to create an A/B test in Meta Ads Manager and Experiments | Meta Business Help Center | https://www.facebook.com/business/help/1159714227408868 | ✅ | 官方机制 |
| L02-S23 | Best practices for A/B tests in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/290009911394576 | ✅ | 官方机制 |
| L02-S24 | About the learning phase for ad sets in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/112167992830700 | ✅ | 官方机制 |
| L02-S25 | About significant edits and the learning phase for Meta ads | Meta Business Help Center | https://www.facebook.com/business/help/316478108955072 | ✅ | 官方机制 |
| L02-S26 | About learning limited | Meta Business Help Center | https://www.facebook.com/business/help/269269737396981 | ✅ | 官方机制 |
| L02-S27 | Combine ad sets and campaigns in Meta Ads Manager to reduce audience fragmentation | Meta Business Help Center | https://www.facebook.com/business/help/2419480091640105 | ✅ | 官方机制 |
| L02-S28 | About managing ad volume | Meta Business Help Center | https://www.facebook.com/business/help/2720085414702598 | ✅ | 官方机制 |
| L02-S29 | Ad limits per Page | Meta Business Help Center | https://www.facebook.com/business/help/766697140509126 | ✅ | 官方机制 |
| L02-S30 | Campaign, ad set and ad limits per ad account（Error #1487809） | Meta Business Help Center | https://www.facebook.com/business/help/652738434773716 | ✅ | 官方机制 |
| L02-S31 | How to edit Facebook and Instagram campaigns in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/2086707291383992 | ✅ | 官方机制 |
| L02-S32 | How to duplicate ad campaigns in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/209669919072999 | ✅ | 官方机制 |
| L02-S33 | Create a name template in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/461303991271785 | ✅ | 官方机制 |
| L02-S34 | Apply a name template in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/464973704306306 | ✅ | 官方机制 |
| L02-S35 | How to add URL parameters to your ads in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/1016122818401732 | ✅ | 官方机制 |
| L02-S36 | Specifications for dynamic URL parameters in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/2360940870872492 | ✅ | 官方机制 |
| L02-S37 | About scheduling ads | Meta Business Help Center | https://www.facebook.com/business/help/1037425549606837 | ✅ | 官方机制 |
| L02-S38 | How Many Active Ad Sets Should You Have in a Meta Ads Campaign?（2026-06） | Jon Loomer Digital | https://www.jonloomer.com/active-ad-sets-meta-ads-campaign/ | ✅ | 行业经验 |
| L02-S39 | How Many Meta Ads Campaigns Should You Have at Once?（2026-06） | Jon Loomer Digital | https://www.jonloomer.com/how-many-meta-ads-campaigns/ | ✅ | 行业经验 |
| L02-S40 | Should You Duplicate Ad Sets when Scaling? | Jon Loomer Digital | https://www.jonloomer.com/qvt/should-you-duplicate-ad-sets-when-scaling/ | ✅ | 行业经验 |
| L02-S41 | The Learning Phase Is Just a Label（2025-10） | Jon Loomer（Pubcast） | https://pubcast.jonloomer.com/the-learning-phase-is-just-a-label/ | 🟡 | 行业经验（仅搜索摘要） |
| L02-S42 | How do I set up an ad set in Meta Ads Manager? | Meta Business Help Center | https://www.facebook.com/business/help/1532183098580864 | ❌ INACCESSIBLE（该 ID 返回的正文与 S03「创建 campaign」完全相同，未拿到 ad set 专属正文） | — |
| L02-S43 | Advantage+ campaign experience blog post（S19 中引用的 Meta 博客） | Meta | 未找到 URL | ❌ INACCESSIBLE（未定位到原文） | — |

---

## 二、逐条摘要

### L02-S01 About advertising levels in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - Ads Manager 的广告创建分三级：**campaign、ad set、ad**；一个 campaign 含一个或多个 ad set，一个 ad set 含一个或多个 ad。
  - Campaign 层：选择**广告目标（objective）**和**购买类型（buying type，多数用 Auction）**。
  - Ad set 层：定义**受众、版位、预算（日预算/总预算）、排期**；同一 ad set 内所有广告共享这些设置。
  - Ad 层：**广告格式**（单图/视频、轮播、精品栏）、**创意**（图片、视频、文字、标题、链接）、**身份**（代表企业的 Page 与 IG 账号）。
  - 官方示例：一个 Traffic campaign 下按 18–30 / 31–50 岁建两个 ad set 做比较（这是“结构可以用来比较”的示例，不等于官方推荐按年龄拆分）。
- 支持结论：三级各自控制什么；层级包含关系。

### L02-S02 About campaigns, ad sets and ads in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 每条广告都由 campaign、ad set、ad 三部分组成。
  - Campaign 设目标；ad set 设受众、预算、排期、版位，可选设置出价（bid）；ad 是人们看到的创意，包括图片/视频、文字、**行动号召按钮（CTA）**。
  - 一个 campaign 可含多个 ad set，各自有不同受众、排期、预算；一个 ad set 可含多个 ad。
- 支持结论：CTA 属于 ad 层；出价默认在 ad set 层（使用 campaign 预算时见 S12、S25）。

### L02-S03 How do I create a campaign in Meta Ads Manager?
- 状态 ✅ ｜ 官方机制
- 要点：
  - Campaign 层的设置顺序：购买类型 → 目标 → **campaign 名称**（官方示例 "Summer Sale - Website Traffic - June 2026"）→ **预算层级：Campaign budget 或 Ad set budget** → 可选 **A/B test 开关** → **Special Ad Category**。
  - Campaign budget（也叫 Advantage campaign budget）由 Meta 在 ad set 之间自动分配；Ad set budget 让你手动控制每个 ad set 花多少。
  - 发布第一条广告前需要添加支付方式；界面选项会因账户类型、购买类型、目标而不同。
- 支持结论：Campaign 层控制项清单；命名从 campaign 层就开始。

### L02-S04 How to create an ad in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - Ad 层包含：**ad 名称**（官方示例 "Summer Sale - Blue Hero Image - Shop Now CTA"）、**Identity**（Page 与 IG 账号；若 ad set 层已选 Page 则会预选）、Ad setup（新建 / 使用已有帖子 / Creative Hub mockup）、**格式**、**创意**（主文案、标题、描述、**目标网址**）、Advantage+ 创意优化、预览。
  - 2026 年 10 月起逐步调整 Ad creative 区块，新增 "Ad experiences" 区块。
- 支持结论：Ad 层控制项；命名示例；目标网址在 ad 层。

### L02-S05 How to choose an ad objective in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 六个简化目标：Awareness、Traffic、Engagement、Leads、App promotion、Sales，并给出与旧目标的映射。
  - 在 Ads Manager 中需要自己分别选择三项：**Campaign objective**（整体想要的结果）、**Conversion location**（希望人们在哪里行动）、**Performance goal**（Ads Manager 据此优化投放的具体结果）。
  - 旧的 Conversions 目标按转化位置拆到 Engagement / Leads / Sales。
- 支持结论：目标、转化位置、效果目标三者的分层。

### L02-S06 About ad goals and Meta Ads Manager campaign settings
- 状态 ✅ ｜ 官方机制
- 要点：
  - Business Suite / IG 推广里的 "ad goal" 是把 campaign objective、conversion location、performance goal 打包后的简化选项。
  - 在 Ads Manager 中：先在 campaign 层选目标，**到 ad set 层再选 conversion location 和 performance goal**。
  - 映射示例：Get more website leads = Leads + Website + Conversions；Get more leads = Leads + Instant forms + Leads。
- 支持结论：转化位置和效果目标属于 ad set 层。

### L02-S07 Available conversion locations and events by objective in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 多数目标需要选择 conversion location 和 conversion event；不是所有位置都需要事件。
  - Leads 目标的位置包括 Website、Website and calls、Website and instant forms、Instant forms、Messenger、Instagram、Calls、WhatsApp、App 等；Website 可选事件有 Lead、Complete registration、Schedule、Submit application、Subscribe 等。
  - Sales 目标的位置包括 Website、App、Website and app、Website and in-store、Messenger、WhatsApp 等；Website 事件包括 Purchase、Add to cart、Initiate checkout、Complete registration 等。
- 支持结论：Nova Arm（Leads + Website/Instant forms）与 Nova Pal（Sales + Website + Purchase）的设置组合。

### L02-S08 About performance goals
- 状态 ✅ ｜ 官方机制
- 要点：
  - **Performance goal 在 ad set 层选择**，是投放系统在竞价中“为你争取”的结果。
  - ad set 的 performance goal 可以与 campaign 目标不同（例：Sales 目标下优化链接点击）。
  - Leads 目标下有 Maximize number of leads、**Maximize number of qualified leads**（优化为更可能转化的线索）、conversions 等；Sales 下有 Maximize number / value of conversions 等。
  - 官方建议日预算**至少为 performance goal 平均成本的 10 倍**（例：点击 $5 → 日预算 ≥ $50）。
- 支持结论：效果目标属于 ad set；预算与优化事件成本的关系。

### L02-S09 About campaign budgets and ad set budgets
- 状态 ✅ ｜ 官方机制
- 要点：
  - 三种预算方式：**Advantage+ campaign budget**（也叫 Campaign budget / Budget with Advantage+ on）、**ad set budget sharing**、**ad set budgets**。
  - Campaign budget：一个总预算实时流向机会最好的 ad set；适合“按 campaign 衡量结果、各 ad set 价值相同”的情况；可为每个 ad set 设最低/最高花费限制。
  - Ad set budget：适合需要控制每个 ad set 花费、ad set 价值差异大、受众规模差异大、混用不同优化目标或出价策略的情况。
  - Ad set budget sharing：不用 campaign 预算时，最多可把 **20%** 日预算与其他 ad set 共享。
- 支持结论：预算放在哪一层是可选的；各自适用场景。

### L02-S10 About Advantage+ campaign budget
- 状态 ✅ ｜ 官方机制
- 要点：
  - 最适合**至少 2 个 ad set** 的 campaign。
  - 设一个总预算（日或总预算），实时分配到机会最好的 ad set；**不会平均分**，可能大部分花在一个 ad set 上。
  - 因此应该**在 campaign 层分析结果**，而不是逐个 ad set 比较。
- 支持结论：用 campaign 预算后“某个 ad set 没花钱”不一定是问题。

### L02-S11 Best practices for Advantage+ campaign budget
- 状态 ✅ ｜ 官方机制
- 要点：
  - 每个 campaign **不要超过 70 个 ad set**；ad set 和 ad 越多，可能在学习期停留越久。
  - 新增 ad set 尽量批量添加，每加一个活跃 ad set 约需 2 小时重新调整。
  - 不要手动暂停/开启 ad set，不要暂停低投放的 ad set；尽量少用或不用 ad set 花费限制。
  - 受众规模差异大时，大受众的 ad set 通常会拿到更多预算；在 campaign 层看总优化事件数和平均成本。
- 支持结论：campaign 预算下的结构与操作原则。

### L02-S12 Choose your budget strategy for Advantage+ campaigns
- 状态 ✅ ｜ 官方机制
- 要点：
  - 使用 Sales、App promotion、Leads 目标时，在 **campaign 层**选择 Budget strategy：campaign budget 或 ad set budget。
  - **只有 1 个 ad set 的 campaign，用 campaign 预算与用 ad set 预算效果相同。**
  - Ad set budget 允许多个 ad set 使用不同出价策略或预算排期。
  - 有多个 ad set 且不用 campaign 预算时，Budget 区块显示 Advantage+ off。
- 支持结论：出价策略随预算层级走；单 ad set 时两种预算等价。

### L02-S13 About ad set spend limits with Advantage+ campaign budget
- 状态 ✅ ｜ 官方机制
- 要点：
  - 使用 campaign 预算时，可为 ad set 设最低/最高花费限制，但官方建议**尽量少用**，因为会削弱预算流向最佳机会的能力。
  - 最高花费限制按周（周日到周六）管理；最低花费限制是目标范围，不是保证。
  - 不建议同时设置最低和最高限制。
- 支持结论：“既想用 campaign 预算又想控制某个 ad set”的折中工具及其代价。

### L02-S14 What turns Advantage+ on and Advantage+ off
- 状态 ✅ ｜ 官方机制
- 要点：
  - 多数 campaign 现在默认从推荐设置（Advantage+ campaign setup）开始；把 Budget、Audience、Placements 收得太窄会显示 Advantage+ off。
  - Budget：选择 campaign budget（单个或多个 ad set）或使用可选花费限制 → on；**多个 ad set 且不用 campaign budget → off**。
  - Audience：使用建议（suggestions）→ on；取消 "Use as a suggestion" 并进一步限制 → 通常 off；把最低年龄提到 25 以内或排除自定义受众不会关闭。
  - Placements：使用 Advantage+ placements → on；任何 ad set 排除版位或排除移动/桌面设备 → off。账户层控制不影响 Advantage+ 状态。
- 支持结论：结构选择（多个 ad set + ad set 预算）会直接改变 Advantage+ 状态。

### L02-S15 About the Advantage+ campaign experience
- 状态 ✅ ｜ 官方机制
- 要点：
  - 选择 **Sales、App promotion 或 Leads** 目标时会看到 Advantage+ 设置。
  - 手动 campaign 的功能仍全部可用；即使显示 Advantage+ off，选择最宽的受众设置等仍可受益。
  - 社会议题/选举/政治和医药类 campaign 可能无法使用全部 Advantage+ 功能。
- 支持结论：Advantage+ 是 campaign 的“状态”，不是另一种账户结构。

### L02-S16 Create a campaign in the Advantage+ campaign experience
- 状态 ✅ ｜ 官方机制
- 要点：
  - 选 Sales / App promotion / Leads 后右上角 Advantage+ 默认 On；可能看到 campaign score。
  - Budget：campaign budget（单个或多个 ad set）保持 on；多个 ad set 不用 campaign budget 则 off。
  - 原 Advantage+ sales 的 "Existing customer budget cap" 已不可用，可手动实现。
  - 排除版位时可选 "Allow limited spend to excluded placements"，每个被排除版位最多花 5% 预算。
- 支持结论：2025–2026 年的新建流程与 Advantage+ 三个杠杆。

### L02-S17 About Advantage+ leads campaigns
- 状态 ✅ ｜ 官方机制
- 要点：
  - 可能尚未对所有账户开放。Advantage+ on 时默认应用 Advantage+ campaign budget、Advantage+ audience、Advantage+ placements。
  - Meta 称早期测试中 Advantage+ on 的线索 campaign 平均单线索成本低 14%、单合格线索成本低 10%（Meta 自报数据）。
  - 不需要跑大量不同定向和创意的 campaign；仍可使用 instant form、website、calls、click to message 等全部转化位置和效果目标。手动选版位或设 ad set 预算会关闭 Advantage+。
- 支持结论：Nova Arm 的简化结构有官方方案可用。

### L02-S18 About Advantage+ sales campaigns
- 状态 ✅ ｜ 官方机制
- 要点：
  - Sales 目标下同时使用 Advantage+ audience、placements、budget 即为 Advantage+ sales campaign。
  - Meta 称平均单次转化成本改善 9%（Meta 自报数据）。
  - 最佳实践：连接第一方数据、提供多样化创意、用价值工具、建立受众细分（audience segments）以便按新/互动/现有客户拆分报表。
- 支持结论：Nova Pal 的 Sales 结构起点。

### L02-S19 Advantage+ Campaign Experience for Sales, App, and Leads（Marketing API）
- 状态 ✅ ｜ 官方机制
- 要点：
  - Advantage+ sales / app campaign 是 Advantage+ shopping campaign（ASC）和 Advantage+ app campaign（AAC）的更新版；从 API v25.0 起不能再用旧的 smart_promotion_type 创建 ASC/AAC。
  - 只有 **budget、audience、placement 三个状态都为 ENABLED**，campaign 的 advantage_state 才是 ADVANTAGE_PLUS_SALES / APP / LEADS；预算必须设在 campaign 层。
  - 新结构可使用手动 campaign 的更多功能（如更多转化位置），并且**一个 campaign 可以有多个 ad set**。
  - 迁移或“复制并迁移” ASC/AAC 会让 campaign 重新进入学习期，没有绕开办法；使用 existing_customer_budget_percentage 的 ASC 只能在 Ads Manager 中通过“Duplicate Campaign”迁移。
- 支持结论：ASC 已被合并进 Advantage+ sales；旧教程里“ASC 只能有一个 ad set”的结构已过时。

### L02-S20 How to choose a Special Ad Category
- 状态 ✅ ｜ 官方机制
- 要点：
  - 创建 campaign 时**必须声明**是否属于 Special Ad Category：金融产品与服务、就业、住房、社会议题/选举/政治。
  - 2025-01-21 起，美国相关的金融产品与服务广告必须使用该类别；类别会限制受众选项（年龄、性别、邮编、排除、相似受众等）。
  - 欧盟因 TTPA 法规，不能创建或编辑社会议题/选举/政治广告。
- 支持结论：SAC 在 campaign 层；Nova 招聘广告属于 Employment。

### L02-S21 About A/B testing for Meta Ads
- 状态 ✅ ｜ 官方机制
- 要点：
  - A/B 测试通过改变一个变量比较两种策略，每个版本展示给不同人群，确保没人同时看到两版。
  - 可复制已有 campaign / ad set / ad 并改一个变量，或比较两个已有 campaign / ad set；两版应使用相同预算。
  - 官方**不推荐**用手动开关 ad set / campaign 的“非正式测试”，会导致投放低效、受众重叠、结果不可靠。
- 支持结论：“用多个 ad set 拆兴趣来测试”不是正规测试。

### L02-S22 Ways to create an A/B test in Meta Ads Manager and Experiments
- 状态 ✅ ｜ 官方机制
- 要点：
  - 推荐用 Ads Manager 工具栏的 A/B test 按钮，以已有 campaign 或 ad set 为模板。
  - 也可在 Experiments 工具、新建 campaign 时（可能不可用）、复制 campaign/ad set/ad 时创建。
  - 已在其他测试中的 campaign / ad set 不能用于新测试；结果都在 Experiments 中查看。
- 支持结论：A/B 测试是 campaign 层/工具层的功能。

### L02-S23 Best practices for A/B tests in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 每次只测一个变量；先写出可衡量的假设。
  - 受众要足够大，且测试期间不要被其他 campaign 同时使用。
  - 至少跑 7 天，最长 30 天；转化周期长于 7 天的业务应延长（如 10 天）；预算要足以产出足够结果。
- 支持结论：ToB 长周期业务的测试设计提醒。

### L02-S24 About the learning phase for ad sets in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 学习期按 **ad set** 计算：新建 ad / ad set 或重大修改后进入学习期，Delivery 列显示 "Learning"。
  - 通常在最后一次重大修改后的一周内获得**约 50 个结果**后退出学习期；Shops ads 另有标准（网站 17 次购买 + Meta 内 5 次）。
  - 最佳实践：学习期内避免修改；**避免大量 ad 和 ad set**（合并相似 ad set 也就合并了学习）；使用现实的预算。
  - 不应试图完全避免学习期，测试新创意仍然重要。
- 支持结论：信号量阈值 = 每个 ad set 约 50 / 7 天（SignalSim 的阈值依据）。

### L02-S25 About significant edits and the learning phase for Meta ads
- 状态 ✅ ｜ 官方机制
- 要点：
  - 重大修改（重新进入学习期）：任何定向修改、创意修改、优化事件修改、**在 ad set 中新增 ad**、ad set 暂停 7 天及以上后再开启、出价策略修改。
  - 视幅度而定：ad set 花费限制、出价/成本目标/ROAS 目标金额、预算金额（$100→$101 不太会，$100→$1000 可能会）。
  - 使用 Advantage+ campaign budget 时：切换 campaign 出价策略或调整 campaign 预算可能让多个 ad set 重新学习；预算在 ad set 间流动**不会**触发重新学习；在一个 ad set 层的修改不会让同 campaign 其他 ad set 重新学习；新增 ad set 也不会。
- 支持结论：哪些结构操作会“重置学习”。

### L02-S26 About learning limited
- 状态 ✅ ｜ 官方机制
- 要点：
  - ad set 不太可能在最后一次重大修改后一周内获得约 50 个优化事件时，显示 **Learning limited**；这不是惩罚，而是“当前设置下预算花得不够有效”。
  - 常见原因：受众小、预算低、出价/成本控制低、**拍卖重叠高**、优化事件太少见、同时跑太多广告。
  - 解决：**合并 ad set 和 campaign**、扩大受众、提高预算或出价、换成更常发生的优化事件。
- 支持结论：碎片化 → Learning limited 的官方因果链。

### L02-S27 Combine ad sets and campaigns in Meta Ads Manager to reduce audience fragmentation
- 状态 ✅ ｜ 官方机制
- 要点：
  - 官方示例：同目标、同创意的 3 个 ad set 分别定向“狗”“狗玩具”“狗项圈”兴趣，会把受众拆散、降低效果；合并成一个更宽的 ad set 可以改善表现。
  - ad set 太多时每个获得的学习机会更少，在学习期停留更久、花更多钱才能优化。
  - 想看细分人群数据时，用报表 **breakdowns**（年龄、性别、国家、地区等），而不是为了报表拆 ad set；可以设置自动规则在检测到碎片化时合并。
- 支持结论：合并 vs 碎片化的官方立场；“一兴趣一 ad set”的反例。

### L02-S28 About managing ad volume
- 状态 ✅ ｜ 官方机制
- 要点：
  - 广告每展示一次，系统就多学一点；同时跑太多广告时，每条广告投放更少，退出学习期的更少，**太多广告可能导致更差的效果**。
  - 合并 ad set；小地区合并成大地区；不要为不同版位建不同 ad set（用 Advantage+ placements + 素材定制）；不要为不同语言建不同 ad set（一个 ad set 设多语言）。
  - 每个 ad set 少放几条 ad，但保持素材多样：**一条 ad 最多可包含 10 个创意素材**；用 multiple text optimization、dynamic creative 在一条 ad 内测试变体。
- 支持结论：广告数量的官方指导（未给出“每个 ad set 放几条”的固定数字）。

### L02-S29 Ad limits per Page
- 状态 ✅ ｜ 官方机制
- 要点：
  - 每个 Page 对“投放中或审核中”的广告数有上限：最高月花费 < $100K 为 250 条，< $1M 为 1,000，< $10M 为 5,000，≥ $10M 为 20,000。
  - 上限按 Page 计算，与使用该 Page 的广告账户、企业、人员无关；超限后不能发布新广告或编辑。
  - 为绕开上限创建更多 Page 会让多个 Page 在拍卖中互相竞争、拆散学习。
- 支持结论：广告量过多的硬约束；拆分会拆散学习。

### L02-S30 Campaign, ad set and ad limits per ad account
- 状态 ✅ ｜ 官方机制
- 要点：
  - 普通广告账户：**每个 ad set 最多 50 条 ad**；最多 5,000 个 ad set、5,000 个 campaign、5,000 条 ad（其中最多 1,000 条可用 dynamic creative）。
  - 有 Meta 客户经理的广告主：ad set 10,000、campaign 10,000、ad 50,000，每个 ad set 仍为 50 条 ad。
  - 上限同时计算活跃和非活跃对象；删除后会被归档，归档后不能编辑、复制或恢复。
- 支持结论：50 条/ad set 是系统上限，不是推荐数量。

### L02-S31 How to edit Facebook and Instagram campaigns in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 修改发布后会替换旧版本，**不能撤销**，也无法区分修改前后的数据。
  - **已发布 campaign 的目标不能修改**；**已发布 ad set 的 conversion location 不能修改**——要改只能新建。
  - Campaign 层可改：名称、花费上限、是否用 campaign 预算（开启需 campaign 及其所有 ad set 已发布，关闭后需等 2 小时才能再切换）。Ad set 层可改：预算与排期、受众、优化与出价、版位。Ad 层可改：名称、Page（Awareness 目标下不能改）、媒体。
- 支持结论：结构中“发布后就锁定”的决定；先想清楚再搭。

### L02-S32 How to duplicate ad campaigns in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 可复制 campaign、ad set、ad 到原 campaign、已有 campaign 或新 campaign，可选复制份数，可选保留原广告的互动（reactions、comments、shares）。
  - 复制的 Advantage+ campaign 会保持 Advantage+ 设置开启；以前手动设置的 campaign 复制后也会开启 Advantage+ 设置。
  - 剪贴板仅限一个广告账户、一个浏览器窗口；复制后的对象需要重新审核。
- 支持结论：复制是“建新对象”，新对象从头开始学习（结合 S24 的推断）。

### L02-S33 Create a name template in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 每个广告账户每一层（campaign、ad set、ad）**只支持一个**名称模板；修改模板只影响之后新建的对象。
  - 模板字段三类：**Campaign fields**（如目标、广告格式，随设置自动填充）、**Open text field**（手填）、**Custom field**（自建下拉列表）。
  - 需要选择字段分隔符和条目分隔符，两者必须不同。
- 支持结论：命名规范可以用官方工具固化。

### L02-S34 Apply a name template in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 新建或编辑 campaign / ad set / ad 时，在名称字段打开 Template 开关，会根据已有模板生成名称。
  - 可选择下拉选项、填写文本字段，并预览结果。
- 支持结论：练习任务的“只看不改”入口。

### L02-S35 How to add URL parameters to your ads in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - URL 参数在 **ad 层的 Tracking** 区块添加（URL parameters 字段或 Build a URL parameter）；需要网站分析工具查看结果。
  - Ads Manager 中的参数会覆盖其他地方设置的同名参数；参数只作用于点击广告后到达的第一个页面。
  - 2024-01-01 起，Meta 可能自动给广告流量添加 source、medium=paid、ad/campaign/adset ID 等参数。
- 支持结论：UTM/追踪属于 ad 层。

### L02-S36 Specifications for dynamic URL parameters in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 动态参数：{{ad.id}}、{{adset.id}}、{{campaign.id}}、{{ad.name}}、{{adset.name}}、{{campaign.name}}、{{placement}}、{{site_source_name}} 等。
  - **基于名称的参数取广告首次发布时的名称**；之后改名，参数仍是旧名称。
  - 发布后修改 URL 参数**可能让 ad set 重新进入学习期**。官方示例：utm_campaign={{campaign.name}}&utm_content={{ad.name}}。
- 支持结论：命名规范直接决定 GA4/CRM 里能看到什么；名字要在发布前定好。

### L02-S37 About scheduling ads
- 状态 ✅ ｜ 官方机制
- 要点：
  - 可以控制广告投放的日期和时间；广告通过审核（通常 24 小时内）后才开始投放。
  - 可以提前创建后关闭再开启，或在 **ad set 创建时设置排期**。
  - 系统只在排期内投放，但个别用户可能在排期外才看到。
- 支持结论：排期属于 ad set 层。

### L02-S38 How Many Active Ad Sets Should You Have in a Meta Ads Campaign?
- 状态 ✅ ｜ 行业经验
- 要点：
  - 原则上，每日 $100 给一个 ad set 比拆给五个 ad set 更高效；每多一个 ad set 就稀释预算，并可能造成拍卖重叠或受众碎片化。
  - 能拆多少 ad set 取决于 **预算 → 效果目标 → 预期 CPA**；以“每个 ad set 每周约 50 个优化事件”为经验线，高 CPA 的专业服务尤其不该拆。
  - 按详细定向/相似受众拆 ad set 多半没有意义：这些输入现在多是“建议”，各 ad set 实际能触达同一批人；按地区、再营销 vs 拉新、高广告量（受 50 条/ad set 上限）拆分是可能的例外；开启 Advantage+ campaign budget 时拆分的影响较小。
- 支持结论：行业经验——结构跟着“预算/CPA”走，以合并为默认。

### L02-S39 How Many Meta Ads Campaigns Should You Have at Once?
- 状态 ✅ ｜ 行业经验
- 要点：
  - 最高效的起点是**一个 campaign** 聚焦一个首要业务目标；多建 campaign 必须有明确的例外理由。
  - 先确定总预算和首要目标的平均优化成本；以“每周 50 个优化动作”为经验线判断能否支撑。
  - 次要目标（流量、互动、认知）往往质量差，只有首要目标已吃饱预算后再考虑；业务硬性要求（如既要营收又要线索）可能迫使拆分。
- 支持结论：campaign 数量的行业经验框架。

### L02-S40 Should You Duplicate Ad Sets when Scaling?
- 状态 ✅ ｜ 行业经验
- 要点：
  - 常见做法：复制表现好的 ad set 并提高复制版预算，理由是“不重置原 ad set 的学习”。
  - 风险：定向和优化相同的 ad set 会造成拍卖重叠；Meta 现在允许较大幅度加预算而不重新学习。
  - 作者本人不靠复制扩量，而是直接（必要时缓慢）提高有效 ad set 的预算；承认“没有绝对”。
- 支持结论：“复制来重置/扩量”是有争议的经验做法，不是官方推荐。

### L02-S41 The Learning Phase Is Just a Label
- 状态 🟡 ｜ 行业经验（仅搜索摘要）
- 要点：
  - 作者观察到：按官方文档，新增 ad 应该触发重新学习，但他的一次实测并没有触发。
  - 认为 "Learning" 只是标签，算法一直在学习；"50 个事件/7 天"最初是硬规则，现在更像经验基准。
  - 表现好的 ad set 可以较大幅度提高预算而不重新学习。
- 支持结论：学习期阈值是“约数”，不要神化；仅作争议点说明。

### L02-S42 How do I set up an ad set in Meta Ads Manager?
- 状态 ❌ INACCESSIBLE
- 要点：
  - 该 ID 抓取到的正文与 S03（创建 campaign）完全相同，可能是帮助中心的跳转或缓存问题。
  - ad set 层的控制项改用 S01、S02、S06、S08、S37 核实。

### L02-S43 Advantage+ campaign experience blog post
- 状态 ❌ INACCESSIBLE
- 要点：
  - S19 引用了 Meta 关于 Advantage+ campaign experience 的博客，但未能定位到原文 URL。
  - 相关事实以 S15、S16、S19 为准。
