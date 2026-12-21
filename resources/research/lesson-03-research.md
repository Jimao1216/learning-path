# Lesson 03 研究日志：六大广告目标与优化事件

- 研究日期：2026-12-21
- 来源目录：`resources/sources/lesson-03-sources.md`（ID 格式 L03-Sxx）
- 方法说明：
  - Meta 帮助中心页面靠 JS 渲染，常规抓取会失败。我们用 curl 加爬虫 UA 拿到页面，再从内嵌 JSON 还原正文，因此 S01～S17 都是读过全文后整理的；S10、S19 为 Meta for Developers 的 `.md` 版本。
  - 有少量事实只拿到搜索摘要（🟡），文中会特别标注。Instant form 表单类型的官方原文未找到（S26 ❌）。

---

## 1. 调研问题清单

1. 当前 Ads Manager 的六大目标是什么？每个目标“为什么而用”？旧目标（Conversions、Reach、Messages 等）还存在吗？
2. 目标（objective）、转化位置（conversion location）、性能目标/优化事件（performance goal / optimization event）、转化事件（conversion event）之间是什么关系？谁真正决定投放？
3. 每个目标下当前能选哪些转化位置、转化事件和性能目标？Sales 能否优化加购等非购买事件？Leads 能否优化 Purchase？
4. 优化事件的“深度”与“信号量”之间有什么官方建议？学习期需要多少结果？
5. 线索质量优化（conversion leads / qualified leads）现在叫什么？需要什么条件？支持网站表单吗？
6. 在 Business Suite / Instagram 推广时，系统是否自动设置目标？
7. 已发布广告系列的目标能否修改？改优化事件有什么代价？
8. ToB（Nova Arm）与 ToC（Nova Pal）应如何选择目标与优化事件？

---

## 2. 已核实事实（附来源）

### 2.1 六大目标与新旧对照

| 事实 | 来源 |
|---|---|
| 六个简化目标：Awareness、Traffic、Engagement、Leads、App promotion、Sales，各有官方用途描述 | S01、S02 |
| Sales：找最可能购买的人；“也可以优化其他行动，例如加入购物车” | S01、S02 |
| 2022 年推出简化目标；2024 年 11 个旧目标停用（Traffic 与 App installs 自动过渡） | S17、S22 |
| 旧 Conversions 按转化位置拆到 Engagement / Leads / Sales；Reach、Brand awareness、Video views、Store traffic → Awareness；Messages 按位置拆到 Traffic / Engagement / Leads / Sales | S01 |
| Ad Center、Business Suite、Instagram 等处的 ad goals 是把“目标 + 位置 + 性能目标”打包好的设置；可能默认 **Automatic**，Ads Manager 没有 Automatic | S01、S05 |
| 例：Get more website visitors → Website + Link clicks（有 Pixel 时为 Landing page views）；Get more leads → Leads + Instant forms + Leads | S05 |
| 竞价系统会寻找更可能做出与目标相关行动的人；同一优化目标可出现在多个目标下 | S18 |
| Advantage+ sales/app（以及 2025 年起的 leads）是自动化设置，不是第七个目标 | S19、S24（🟡） |

### 2.2 目标 vs 位置 vs 性能目标/优化事件

| 事实 | 来源 |
|---|---|
| Campaign objective = 整体想要的结果；Conversion location = 希望人们在哪里行动；Performance goal = Ads Manager 优化投放所针对的具体结果 | S01、S05 |
| Performance goal 是**系统在竞价中为之出价的期望结果**；投放系统据此用机器学习改进效果 | S03 |
| **Performance goal / 优化事件可以与目标不同**：Sales 目标下的广告组可以优化 link clicks | S03、S06 |
| 选择网站/App 等位置时还要选 conversion event（“告诉我们你希望受众采取的行动”）；并非所有位置都需要事件 | S02 |
| 目标与位置共同决定可选 performance goal | S04 |
| 从业者观点：不论从哪个目标走到同一 performance goal（如 Impressions），投放方式相同；“目标只是入口，性能目标决定投放” | S21、S22（行业经验，与 S03 官方表述一致） |
| Results 列口径随目标与设置变化（Traffic 的结果是点击，购买优化的结果是购买） | S23（行业经验）、S06 |

### 2.3 可选位置与事件（摘要）

