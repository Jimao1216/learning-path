# Lesson 04 来源目录：广告竞价与流量分配机制

- 访问日期：所有来源均为 **2026-12-21**
- 访问方式说明：Meta Business Help Center 页面是 JS 渲染的，普通抓取工具（web_fetch）无法转换正文。我们改用 `curl` 加 `facebookexternalhit/1.1` UA 获取原始 HTML，再从页面内嵌的 `__html` JSON 片段里还原英文正文，所以下面标为「已访问」的官方页面都读过完整正文。Meta for Business 新闻页、Engineering at Meta、Meta for Developers 文档用 curl 直接读取正文；Jon Loomer 博客用 web_fetch 读取全文（curl 被 Cloudflare 拦截）。
- 可靠性标签：**官方机制**（Meta 官方帮助中心、开发者文档、官方新闻与工程博客）/ **行业经验**（从业者、媒体）/ **合理推断**（只拿到搜索摘要，或由多个来源推断）
- 访问状态：✅ 已访问全文；🟡 仅搜索摘要（未打开全文）；❌ INACCESSIBLE

## 一、来源目录表

| ID | 标题 | 发布方 | URL | 状态 | 可靠性 |
|---|---|---|---|---|---|
| L04-S01 | About ad auctions | Meta Business Help Center | https://www.facebook.com/business/help/430291176997542 | ✅ | 官方机制 |
| L04-S02 | About ad delivery | Meta Business Help Center | https://www.facebook.com/business/help/1000688343301256 | ✅ | 官方机制 |
| L04-S03 | About pacing | Meta Business Help Center | https://www.facebook.com/business/help/1754368491258883 | ✅ | 官方机制 |
| L04-S04 | About bid and budget pacing | Meta Business Help Center | https://www.facebook.com/business/help/571961726580148 | ✅ | 官方机制 |
| L04-S05 | Pacing and Scheduling（Marketing API） | Meta for Developers | https://developers.facebook.com/documentation/ads-commerce/marketing-api/bidding/overview/pacing-and-scheduling | ✅ | 官方机制 |
| L04-S06 | About ad quality for Meta ads | Meta Business Help Center | https://www.facebook.com/business/help/423781975167984 | ✅ | 官方机制 |
| L04-S07 | Best practices to improve Meta ad quality and performance | Meta Business Help Center | https://www.facebook.com/business/help/1767120243598011 | ✅ | 官方机制 |
| L04-S08 | About ad relevance diagnostics | Meta Business Help Center | https://www.facebook.com/business/help/403110480493160 | ✅ | 官方机制 |
| L04-S09 | How to use ad relevance diagnostics | Meta Business Help Center | https://www.facebook.com/business/help/436113280262012 | ✅ | 官方机制 |
| L04-S10 | Understand auction overlap | Meta Business Help Center | https://www.facebook.com/business/help/537699989762051 | ✅ | 官方机制 |
| L04-S11 | About budgets in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/214319341922580 | ✅ | 官方机制 |
| L04-S12 | Understand fluctuations in ad performance | Meta Business Help Center | https://www.facebook.com/business/help/1364841787225722 | ✅ | 官方机制 |
| L04-S13 | Troubleshoot ad performance: Your costs are too high | Meta Business Help Center | https://www.facebook.com/business/help/2727273724224874 | ✅ | 官方机制 |
| L04-S14 | About the "breakdown effect" when advertising on our system | Meta Business Help Center | https://www.facebook.com/business/help/770303663944673 | ✅ | 官方机制 |
| L04-S15 | About bid strategies | Meta Business Help Center | https://www.facebook.com/business/help/1619591734742116 | ✅ | 官方机制 |
| L04-S16 | About cost and bid controls | Meta Business Help Center | https://www.facebook.com/business/help/491846184627504 | ✅ | 官方机制 |
| L04-S17 | How Meta's Ads System Matches Your Ad to the Right Person at the Right Time（2026-10-28） | Meta for Business News | https://www.facebook.com/business/news/how-metas-ads-system-matches-your-ad-to-the-right-person | ✅ | 官方机制 |
| L04-S18 | Good Questions, Real Answers: How Does Facebook Use Machine Learning to Deliver Ads?（2020-06-11） | Meta for Business News | https://www.facebook.com/business/news/good-questions-real-answers-how-does-facebook-use-machine-learning-to-deliver-ads | ✅ | 官方机制（2020 年旧文，公式写法以此为出处） |
| L04-S19 | Meta Andromeda: next-gen personalized ads retrieval engine（2024-12-02） | Engineering at Meta | https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/ | ✅ | 官方机制 |
| L04-S20 | How the Meta delivery system works using Advantage+ placements | Meta Business Help Center | https://www.facebook.com/business/help/965529646866485 | ✅ | 官方机制 |
| L04-S21 | Troubleshoot ad delivery in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/236201204528536 | ✅ | 官方机制 |
| L04-S22 | About managing ad volume | Meta Business Help Center | https://www.facebook.com/business/help/2720085414702598 | ✅ | 官方机制 |
| L04-S23 | Billing Events（Marketing API） | Meta for Developers | https://developers.facebook.com/documentation/ads-commerce/marketing-api/bidding/overview/billing-events.md/ | ✅ | 官方机制 |
| L04-S24 | Meta Ads Performance and the Impact of CPM | Jon Loomer Digital | https://www.jonloomer.com/meta-ads-performance-cpm/ | ✅ | 行业经验 |
| L04-S25 | The Holidays and the Seasonality of Facebook Ads CPM | Jon Loomer Digital | https://www.jonloomer.com/holidays-facebook-ads-cpm/ | ✅ | 行业经验 |
| L04-S26 | CPC, CPM and oCPM Bidding（早年文章） | Jon Loomer Digital | https://www.jonloomer.com/cpc-cpm-and-ocpm-bidding/ | 🟡 | 行业经验（已过时，仅作“旧说法”示例） |
| L04-S27 | Meta Ads Auction（“出价 × 行动率 × 质量”写法） | Digital Codex / Clarigital | https://www.clarigital.com/codex/paid-advertising/facebook-instagram/meta-ads-auction/ | 🟡 | 合理推断（第三方转述，公式写法与 Meta 原文不符） |
| L04-S28 | Meta 关于“实际扣费如何计算”的官方规则（如二价/VCG） | Meta | 未找到 URL | ❌ INACCESSIBLE（Meta 未公开；多次搜索未找到官方说明） | — |

