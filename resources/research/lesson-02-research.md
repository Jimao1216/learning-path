# Lesson 02 研究日志：Campaign / Ad Set / Ad 三级结构

- 研究日期：2026-12-21
- 来源目录：`resources/sources/lesson-02-sources.md`（ID 格式 L02-Sxx，下文简写为 Sxx）
- 方法说明：
  - Meta 帮助中心页面靠 JS 渲染，沿用 L01 的方法：curl 加爬虫 UA 拿到页面，再从内嵌 JSON 还原正文。S01～S37 都是读过全文后整理的。
  - S19（Marketing API）直接 curl 获取静态 HTML；Jon Loomer 页面用 web_fetch 获取（S38～S40 全文，S41 仅搜索摘要）。
  - S42 的 ID 返回了错误正文（与 S03 相同），S43 未定位到 URL，均标为 INACCESSIBLE。

---

## 1. 调研问题清单

1. 2025–2026 年 Ads Manager 中，campaign / ad set / ad 三层各自控制哪些设置？哪些设置会随预算方式在层级间“移动”（预算、出价策略）？
2. Objective、conversion location、performance goal（以及 conversion event）分别在哪一层？三者是什么关系？
3. 当前预算相关的官方命名是什么（Advantage+ campaign budget / Campaign budget / Budget with Advantage+ on / ad set budget sharing）？
4. Advantage+ sales / leads campaign 与旧的 ASC 是什么关系？是否仍是“一个 campaign 一个 ad set”？
5. 结构如何影响学习期？官方阈值是多少？官方对“合并 vs 碎片化”怎么说？
6. 一个 ad set 放多少条广告合适？有没有官方数字？有哪些硬上限？
7. 哪些操作会重置学习？“复制 ad set 来重置/扩量”有没有官方依据？
8. 命名规范和 UTM 有哪些官方工具与规则？
9. ToB（Nova Arm 线索）与 ToC（Nova Pal 预购）怎样搭最简单有效的结构？

---

## 2. 已核实事实（附来源）

### 2.1 三层各自控制什么

| 层级 | 控制项（官方） | 来源 |
|---|---|---|
| Campaign | 购买类型（Auction / Reservation）、**目标（objective）**、campaign 名称、**预算层级选择**（Campaign budget 或 Ad set budget；选 campaign 预算时在此设日/总预算）、**A/B test 开关**、**Special Ad Category** | S01、S03、S12 |
| Campaign | 使用 Advantage+ campaign budget 时，**出价策略也在 campaign 层**（切换 campaign 出价策略可能让多个 ad set 重新学习） | S25、S12 |
| Ad set | **Conversion location**（及 conversion event）、**performance goal**、受众、版位、预算（ad set 预算时）、**排期**、可选出价 | S01、S02、S06、S08、S37 |
| Ad set | 同一 ad set 内所有广告共享受众、版位、预算、排期 | S01 |
| Ad | **Identity**（Page + IG 账号；若 ad set 层已选 Page 会预选）、Ad setup（新建/已有帖子/mockup）、**格式**、**创意**（主文案、标题、描述）、**CTA**、**目标网址**、**Tracking（URL 参数）**、名称 | S01、S02、S04、S35 |
| 账户层 | 账户控制（如最低年龄、排除地区）不改变 campaign 的 Advantage+ 状态 | S14 |

### 2.2 目标、转化位置、效果目标

| 事实 | 来源 |
|---|---|
| Ads Manager 中需分别选择三项：Campaign objective（想要的整体结果）、Conversion location（在哪里行动）、Performance goal（据此优化投放的具体结果） | S05、S06 |
| 先在 campaign 层选目标，**到 ad set 层再选转化位置与效果目标** | S06、S08 |
| Performance goal 可与目标不同（例：Sales 目标下优化链接点击） | S08 |
| Leads 目标的效果目标包含 Maximize number of leads、**Maximize number of qualified leads**、conversions 等；转化位置包括 Website、Instant forms、Website and instant forms、Messenger、Calls、WhatsApp 等 | S07、S08 |
| Sales 目标 + Website 位置可选 Purchase、Add to cart、Initiate checkout、Complete registration 等事件 | S07 |
| 官方经验值：日预算至少为效果目标平均成本的 10 倍 | S08 |
| **发布后不能修改 campaign 目标，也不能修改 ad set 的 conversion location**，只能新建 | S31 |

