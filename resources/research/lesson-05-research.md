# Lesson 05 研究日志：算法、学习阶段与转化信号

- 研究日期：2026-12-21
- 来源目录：`resources/sources/lesson-05-sources.md`（ID 格式 L05-Sxx）
- 方法说明：
  - Meta 帮助中心页面靠 JS 渲染，常规抓取会失败。我们用 curl 加爬虫 UA 拿到页面，再从内嵌 JSON 还原正文，因此 S01～S13、S20 都是读过全文后整理的。
  - Engineering at Meta（S15–S17）、Meta AI Blog（S18）、Meta for Business News（S19）、Meta for Developers（S14）用浏览器 UA 直接抓取正文。
  - Jon Loomer 主站（S22）被 Cloudflare 拦截，只有搜索摘要（🟡）；「门槛降到 10」没有找到任何官方来源（S24 ❌）。

---

## 1. 调研问题清单

1. 退出学习阶段的**当前官方门槛**是多少？时间窗口怎么算？是否有更低的新门槛（25？10？）？
2. 哪些编辑**一定**、**可能**、**不会**让 ad set 重新进入学习阶段？
3. Learning limited 的判定条件、原因与官方修复办法？
4. Meta 公开披露的投放系统流程：检索（Andromeda）→ 排序（GEM / Lattice）→ 竞价；哪些是公开说明的，哪些是外界猜测？
5. 优化事件与归因设置如何影响「是否够 50 个」？
6. ToB 低量高价值转化（SQL、成交）怎么办：代理事件、Conversion Leads 的门槛与取舍？
7. 信号质量（Event Match Quality）如何影响投放（Chapter 04 预告）？
8. 只读排查工具：Delivery 列、Last significant edit 列、Optimization events 列、Activity history。

---

## 2. 已核实事实（附来源）

### 2.1 投放系统（公开披露层面）

| 事实 | 来源 |
|---|---|
| 投放系统用**竞价 + 机器学习**决定在哪里、何时、给谁展示；每次展示机会都进行一次竞价 | S04、S05 |
| 竞价考虑每条广告对**这个人**的相关性预测（此人认为广告高质量并完成期望行动的可能性） | S04 |
| Total value = 出价、预估行动率、广告质量三者的**组合**（帮助中心措辞 "combination"） | S05 |
| 系统用机器学习**最小化每个优化事件的成本**；广告每展示一次，预测就更准确 | S04 |
| 系统依据**对未来表现的预测**（而非过去表现）决定下一次投放 | S04 |
| 多阶段推荐：**检索（retrieval）**从数千万候选中选出几千条 → 更大的**排序（ranking）模型**预测对人和广告主的价值 → 决定最终展示 | S15、S19 |
| Andromeda（检索）：模型容量约 10,000 倍；自报召回 +6%、部分人群广告质量 +8% | S15 |
| GEM（排序基础模型）：从广告与自然内容的互动中学习；承认点击/转化信号**非常稀疏**；2026 代为跨平台的单一中心模型，自报转化 +18.9%、CTR +12% | S16、S17 |
| Lattice：用一个大模型替代众多小模型；处理**延迟反馈**；为数据更少的隐私环境设计 | S18 |
| performance goal / 优化事件 = 系统在竞价中为之出价的结果，可与 campaign 目标不同 | S06、S07 |

### 2.2 学习阶段

| 事实 | 来源 |
|---|---|
| 新建广告/ad set 或**重大编辑**后进入学习阶段；Delivery 列显示 **Learning** | S01 |
| 退出：能稳定投放时退出，「**通常在最后一次重大编辑后一周内获得约 50 个结果**」 | S01 |
| Learning limited：「不太可能在最后一次重大编辑后一周内获得约 50 个优化事件」 | S02 |
| 「我们建议约 50 个优化事件，但有些 ad set 会更早稳定」 | S06 |
| 只有发生在**所选归因设置内**的转化才计入这 50 | S10 |
| Shops 广告：17 次网站购买 + 5 次 Meta 内购买 | S01、S02 |
| 学习期表现不稳定、CPA 通常更高、结果不代表未来；成本可能超过 cost goal / bid cap | S01、S11 |
| 系统**永远不会停止学习**；不应试图完全避开学习阶段 | S01 |
| 可添加列：**Last significant edit**、**Results**、**Optimization events** | S01、S02 |

### 2.3 重大编辑清单（S03 原文）