---

## 二、逐条摘要

### L04-S01 About ad auctions（本课核心来源）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 每次有机会给某人展示广告，都会进行一次竞价；Meta 技术家族每天发生数十亿次竞价。
  - 能参加竞价的，是“目标受众包含此人”的广告；一个人可以同时落在多个广告主的受众里。
  - 赢家是 **total value 最高** 的广告，且受 **price floor（底价）** 约束，底价可能影响是否展示及支付价格。原文：“The total value is a **combination of 3 major factors**”：Bid、Estimated action rates、Ad quality。
  - Estimated action rates = 估计此人对此广告产生互动/转化的概率；原文特别注明 clickbait 和 engagement bait 不会提升广告表现。
  - Ad quality 来自多种来源，包括观看或隐藏广告的人的反馈，以及对低质量特征（隐瞒信息、耸动语言、诱导互动）的评估。
  - “Together, estimated action rates and ad quality measure **ad relevance**”，因此更相关的广告可以击败出价更高的广告。
  - Meta 可能基于你和广告账户的数据做“竞价调整”（提升质量与相关性、测试广告产品、优化竞价、合规、区域成本、执行政策等），但**这些调整不会让我们向你收取超过你出价的费用**（“will not cause us to charge you more than your bid”）。页面**没有**说明二价或其他具体扣费公式。
- 支持结论：总价值三要素；最高出价不一定赢；扣费上限 = 出价；扣费规则未公开。

### L04-S02 About ad delivery
- 状态 ✅ ｜ 官方机制
- 要点：
  - 投放系统用 **ad auction + machine learning** 决定在何时、何处、给谁展示广告。
  - 竞价考虑对每条广告相关性的预测，“ads with higher relevance can win ad auctions at lower costs”。
  - 相关性预测估计此人认为广告高质量并采取广告主期望行动的可能性。
  - 投放以“最小化每个优化事件成本”为目标；广告展示越多，预测越准（学习阶段）。同一广告组/账户内多条广告时，对某人展示最可能以最低成本拿到优化事件的那一条。
- 支持结论：相关性高 → 成本低；系统用对未来表现的预测（而非历史平均）决定下一步投放。