### 2.3 预算与 Advantage+（2025–2026 当前命名）

| 事实 | 来源 |
|---|---|
| 预算方式三种：**Advantage+ campaign budget**（也叫 Campaign budget、Budget with Advantage+ on；旧称 CBO）、**ad set budget sharing**（最多共享 20% 日预算）、**ad set budgets** | S09、S03 |
| Campaign 预算实时流向机会最好的 ad set，**不平均分配**，应在 campaign 层看结果；最适合 ≥2 个 ad set | S10、S11 |
| **只有 1 个 ad set 时，campaign 预算与 ad set 预算效果相同** | S12 |
| Ad set 预算适用：需控制每个 ad set 花费、ad set 价值差异大、受众规模差异大、混用不同优化目标/出价策略 | S09、S12 |
| Campaign 预算下可设 ad set 最低/最高花费限制，但官方建议尽量少用 | S13、S11 |
| Campaign 预算最佳实践：≤70 个 ad set；不要手动暂停/开启 ad set；不要暂停低投放 ad set；批量修改 | S11 |
| 选择 Sales / App promotion / Leads 目标时默认进入 Advantage+ 设置；收窄 Budget / Audience / Placements 会显示 Advantage+ off | S15、S16、S14 |
| **多个 ad set 且不用 campaign 预算 → Budget 显示 Advantage+ off**；任何 ad set 排除版位 → Placements off | S14、S16 |
| Advantage+ sales / app campaign 是 ASC / AAC 的更新版；API v25.0 起不能再创建旧式 ASC/AAC；新结构**允许一个 campaign 多个 ad set**；budget、audience、placement 三项都 ENABLED 才是 Advantage+ 状态；迁移会重新进入学习期 | S19 |
| Advantage+ leads campaign：默认 campaign 预算 + Advantage+ audience + placements；Meta 自报早期测试单线索成本低 14%、单合格线索成本低 10%；设 ad set 预算或手动版位会关闭 Advantage+ | S17 |
| Advantage+ sales campaign：Meta 自报平均单次转化成本改善 9% | S18 |
| 原 Advantage+ sales 的 Existing customer budget cap 已不可用，可用两个 ad set（现有客户 / 排除现有客户）+ 花费限制手动实现 | S16、S19 |

### 2.4 结构与学习（信号量）

| 事实 | 来源 |
|---|---|
| 学习期按 **ad set** 计算；通常在最后一次重大修改后的**一周内约 50 个结果**后退出 | S24 |
| 一周内不太可能拿到约 50 个优化事件时显示 **Learning limited**；它不是惩罚 | S26 |
| Learning limited 的原因：受众小、预算低、出价/成本控制低、拍卖重叠高、优化事件罕见、同时跑太多广告 | S26 |
| 解决办法第一条：**合并 ad set 和 campaign**；其次扩大受众、提高预算/出价、换更常发生的优化事件 | S26 |
| 官方示例：同目标同创意的 3 个 ad set 分别定向“狗 / 狗玩具 / 狗项圈”兴趣会拆散受众、降低效果，应合并为一个更宽的 ad set | S27 |
| ad set 太多 → 每个学习机会少 → 学习期更长、花更多钱才能优化 | S27、S24 |
| 想看细分数据用 **breakdowns**，不要为报表拆 ad set | S27、S28 |
| 不要为不同版位、不同语言、小地理区域分别建 ad set | S28 |
| 太多广告 → 每条广告投放更少 → 退出学习期的更少 → 可能更差 | S28、S29 |
| 每个 ad set 少放几条 ad，但保持素材多样：**一条 ad 最多 10 个创意素材**；用 multiple text optimization / dynamic creative | S28 |
| 硬上限：**每个 ad set 最多 50 条 ad**；普通账户最多 5,000 campaign / 5,000 ad set / 5,000 ad（含非活跃） | S30 |
| 每个 Page 投放中/审核中广告上限 250–20,000 条（按最高月花费分级） | S29 |