| 类别 | 编辑 |
|---|---|
| **一定是**重大编辑 | 任何定向改动；任何广告创意改动；任何优化事件改动；往 ad set 新增广告；ad set 暂停 ≥ 7 天后恢复；出价策略改动（Advantage+ campaign budget 下切换 campaign 出价策略可能影响多个 ad set）；修改社会议题/政治广告免责声明 |
| **视幅度而定** | ad set 花费限额；bid cap / cost per result goal / ROAS goal 数值；预算金额（$100→$101 不太可能，$100→$1000 可能） |
| **不会** | Advantage+ campaign budget 在 ad set 之间分配预算；在某个 ad set 层面做重大编辑不影响同 campaign 其他 ad set；向 campaign 新增 ad set 不影响其他 ad set |

### 2.4 Learning limited：原因与官方修复

| 原因（S02） | 官方修复（S02） | 补充 |
|---|---|---|
| 受众太小 | 扩大受众 | S04 建议宽泛受众 |
| 预算太低 | 提高预算 | S01：使用现实预算、避免频繁改预算 |
| 出价/成本控制太低 | 提高出价或成本控制 | 悬停状态有提示 |
| 竞价重叠高 / ad set 太多 | 合并 ad set 和 campaign | S08、S09：用 breakdowns 代替拆分 |
| 优化事件太少见 | 改用更常发生的事件（如 purchase→add to cart） | S10：或 landing page views |
| 同时广告太多 | 减少广告数，一条广告最多 10 个素材 | S09 |

### 2.5 信号与 ToB

| 事实 | 来源 |
|---|---|
| EMQ（0–10）：衡量随 CAPI 网站事件发送的客户信息能否匹配到 Meta 账户；匹配更好 → 更好归因、投给更可能转化的人；用最近 48 小时数据；Email、Click ID 为高优先级。邮箱等联系信息须规范化后 SHA-256 哈希，Click ID（fbc）、Browser ID（fbp）、IP、user agent **不得哈希** | S13、S25 |
| Maximize number of qualified leads（旧称 Conversion Leads）：兼容条件 = Lead Ads（Instant Forms）+ CRM 下游阶段回传；适配建议（guidelines，非硬门槛）= 每月约 200 条以上线索、每天上传、目标阶段 28 天内发生、阶段转化率 1%–40%；约 3–4 周见效；实际可用性以账户为准 | S14 |
| 编辑历史：Ads Manager → Activity history，可按 Budget / Bid / Targeting / Ads / Run status 等筛选，看谁在何时改了什么 | S12 |
| 评估至少看一个完整周；日波动是常态 | S11 |

---

## 3. 有争议或不确定的点

1. **门槛是否降低（25 / 15 / 10）**：AdBeacon（S23）称 Advantage+ Shopping 降到 25、App 约 15，并转述「有人看到 3 天 10 次」；文章自己承认没有一致的官方确认。2026-12-21 读取的帮助中心 S01、S02、S06、S10 **仍写约 50 / 一周**。课程索引提到的「2024 年起降到 10」**找不到官方来源**（S24）。
   - 教学决定：课程只使用「约 50 / 最后一次重大编辑后一周」，SignalSim 设置 threshold=50、windowDays=7；把 25/10 作为「如何辨别非官方数字」的反例。
2. **「新增广告」是否必然重置学习**：S03 明确列为重大编辑；Jon Loomer（S21）观察到一次并未触发。教学：以官方清单为准，同时提醒「标签行为可能与文档不一致，看 Last significant edit 列确认」。
3. **高表现 ad set 可大幅加预算不重新学习**：仅 S21 作者经验，未找到官方原文；课程不作为事实。
4. **「约 50」是开关还是参考**：S01「usually」「about」、S06「some ad sets stabilize earlier」——是**经验阈值**，不是精确的二元开关。课程明确说明。
5. **跨广告主/跨版位共享学习（GEM、Lattice）对单个 ad set 意味着什么**：Meta 只说系统层面模型可迁移、冷启动更好；没有说「单个 ad set 不需要信号」。教学标为**合理推断**：系统模型提供先验，但 ad set 仍需自己的优化事件来校准。
6. **检索阶段是否「决定」了你的受众**：S15 只说检索从数千万中选几千条候选。S16 公开过部分特征类别（互动历史等序列特征；年龄、位置、广告格式、创意表示等非序列特征），但完整特征集、权重和单次决策解释未公开。课程不推测内部细节。
7. **breakdowns 能否替代所有拆分**：S08 列举的 breakdowns 为年龄、性别、国家、地区、Comscore market、business locations 等；**没有行业或兴趣维度**。合并兴趣/行业 ad set 会丢失这部分投放数据，需用表单字段/CRM 补充或接受取舍。

---

## 4. Meta 近期的变化（提醒学员「旧教程已经过时」）