### L04-S03 About pacing
- 状态 ✅ ｜ 官方机制
- 要点：
  - Pacing 帮助在广告组排期内**均匀花费**预算，同时帮助满足出价策略的成本目标；可理解为“预算与出价策略的交集”。
  - 两个方面协同工作：**budget pacing** 与 **bid pacing**。
  - 官方例子：总预算 + 最低成本策略跑一周，开头恰逢竞争加剧、机会更贵；若不 pacing，可能几天就把预算花在昂贵结果上；pacing 会留预算给本周后段更便宜的机会。
- 支持结论：为什么预算不会一上线就被花光；为什么竞争加剧时系统会“收着花”。

### L04-S04 About bid and budget pacing
- 状态 ✅ ｜ 官方机制
- 要点：
  - Meta 按你的出价策略替你出价；pacing = **逐次竞价地调高或调低出价，或决定进入哪些竞价、跳过哪些**。
  - Budget pacing 与 bid pacing 实际上是一个过程：根据广告组**剩余预算和剩余时间**调整出价或参加哪些竞价。
  - 若有很多符合出价策略成本的优化机会，可能多花；若很少，可能少花。
- 支持结论：花费随“机会多少”上下浮动是设计使然。

### L04-S05 Pacing and Scheduling（Marketing API）
- 状态 ✅ ｜ 官方机制
- 要点：
  - Standard pacing（默认）：Meta 让广告进入所有相关竞价，并**在一天内调整出价**，使投放平滑。
  - Accelerated delivery（`no_pacing`）移除 pacing 调整，以最高出价进入所有符合条件的竞价，预算可能在当天结束前耗尽；适合限时促销、直播事件、节日等。出价太低或定向太窄导致的少投，加速投放也帮不了。
  - 使用 CBO（Advantage+ campaign budget）时 budget pacing 在 Campaign 层，否则在广告组层。
  - 改预算后系统需要时间学习新的最优出价，不应频繁改出价和预算（文档建议每天最多 2–3 次、尽量在早些时候）。
  - 广告排期（day parting）只能配合总预算使用；排期按受众时区执行。
  - 投放不足的常见原因：出价太低或受众太窄；竞争激烈的受众可能需要高于建议区间出价。
- 支持结论：pacing 层级；频繁改预算的代价；“竞争激烈受众”需要更高出价。

### L04-S06 About ad quality for Meta ads
- 状态 ✅ ｜ 官方机制
- 要点：
  - 高质量广告在竞价中表现更好；**质量排名较低的广告往往成本更高**，可能减少分发和结果。
  - 广告质量由多种来源分析得出：观看或隐藏广告的人的反馈，以及对低质量特征与做法的评估。
  - 若反复发布违规或低质量广告、或未完成广告主验证，系统可能把该 Page、域名、广告账户或关联实体的**所有广告**视为较低质量。
  - 可在 Business Support Home 查看现有广告的质量问题；可用 ad relevance diagnostics 中的 quality ranking 衡量相对质量。
- 支持结论：质量影响成本；低质量会“连坐”到账户层。

### L04-S07 Best practices to improve Meta ad quality and performance
- 状态 ✅ ｜ 官方机制
- 要点：
  - 低质量广告内容特征：**隐瞒信息（withholding information）**、**耸动语言（sensationalized language）**、**诱导互动（engagement bait）**。
  - 若广告含这些特征，“the ad quality component of an ad's total value may be relatively low”。
  - Meta 衡量质量时关注的行为与信号：隐藏广告、隐藏该广告主所有广告、因重复隐藏、举报、**落地页跳出率**、**落地页停留时长**。
  - 低质量落地页：缺乏实质原创内容、广告比例过高、弹窗/插屏、内容被拆成多页、误导性体验（商品、配送时效、客服）。
  - 反复违规或未完成广告主验证的实体可能被关联为较低质量，使其广告在竞价中竞争力下降。
- 支持结论：质量包括点击后的体验；ToB 落地页与 ToC 预购页都在“质量”范围内。

### L04-S08 About ad relevance diagnostics
- 状态 ✅ ｜ 官方机制
- 要点：
  - Ad relevance diagnostics 取代了旧的 relevance score，包含三项：**Quality ranking**、**Engagement rate ranking**、**Conversion rate ranking**；都是与“竞争同一受众的广告”相比较（转化率排名比较的是同一优化目标的广告）。
  - 诊断基于所选日期范围内广告**过去**在竞价中的表现；是 Performance 列预设的默认列，自定义列需手动添加（Ads 标签 → Columns → Customize columns）。
  - **少于 500 次展示的广告不提供诊断**；诊断**不是竞价的输入**（“aren't inputs into the ad auction”）。