### 2.5 哪些操作会重置学习

| 事实 | 来源 |
|---|---|
| 重大修改：任何定向修改、创意修改、优化事件修改、**新增 ad**、暂停 ≥7 天后开启、出价策略修改 | S25 |
| 视幅度：预算金额、出价/成本目标/ROAS 目标金额、ad set 花费限制 | S25 |
| Campaign 预算在 ad set 间流动不触发重新学习；一个 ad set 的修改不影响同 campaign 其他 ad set；新增 ad set 不让其他 ad set 重新学习 | S25 |
| 发布后修改 URL 参数可能让 ad set 重新进入学习期 | S36 |
| 复制会创建新的 campaign / ad set / ad，并需重新审核 | S32 |

### 2.6 命名与追踪

| 事实 | 来源 |
|---|---|
| 官方命名示例：campaign "Summer Sale - Website Traffic - June 2026"；ad "Summer Sale - Blue Hero Image - Shop Now CTA" | S03、S04 |
| 名称模板：每个广告账户每层一个模板；字段三类（Campaign fields 自动填充 / Open text / Custom 下拉）；修改只影响之后新建的对象 | S33、S34 |
| URL 参数在 ad 层 Tracking 中添加；Ads Manager 中的参数会覆盖同名参数；只作用于第一个落地页 | S35 |
| 动态参数 {{campaign.name}}、{{adset.name}}、{{ad.name}} 取**首次发布时的名称**，后改名不会更新 | S36 |
| 2024-01-01 起 Meta 可能自动添加 source、medium=paid、各级 ID 参数 | S35、S36 |

### 2.7 A/B 测试与 Special Ad Category

| 事实 | 来源 |
|---|---|
| A/B 测试确保两组人不重叠；官方**不推荐**手动开关 ad set / campaign 的非正式测试 | S21 |
| 推荐从 Ads Manager 工具栏发起；也可在 Experiments、新建 campaign 时（可能不可用）、复制时发起 | S22、S03 |
| 只测一个变量；至少 7 天、最多 30 天；转化周期长的业务应延长 | S23 |
| SAC 在 campaign 创建时声明；类别：金融产品与服务、就业、住房、社会议题/选举/政治；会限制受众选项 | S20、S03 |

---

## 3. 有争议或不确定的点

1. **“约 50 个结果 / 7 天”是硬阈值还是经验线？**
   - 官方写的是 "usually … about 50 results"（S24）、"unlikely to receive about 50 optimization events"（S26），本身就是约数。
   - Jon Loomer 认为它最初是硬规则，现在更像经验基准，并观察到新增 ad 不一定触发重新学习（S41，仅摘要）。
   - 教学建议：用“约 50 / 7 天”作为**诊断信号量是否足够的标尺**，明确它是约数；SignalSim 的阈值设为 50、窗口 7 天，并在假设卡中写明。
2. **每个 ad set 放几条 ad？**
   - 官方只说“少放几条、保持素材多样”（S28），没有给出推荐数字；50 条是**系统上限**（S30），不是建议。旧教程常说的“最多 6 条”在本次核实的官方页面中**未找到**。
   - 教学建议：不教固定数字，教“每条 ad 都要能拿到足够展示”的原理，用“一条 ad 内多素材（最多 10 个）”替代“多条近似 ad”。