| 目标 | 关键转化位置 / 事件 / 性能目标 | 来源 |
|---|---|---|
| Awareness | On your ad；Reach、Impressions、Ad recall lift、ThruPlay、2 秒视频观看 | S02、S04 |
| Traffic | Website、App、Messenger、WhatsApp、Calls、Instagram profile；Website 下：Landing page views、Link clicks 等 | S02、S04 |
| Engagement | On your ad、Messaging apps、Website（事件含 Contact、Schedule、Subscribe、View content 等，**不含 Lead/Purchase**）、App、Facebook Page、Calls | S02、S04 |
| Leads | Website（Complete registration、Contact、**Lead**、Schedule、Start trial、Submit application、Subscribe、View content 等）→ Maximize number of leads / qualified leads；Instant forms → leads / qualified leads；Website and instant forms → qualified leads；Messenger、Instagram、WhatsApp、Calls、App | S02、S04 |
| App promotion | App 自动选择；所有标准/自定义 App 事件；installs、app events、value | S02、S04 |
| Sales | Website（Add to cart、Initiate checkout、**Purchase**、Complete registration 等）→ conversions / value of conversions，另有 LPV、link clicks、reach、impressions；Website and shop 只支持 Purchase | S02、S04 |

关键推论：**Purchase 只能在 Sales 下优化（网站场景），Lead 只能在 Leads 下优化**；Complete registration 两者都可（S02）。

### 2.4 信号量与深度

| 事实 | 来源 |
|---|---|
| 最大化转化数时，建议选择每周至少约 50 次的转化，且只计归因窗口内的转化 | S13 |
| 学习期通常在上次重大修改后一周内约 50 个结果时结束；不足则 Learning limited；学习期 CPA 通常更高 | S14、S06 |
| 开始前 2 周内最好有 100 次以上该事件的归因转化（看 Ads Manager 而非 Events Manager） | S12 |
| 优化中、深漏斗事件能带来更好结果；这类事件通常只有 1%–30% 的用户完成 | S12 |
| 购买是最稀有的转化；预测为 0 时可改为加购或页面浏览；LPV 比 link click 质量更高 | S13 |
| 日预算至少为 performance goal 平均成本的 10 倍（经验规则） | S03 |
| 新建/修改的事件最多 72 小时后才能用于优化 | S12 |
| 优化事件的任何变化都是重大修改，会重启学习期 | S15 |
| 已发布广告系列的目标不能修改；广告组发布后转化位置不能修改；优化事件可以改 | S16 |

### 2.5 线索质量优化（CRM）

| 事实 | 来源 |
|---|---|
| 线索广告性能目标：Maximize number of leads（最可能留资）vs Maximize number of qualified leads（留资后最可能转化） | S08、S03 |
| Qualified leads 需要 Conversions API for CRM integration；帮助中心称**可用于网站表单和 instant forms** | S08、S04 |
| 使用 CRM 集成 + qualified leads **可能**获得更低的每条优质线索成本（官方措辞为 may） | S08 |
| 设置路径：Ads Manager 创建线索广告 → Conversions → Qualified leads；或 Events Manager → 添加数据源 → CRM；学习期间每次线索状态变化都要上传事件 | S09 |
| Conversion leads optimization：事件源 CRM，需 Conversions API 与 lead_id，信号要求“每月 > 250 条线索”，28 天归因，仅 Leads 目标 | S07 |
| 开发者文档：Conversion Leads **目前只兼容 Instant Forms**；适配条件（针对 Instant Forms）为每月至少 200 条线索、每天至少上传一次、目标阶段在 28 天内发生、目标阶段转化率 1%–40%；总计约 3–4 周见效 | S10 |
| 开发者文档：**推荐**每个事件发送 lead_id；没有 lead_id 时可发送点击 ID、电话、邮箱等客户参数（S07 则写 lead_id 为必需） | S10、S07 |

### 2.6 标准事件定义

| 事实 | 来源 |
|---|---|
| Lead = 提交信息且理解企业之后可能联系（如提交表单、注册试用） | S11 |
| CompleteRegistration = 提交信息以换取服务（例：订阅邮件） | S11 |
| Subscribe = 开始**付费**订阅；Schedule = 预约；Purchase = 完成购买 | S11 |

---

## 3. 有争议或不确定的点