- 支持结论：只读实操任务；诊断 ≠ 竞价里的分数。

### L04-S09 How to use ad relevance diagnostics
- 状态 ✅ ｜ 官方机制
- 要点：
  - 高相关性与高表现相关，但不是唯一原因；用诊断去**诊断表现不佳的广告**，不要为了“刷高排名”优化已达标的广告。
  - 官方组合表：质量低 → 改进素材质量/避免低质特征；互动低 → 让广告更吸引人或换更可能互动的受众；转化低 → 改进 CTA 或点击后体验，或找更高意向受众；**质量低 + 转化低而互动正常 → 广告可能“click-baity or controversial”**。
  - 把排名从低提到平均，比从平均提到高于平均更有价值；追求“素材与受众的匹配”。
- 支持结论：诊断题与 Troubleshooter 的判读逻辑。

### L04-S10 Understand auction overlap
- 状态 ✅ ｜ 官方机制
- 要点：
  - 同一广告主受众重叠的多个广告组可能进入同一次竞价，称为 auction overlap。
  - 此时 Meta 选择 total value 最高的那条广告参赛，其他广告不参与本次竞价，“your ads will not bid against one another”。
  - 分开多个广告账户也未必能避免；重叠会导致广告组花不完预算、难以退出学习阶段、扩量时表现不可预测。
  - 减少方法：合并广告账户、合并相似广告组（及预算）、关闭学习受限或结果最少的重叠广告组；可在 Account Overview 的 opportunity score 建议中看到提示。
- 支持结论：自己的广告不会互相抬价，但会互相“抢参赛名额”。

### L04-S11 About budgets in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 正在向部分账户逐步推出：机会更好的日子，可能超出日预算**最多 75%**；按周计算不超过 **7 倍日预算**（自然周，周日至周六）；活动不足 7 天则不超过日预算 × 天数。
  - Daily budget 不是硬上限，而是一周内的平均日花费；Lifetime budget 是硬上限。
  - Campaign budget（Advantage+ campaign budget）实时把预算分配给机会最好的广告组；部分时段会多花或少花，取决于可用机会。
- 支持结论：日预算会波动、并非每天精确花完。

### L04-S12 Understand fluctuations in ad performance
- 状态 ✅ ｜ 官方机制
- 要点：
  - 看整体结果（CBO 看 Campaign、广告组预算看 Ad set）；谨慎使用按小时等细分，波动会随时间平均化；建议至少看完整一周。
  - 若优化的是转化，**CPM 可能不是好的表现指标**，因为系统可能去买更贵的展示，以换取更低的转化成本。
  - “为什么成本随时间上升？”：系统先寻找量最大、成本最低的机会，**低成本机会用完后可能转向更贵的机会**；受限的投放也可能推高平均单次成本。
  - 学习阶段中，成本可能超过 cost per result goal 或 bid cap；bid cap 控制的是出价，不控制报表里的单次成本。
- 支持结论：CPM 不是 KPI；成本随时间上升的官方解释。

### L04-S13 Troubleshoot ad performance: Your costs are too high
- 状态 ✅ ｜ 官方机制
- 要点：
  - 第一步：确认广告组已退出学习阶段。
  - 官方建议：扩大受众、增加版位（给系统更多低成本机会；不建议因历史成本高就移除某个受众或版位）；改进素材与点击后体验——“**we subsidize relevant ads in the ad auction**, so more relevant ads often cost less and see more results”；处理素材疲劳；确认事件信号；处理 Learning limited。
  - 若仍然偏高，“you might be facing **increased auction competition**”，并检查 auction overlap。
- 支持结论：成本高的诊断顺序；“竞争加剧”是官方承认的原因之一。

### L04-S14 About the "breakdown effect"
- 状态 ✅ ｜ 官方机制
- 要点：
  - Breakdown effect：误以为系统把展示和花费转移到了“表现差”的广告组/版位/广告。
  - 系统依据 pacing + 自动化，按预测的边际成本分配预算；某版位早期平均 CPA 低，但边际成本上升更快，系统会转向另一个版位。
  - 评估应在汇总层级进行（CBO 看 Campaign 层）。
- 支持结论：诊断时不要只看细分后的平均成本。