| 旧说法 | 现状 | 来源 |
|---|---|---|
| 学习阶段 = 硬性 50 次，否则就失败 | 官方：「约 50」「有些更早稳定」；Learning limited「不是惩罚」 | S01、S02、S06 |
| 「Automatic placements」 | **Advantage+ placements** | S04、S09 |
| 「CBO」 | **Advantage+ campaign budget**（也叫 Campaign budget） | S03 |
| 「Cost cap」 | **Cost per result goal** | S03、S11 |
| 各版位/目标各自的小模型 | Lattice（2023）→ GEM 单一中心模型（2026） | S17、S18 |
| 规则化的检索 | Andromeda 深度神经网络检索（2024） | S15 |
| Dynamic creative 在 Sales 目标可用 | 2024-06 起 Sales/App 新建 ad set 可能无法使用，推荐 flexible ad format | S10 |

---

## 5. 未能核实的内容

- 「门槛降到 25 / 15 / 10」的任何 Meta 官方原文（S23、S24）。
- Jon Loomer 主站关于重大编辑的全文（S22，Cloudflare）。
- 「高表现 ad set 可大幅加预算不重新学习」的官方说明。
- 检索/排序模型使用的具体特征、权重、学习速度——Meta 未公开，也不应推测。
- 重大编辑中「预算幅度」的具体百分比——官方只给出 $100→$101 / $100→$1000 两个例子；流传的「20%」等规则属于行业经验，未核实。
- Delivery 列所有状态的官方完整列表页（本课只用 S01、S02 中出现的 Learning / Learning limited / Active）。

---

## 6. 教学启示

### 6.1 学员常见误解（可以做成判断题）

1. 「学习阶段是惩罚 / Learning limited 是被限流。」
   - 错。官方明确「不是惩罚」，而是「当前设置下系统无法很好优化」的提示（S02）。
2. 「天天微调才是勤奋优化。」
   - 错。每次重大编辑都会让学习从头开始，「delay our delivery system's ability to optimize」（S01、S03）。
3. 「改预算不算编辑。」
   - 取决于幅度（S03）。小调不太可能触发，大幅改动可能触发。
4. 「同一个 ad set 里加一条新广告不影响。」
   - 官方列为重大编辑（S03）；但从业者观察到不一定触发（S21）——要看列确认。
5. 「拆成多个 ad set 才能测得更细。」
   - 会切碎学习；用 breakdowns 代替（S08）。
6. 「Meta 的 AI 那么强，不需要我给信号。」
   - 系统最小化的是**你选的优化事件**的成本（S04）；你给的事件就是它的学习目标。
7. 「网上说门槛已降到 10，所以 10 个就够。」
   - 帮助中心仍写约 50（S01）；非官方数字不可当事实（S23、S24）。

### 6.2 ToB 案例：Nova Arm（高客单价线索）

- 每周 SQL 可能只有个位数：用 SQL 作为优化事件大概率长期 Learning limited——但这不等于无效，要看每个 SQL 的成本与质量。
- 选项（注意：约 50 是参考量，Learning limited 不等于无效）：
  - (a) 优化更浅的事件（Lead / 表单提交），用 CRM 判断质量。
  - (b) Instant Forms + Maximize number of qualified leads（旧称 Conversion Leads）；每月约 200 条线索等是适配建议而非硬门槛（S14）。
  - (d) 如果 SQL 优化虽显示 Learning limited，但每个 SQL 成本与质量达标 → 继续观察；是否换事件以业务结果为准，而非只看事件量（S02、S06）。
  - (c) 合并 ad set、扩大受众，把事件集中到一个 ad set。
- 取舍：越浅越容易「学会」，但越可能学到「爱填表但不买的人」（合理推断）。

### 6.3 ToC 案例：Nova Pal（新品发布）

- 预购（Purchase）早期量少 → 先用邮箱订阅（Lead / CompleteRegistration）或 Add to cart 积累信号（S02、S10）。
- 发布期多素材测试：一条广告最多 10 个素材，少拆 ad set（S09）。

### 6.4 故障排查（做成 Troubleshooter）

| 现象 | 先看 | 可能原因 | 处理 | 来源 |
|---|---|---|---|---|
| 天天在 Learning | Activity history + Last significant edit | 频繁重大编辑 | 批量编辑、设定观察周期 | S01、S03、S12 |
| Learning limited | Optimization events 列、ad set 数 | 预算低 / 事件太少 / 受众太碎 | 合并、加预算、换浅事件、扩受众 | S02、S08 |
| 学习期 CPA 超过 cost goal | Delivery 列 | 学习期正常波动 | 先观察满一周 | S11 |