1. **qualified leads 是否支持网站表单**：帮助中心（S04、S08）说可以用于网站表单与 instant forms，并在 Leads + Website 位置列出；开发者文档（S10）仍写“目前只兼容 Instant Forms”。
   - 教学建议：说明“官方文档不一致，以你账户 Ads Manager 中实际可选项为准”，并在练习中让学员亲自查看。
2. **线索量门槛与 lead_id**：S07 写“每月 > 250 条”且 lead_id 必需；S10 写“至少 200 条”且 lead_id 为推荐、可用客户参数替代。两者都是针对 Instant Forms 路径的适配建议。
   - 教学建议：分开讲两条路径——即时表单路径（lead_id 或客户参数；约 200/250 条/月）；官网表单路径（只能靠客户参数匹配，属合理推断；已读文档中没有门槛数字）。不要把 200/250 或 lead_id 当作通用开关。
7. **“约 50 次/周”的性质**：S13、S14 都是约数与建议（“about”“usually”）。Learning limited 表示投放不稳定，不等于不能盈利。
   - 教学建议：业务 CPA/ROAS 可接受时可继续优化深事件；不可接受且确认信号不足时再上移，并先验证新事件有量、能预测购买（合理推断）。
3. **命名变化**：Conversion leads（S07、S10、S21）→ Maximize number of qualified leads（S03、S04、S08、S09）。
   - 教学建议：以 qualified leads 为主术语，注明旧称 conversion leads。
4. **“性能目标完全决定投放、目标本身无影响”**：这是 Jon Loomer 的从业者判断（S21、S22），官方只说 performance goal 是系统出价的结果、且可与目标不同（S03、S06），以及目标决定可选项（S04）。
   - 教学建议：讲“目标决定可选项，性能目标决定系统为什么出价”，把“同一性能目标在不同目标下投放相同”标注为行业经验。
5. **Advantage+ leads 的细节**：只拿到媒体摘要（S24），且是 Meta 自报数据。本课只作背景提及。
6. **Instant form 表单类型（More volume / Higher intent）**：只有第三方转述（S25），官方原文未找到（S26）。教学中标注“据从业者转述 Meta 说明”。

---

## 4. Meta 近期的变化（教学时要提醒学员「旧教程已经过时」）

| 旧称或旧状态 | 新称或新状态 | 来源 |
|---|---|---|
| 11 个旧目标（Conversions、Reach、Brand awareness、Messages、Lead generation、Catalog sales、Video views、Store traffic 等） | 6 个简化目标（ODAX），旧目标 2024 年停用 | S17、S01、S22 |
| Conversion leads | **Maximize number of qualified leads** | S08、S09、S07 |
| Conversion leads 只能用于 Instant Forms | 帮助中心称已可用于网站表单（开发者文档未同步） | S08、S04、S10 |
| Advantage+ shopping campaigns（ASC） | **Advantage+ sales campaigns**（满足 Advantage+ 受众/预算/版位即为 Advantage+ 状态） | S19 |
| 只有 Sales/App 有 Advantage+ 系列 | 2025 年起 Leads 也有 Advantage+ leads campaigns | S24（🟡） |
| “Optimization for ad delivery” | 界面称 **Performance goal**（指标名仍是 Optimization events） | S03、S06 |

---

## 5. 未能核实的内容

- Instant form 表单类型的官方帮助文章（S26）。
- Blueprint 课程正文（S20，需要登录）。
- Advantage+ leads campaigns 的官方公告全文（S24 只有搜索摘要）。
- Meta 内部如何利用优化事件“学习”的具体算法：Meta 只说明“用机器学习把广告展示给最可能完成该结果的人”（S03），本课中的“系统在学‘谁像会做这件事的人’”属于**合理推断 / 教学比喻**。
- 各目标卡片在 Meta for Business 营销页上的完整说明（S18，JS 渲染）。

---

## 6. 教学启示

### 6.1 学员常见误解（可以做成判断题）

1. 「选了 Sales 目标，系统就会帮我找买家。」
   - 不一定。真正决定出价的是 performance goal；Sales 目标下也能选 link clicks（S03、S06）。
2. 「点击便宜 = 广告效果好。」
   - 优化 link clicks，系统就找“最可能点击的人”（S03），他们不一定会留资或购买（S22 行业经验）。