### L04-S15 About bid strategies
- 状态 ✅ ｜ 官方机制
- 要点：
  - 三类：spend-based（Highest volume / Highest value）、goal-based（Cost per result goal / ROAS goal）、manual（Bid cap）。
  - Spend-based 在给定市场条件下以最低价出价、优先花完预算，市场更激烈时也不保证成本效率；goal-based 在市场太激烈时优先守住目标而非扩量。
  - Bid cap 控制的是**最高出价**，不是实际支付成本；“never bids above your set amount”。
  - 不建议对高转化人群“故意出低价”，这会限制机会。
- 支持结论：“出价”在多数情况下由系统代出；出价策略细节留到 Lesson 09。

### L04-S16 About cost and bid controls
- 状态 ✅ ｜ 官方机制
- 要点：
  - Cost per result goal、ROAS goal、Bid cap 告诉 Meta 如何在竞价中出价；cost per result goal 与 ROAS goal 是竞价的**输入**，但不保证达成。
  - 广告组预算下，填写成本控制金额时自动选择 cost per result goal；不填则使用 highest volume。
- 支持结论：“你的出价”在系统里的来源。

### L04-S17 How Meta's Ads System Matches Your Ad to the Right Person at the Right Time（2026-10-28）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 广告系统是一个**市场**，可拍卖的展示机会有限；最高出价或最大预算**不会自动获胜**。
  - 检索（Andromeda）→ 排序（GEM、序列学习、Lattice）→ 竞价；你的广告会在“预测单次结果成本低于你愿意支付的价格”的展示机会上参与竞价。
  - 三个主要输入：**Your Bid**（把预算和目标转成每次展示的出价，并根据实时市场持续调整——这就是 pacing）、**Ad Quality**（含点击后体验；来自观看/点击/隐藏广告的反馈、低质特征检测、每年超过 2 亿份关于购买满意度、配送延误、意外收费、是否被误导的调查）、**Estimated Action Rate**（预测此人会完成你优化的动作）。
  - “A more relevant ad, backed by a better customer experience, can beat a higher bid.”
  - 系统越能找到会行动的人，每次展示产生的结果越多——“which is one reason demand in the auction keeps growing”。
  - 建议：为旺季预留预算并使用 budget scheduling；用 cost per result / ROAS 评估，并测增量。
- 支持结论：最新官方表述；需求增长推高竞争；旺季规划（官方建议，但未给出 CPM 数字）。

### L04-S18 Good Questions, Real Answers（2020-06-11）
- 状态 ✅ ｜ 官方机制（旧文）
- 要点：
  - “Facebook selects the top ads … based on which ads have the highest **total value score** — a combination of advertiser value and ad quality.”
  - “We find advertiser value by **multiplying an ad's bid by the estimated action rate** … We then **add the ad quality score**.”——即“出价 × 预估行动率 + 广告质量”的出处。
  - 预估行动率由 ML 模型根据此人站内外行为、广告内容、时段等预测；质量分考虑观看/隐藏反馈与低质特征（如图片文字过多、耸动语言、诱导互动）。
- 支持结论：教学用公式的官方出处；当前帮助中心措辞已改为“combination”，未再给出运算形式。

### L04-S19 Meta Andromeda（Engineering at Meta, 2024-12-02）
- 状态 ✅ ｜ 官方机制
- 要点：
  - Retrieval 是多阶段广告推荐系统的第一步：从**数千万**候选广告中选出**数千个**相关候选。
  - 下一阶段由更大更复杂的 ranking 模型预测对人和对广告主的价值，决定最终展示的广告。
- 支持结论：竞价之前还有“检索 → 排序”的漏斗（只讲到这一层，不推测内部细节）。

### L04-S20 How the Meta delivery system works using Advantage+ placements
- 状态 ✅ ｜ 官方机制
- 要点：
  - 系统追求所有版位的**整体最低平均成本**，而不是每个版位的最低平均成本。
  - 官方算例：关闭“平均成本较高”的 Instagram 后，总结果从 9 降到 8，平均成本从 $3 升到 $3.25。
- 支持结论：版位越少，系统可选的便宜机会越少（CPM/成本上升的机制之一）。

### L04-S21 Troubleshoot ad delivery in Meta Ads Manager
- 状态 ✅ ｜ 官方机制
- 要点：
  - 投放系统用预算在竞价中出价；目标是按设定时长花完预算（日均预算每天、总预算整个排期）。
  - 排查层级取决于预算类型：CBO 从 Campaign 层开始，广告组预算从 Ad set 层开始；列出“未运行 / 投放不足 / 变慢或停止 / auction overlap / 成本过高”等分支。