3. **复制 ad set 来“重置”或扩量**：官方没有推荐此做法；复制会创建新对象并重新审核（S32），新对象从学习期开始（S24 推论）。Jon Loomer 认为可能是过时做法，且会造成拍卖重叠（S40）。
   - 教学建议：作为常见误区讲，标注“官方未推荐 + 行业经验反对 + 合理推断”。
4. **Advantage+ campaign budget 下拆多个 ad set 的代价**：官方说预算流动不重置学习（S25），Jon Loomer 认为开启 campaign 预算时拆 ad set 的影响“小得多”（S38）；但学习期仍按 ad set 计，ad set 越多学习期越长（S11）。
   - 教学建议：campaign 预算缓解“预算分配”问题，但不能凭空创造信号。
5. **“保底花费”不存在**：campaign 预算下的最低花费限制是目标范围、不是保证（S13）；ad set 预算是“独立配置”，也不保证实际花满。教学中区分“独立配置预算 / 争取最低花费 / 保证实际消耗”。
6. **“只投某个自定义受众”需要严格包含**：Advantage+ audience 下自定义受众可能只是 suggestion；取消 “Use as a suggestion” 会让受众显示 Advantage+ off（S14）；开发者文档的现有/新客户方案是一组不放宽包含、一组排除（S19）。
7. **Advantage+ leads campaign 尚未对所有账户开放**（S17 页面写明 "may not be available to you yet"）。

---

## 4. Meta 近期的变化（旧教程已过时）

| 旧称或旧状态 | 新称或新状态 | 来源 |
|---|---|---|
| CBO（Campaign Budget Optimization） | **Advantage+ campaign budget**，界面中也叫 Campaign budget / Budget with Advantage+ on | S09、S10 |
| 无 | **Ad set budget sharing**（不用 campaign 预算时最多共享 20%） | S09 |
| Advantage+ shopping campaign（ASC，单独结构） | **Advantage+ sales campaign**：普通 Sales campaign 同时开启 Advantage+ budget / audience / placements 即是；**可多个 ad set**；API v25.0 起不能创建旧式 ASC | S18、S19 |
| Existing customer budget cap | 已不可用，用两个 ad set + 花费限制手动实现 | S16、S19 |
| 手动 campaign 默认 | 选 Sales / App / Leads 时默认 Advantage+ on，收窄设置才显示 off；可能显示 campaign score | S14、S16 |
| Advantage+ leads campaign | 新增（逐步开放） | S17 |
| Cost cap / ROAS 出价金额 | 官方称 **cost per result goal** / **ROAS goal** | S25 |
| Conversions 目标 | 按转化位置拆入 Engagement / Leads / Sales | S05 |
| Credit 特殊类别 | 扩展为 **Financial products and services**（2025-01-21 起美国强制） | S20 |
| Ad creative 区块 | 2026-10 起逐步新增 "Ad experiences" 区块 | S04 |

---

## 5. 未能核实的内容

- S42「How do I set up an ad set」专属正文（ID 返回 S03 的内容）。ad set 层控制项已由 S01、S02、S06、S08、S37 交叉核实。
- S43 Meta 关于 Advantage+ campaign experience 的博客原文。
- “每个 ad set 推荐 ≤6 条 ad”的官方出处：未找到；本课不使用此数字。
- Meta Blueprint 课程页：本课未访问。
- 学习期阈值“50”背后的算法原因：Meta 未公开，本课不解释其由来。
- Jon Loomer「The Learning Phase Is Just a Label」全文（S41 仅摘要）。

---

## 6. 教学启示

### 6.1 学员常见误解（可做成判断题）