3. 「永远选最深的事件（购买/成交）。」
   - 需要足够的信号量（每周约 50 次，S13、S14）；太稀有会 Learning limited 或预测为 0。
4. 「永远选最浅、最多的事件，先让系统学起来。」
   - 官方同样建议中深漏斗事件（S12）；太浅会学到“错误的人”。正确做法是**选发生得足够频繁的最深事件**（S23 行业经验，与 S12、S13 一致）。
5. 「邮箱订阅用 Subscribe 事件。」
   - Subscribe 是付费订阅；邮件订阅的示例是 CompleteRegistration（S11）。
6. 「目标选错了，改一下就好。」
   - 已发布的目标不能改，只能新建（S16）；改优化事件会重启学习期（S15）。
7. 「Boost 一下帖子也一样。」
   - Boost/Business Suite 的 ad goal 是打包设置，可能默认 Automatic，常见落点是 link clicks 或互动（S05）。

### 6.2 ToB 案例：Nova Arm（高客单价、代理、CRM）

- 业务目标：SQL / 商机 / 成交。Meta 看不到 CRM 里发生的事，除非回传（S09、S10）。
- 可选路径：
  - Traffic + LPV/link clicks：便宜但与线索无直接关系（S03、S13）。
  - Leads + Website + Lead 事件：需要 Pixel/CAPI 正确记录表单提交（S02、S11）。
  - Leads + Instant forms + Maximize number of leads：量大、成本低，但容易出现低意向线索（S08；表单类型见 S25 🟡）。
  - Leads + Instant forms（或 Website）+ **Maximize number of qualified leads**：需 CRM Conversions API。即时表单路径：lead_id（或客户参数）、每月约 200/250 条线索、28 天内发生、转化率 1%–40%，约 3–4 周见效（S07、S10）；官网表单路径：靠客户参数匹配（合理推断），门槛未见官方数字（S04、S08）。
- 教学结论：先保证“能被衡量的 Lead”，再积累量、打通 CRM，最后切到质量优化；**线索量太少时不适合直接优化 SQL**（合理推断，基于 S10 的门槛）。

### 6.3 ToC 案例：Nova Pal（官网、邮箱订阅、Discord、预购）

- 预热期：邮箱订阅 → Leads（或 Sales）+ Website + CompleteRegistration（S02、S11）。
- 预购期：Sales + Website + Purchase（S02）；每周购买低于约 50 次时广告组可能 Learning limited，但只要每单成本可接受即可继续；成本不可接受且确认信号不足时，再在验证事件量与预测力后考虑 InitiateCheckout / AddToCart 或合并广告组（S13、S14）。
- Discord 加入不是 Meta 标准事件。官网按钮上的自定义事件只能记录“点击 Discord 邀请链接”，不能证明实际加入；真实加入数需在 Discord 一侧统计（如专用邀请链接），只能作为代理指标（自定义网站事件可在 Sales/Leads/Engagement 优化，S12；局限为合理推断）。
- 发布视频可用 Awareness（Ad recall lift / ThruPlay），但要清楚它不会追求订阅或购买（S04、S21）。

### 6.4 诊断速查

| 现象 | 可能原因 | 处理 | 来源 |
|---|---|---|---|
| CPC 很低、点击很多，但几乎没有线索 | 优化的是 link clicks，系统找的是爱点击的人 | 改用 Leads 目标 + Lead 事件（新建广告系列） | S03、S16 |
| Instant form 线索多但大量无效 | 优化 Maximize number of leads；表单过于“顺手” | 用 Higher intent 表单、增加筛选问题、接入 CRM 后用 qualified leads | S08、S25（🟡） |
| Purchase 优化的广告组一直 Learning limited | 事件太稀有/预算太低 | 先看业务 CPA：可接受就继续；不可接受时建议合并广告组、或验证后上移到 InitiateCheckout（预算调整由负责人决定） | S13、S14、S03 |
| 选不到 Lead 或 Purchase 事件 | 目标不对 / 事件没数据 / 事件刚建 | 确认目标；检查 Events Manager；等待最多 72 小时 | S02、S12 |
| 想把 Traffic 广告系列改成 Leads | 已发布目标无法修改 | 提交迁移建议并附未发布草稿，由获授权负责人审批新建与旧系列关停 | S16 |