- 支持结论：诊断步骤的结构。

### L04-S22 About managing ad volume
- 状态 ✅ ｜ 官方机制
- 要点：
  - 同时运行太多广告，每条广告投放机会变少，更少广告退出学习阶段，可能导致表现更差。
  - 建议合并广告组、用 Advantage+ placements、减少每个广告组的广告数量但保持素材多样。
- 支持结论：拆分过细 → 信号分散、竞价参与受限。

### L04-S23 Billing Events（Marketing API）
- 状态 ✅ ｜ 官方机制
- 要点：
  - `billing_event` 定义你为何种事件付费（展示、点击或各种行动）。
  - 拍卖类（AUCTION）购买方式下，**LEAD_GENERATION、OFFSITE_CONVERSIONS 等优化目标只能按 IMPRESSIONS 计费**；LINK_CLICKS 可选 LINK_CLICKS 或 IMPRESSIONS。
  - 另有 RESERVED（预约）和 FIXED_CPM 两种特殊购买方式。
- 支持结论：即便你优化的是线索或转化，通常也是按展示付费——所以 CPM 直接决定花多少钱买到多少机会。

### L04-S24 Meta Ads Performance and the Impact of CPM（Jon Loomer）
- 状态 ✅ ｜ 行业经验
- 要点：
  - 作者案例：两个设置几乎相同的线索广告组，CPA 相差约 2 倍，主要由 CPM 相差约 3.2 倍造成，而非转化率。
  - 可控的推高 CPM 因素（作者观点）：受众限制、人口属性限制、地理（部分国家更贵）、移除版位、预估行动率低、低质量广告。
  - 不可控因素：竞争（含季节性，黑五前开始上升、新年后回落）、学习阶段、随机性；作者观察到新广告组初期 CPM 往往偏高。
  - CPM 是次要指标而非 KPI，不应为压低 CPM 大改投放。
- 支持结论：CPM 驱动因素的从业者归纳（课程中标注为行业经验）。

### L04-S25 The Holidays and the Seasonality of Facebook Ads CPM（Jon Loomer）
- 状态 ✅ ｜ 行业经验
- 要点：
  - 节日期间大量广告预算涌入，竞争加剧，作者称 CPM“曾经翻倍、三倍甚至四倍”（作者经验，非官方数据）。
  - 若转化率不变，CPM 上涨会同比例推高单次转化成本；旺季人们更愿意购买，可用更高转化率（优惠、礼品定位）抵消。
  - 某些难以融入送礼季的行业，旺季可能需要收缩投放。
- 支持结论：Nova Pal 黑五发布的权衡（行业经验）。

### L04-S26 CPC, CPM and oCPM Bidding（Jon Loomer 早年文章）
- 状态 🟡 ｜ 行业经验（已过时）
- 要点：
  - 搜索摘要显示：早年文章称“出价 $1、其他人最高 $0.50 时你只需付 $0.51”，即类似二价的说法。
  - 该文属于手动 CPM/CPC 时代的旧内容；Meta 当前帮助中心并未公布这一扣费规则。
- 支持结论：作为“网上流传的二价说法”示例，不作为事实依据。

### L04-S27 Meta Ads Auction（Digital Codex / Clarigital）
- 状态 🟡 ｜ 合理推断（第三方转述）
- 要点：
  - 搜索摘要显示该文写作“Total Value = Bid × Estimated Action Rate × Ad Quality”（三者相乘）。
  - 与 Meta 2020 官方文章“乘以行动率、再加上质量分”的写法不同；也与当前帮助中心“combination”的措辞不一致。
- 支持结论：提醒学员第三方资料常把公式写错，需回到官方原文。

### L04-S28 Meta 实际扣费规则（未公开）
- 状态 ❌ INACCESSIBLE
- 要点：
  - 我们没有找到 Meta 关于“赢得竞价后具体按什么价格扣费”（如二价、VCG）的官方说明。
  - 官方可确认的只有：受底价约束；竞价调整不会让收费超过你的出价 [L04-S01]；Bid cap 控制出价而非实际成本 [L04-S15]。
- 支持结论：课程不讲“二价”，只讲官方确认的边界。