1. 「预算一定在 ad set 层。」——取决于预算方式：campaign 预算在 campaign 层，ad set 预算在 ad set 层（S03、S09）。
2. 「受众在 campaign 层选。」——受众、版位、排期、转化位置、效果目标都在 ad set 层（S01、S06）。
3. 「Page 身份/CTA/落地页在 ad set 层。」——在 ad 层（S02、S04）；部分目标会在 ad set 层先选 Page 并预选到 ad（S04）。
4. 「一个兴趣一个 ad set，方便看哪个兴趣最好。」——官方反例（S27）；兴趣多为“建议”，各 ad set 能触达同一批人（S38，行业经验）；看细分用 breakdowns（S27）。
5. 「广告越多，系统越有得挑。」——太多广告让每条拿不到足够展示，退出学习的更少（S28）。
6. 「学习期卡住了，复制一个新的重来。」——新对象从学习期开始、需重新审核（S24、S32），同定向的复制品会造成拍卖重叠（S40、S26）。
7. 「建完发现目标/转化位置选错，改一下就行。」——发布后不能改（S31）。
8. 「Advantage+ sales 只能一个 ad set。」——那是旧 ASC，新结构可多个 ad set（S19）。
9. 「Campaign 预算下某个 ad set 没花钱，说明它不行，暂停掉。」——campaign 预算本就不平均分，官方建议不要暂停低投放 ad set（S10、S11）。
10. 「名字随便起，以后再改。」——动态 URL 参数取首次发布时的名字（S36）。

### 6.2 ToB 案例：Nova Arm（高客单价线索、代理商、CRM）

- 现实约束：单线索成本高（假设 $150–$300），按“约 50 / 7 天”计算，一个 ad set 一周需要 $7,500–$15,000 才能退出学习（合理推断，基于 S24 + 假设 CPA）——多数 ToB 预算做不到。
- 推论：**结构要极简**——一个 Leads campaign、1 个（最多 2 个）ad set、少量多素材 ad；必要时把优化事件“往上游挪”到更频繁的事件，或用 Maximize number of qualified leads 让系统学质量（S08、S26）。具体优化事件的选择在 Lesson 03 / Chapter 04 展开。
- 代理商常见方案“按行业 × 职位 × 国家拆 12 个 ad set”是碎片化典型（S27、S28、S38）。
- 测试长周期：B2B 决策周期长，A/B 测试应长于 7 天（S23）。
- 命名与 UTM 一定要统一，代理商和 CRM 才能对账（S33、S36）。

### 6.3 ToC 案例：Nova Pal（官网、邮箱订阅、Discord、预购）

- 预热期（邮箱订阅）与预购期（Purchase）是两个不同的优化事件，通常应是两个 campaign（或分阶段），而不是在一个 ad set 里混（S08、S07；“分阶段”是合理推断）。
- 预购期：Sales 目标 + Website + Purchase，campaign 预算 + Advantage+ audience/placements（S18、S19）；创意变体放进同一 ad set，一条 ad 多素材（S28）。
- 合理的拆分理由（例外）：确有不同预算要求的市场（如美国 vs 日本，语言+定价不同），或“现有订阅者 vs 新客”需要控制花费（S16、S19、S38）。
- Discord 不是 Meta 的转化位置；用 UTM 追踪（S35）。

### 6.4 诊断速查

| 现象 | 可能的结构原因 | 处理 | 来源 |
|---|---|---|---|
| 多个 ad set 都显示 Learning limited | 预算被拆薄、受众碎片化 | 合并 ad set / campaign；用 breakdowns 看细分 | S26、S27 |
| Campaign 预算下一个 ad set 几乎不花钱 | 预算本就不平均；受众规模差异大 | 在 campaign 层看结果；不要暂停；必要时换结构 | S10、S11 |
| 每次加新 ad 都“重新学习” | 新增 ad 是重大修改 | 批量上新、少而精、一条 ad 多素材 | S25、S28 |
| 想改转化位置却找不到入口 | 发布后不可改 | 新建 ad set | S31 |
| GA4 里看不到 ad 名 / campaign 名乱 | 无 UTM 或命名不一致；改名后参数仍是旧名 | 统一命名模板 + 动态参数，发布前定名 | S33、S36 |
| Budget 区块突然显示 Advantage+ off | 多个 ad set 改成了 ad set 预算 | 理解取舍：控制 vs 自动分配 | S14 |
