# Lesson 01 研究日志：Meta 商业生态、资产与权限

- 研究日期：2026-12-21
- 来源目录：`resources/sources/lesson-01-sources.md`（ID 格式 L01-Sxx）
- 方法说明：
  - Meta 帮助中心页面靠 JS 渲染，常规抓取会失败。我们用 curl 加爬虫 UA 拿到页面，再从内嵌 JSON 还原正文，因此 S01～S37 都是读过全文后整理的。
  - 有少量事实只拿到搜索摘要（🟡），文中会特别标注。

---

## 1. 调研问题清单

1. Meta 现在有哪些可投放平台？Threads、WhatsApp 的广告现状如何？
2. Business Manager 现在叫什么？Meta Business Suite、Settings、Ads Manager、Events Manager、Commerce Manager、Ad Library、Accounts Center 之间是什么关系？
3. 业务组合里能放哪些资产？资产能否转移？币种和时区能否修改？新组合能建几个广告账户？
4. 当前官方的权限术语是什么（full control 还是 full access？admin/employee 还是 basic）？广告账户有哪些任务型权限？
5. people、partners、system users 有什么区别？代理协作的正确方式是什么？claim 和 request access 有什么区别？
6. 2FA 是不是强制的？商家验证和 Meta Verified 有什么区别？账户受限后怎么处理？
7. 针对 ToB（机器人、代理、CRM）和 ToC（新品发布）分别该怎么搭建？常见故障有哪些？

---

## 2. 已核实事实（附来源）

### 2.1 生态与工具地图

| 事实 | 来源 |
|---|---|
| 业务组合可以统一管理 Facebook Page、Instagram、**Threads**、广告账户、目录等，可以在 Facebook、Instagram、Threads 上投广告 | S02 |
| Meta Business Suite 是免费工具，管理 FB、IG、Threads、WhatsApp 的内容、收件箱、洞察，也能做简单广告；复杂广告用 **Ads Manager**；「All tools」里有 Events Manager、Business Support Home、Billing & payments | S32 |
| 原来的 Business settings 现在叫 **Meta Business Suite 中的 Settings**，分 Users / Accounts / Data sources / Brand safety / Payments / Security center / Requests / Business info 等区块 | S31 |
| Datasets 在 **Events Manager** 中，合并了网站、App、线下、消息事件；Pixel 和 Conversions API 都把数据送进 dataset | S23 |
| 目录在 **Commerce Manager** 中管理 | S26 |
| **Ad Library** 是公开的广告数据库，任何人都能搜索所有在投广告 | S37 |
| **Threads**：2025 年春对广告主开放，2026-01-21 宣布向全球所有用户逐步投放，并自动纳入 Advantage+ 和手动版位 | S38（S39 印证） |
| **WhatsApp**：2025-06 宣布在 Updates 标签推出 Status 广告、推广频道和频道订阅，个人聊天中没有广告 | S40 |
| **Audience Network** 仍是 Advantage+ placements 中的版位之一 | S44 |
| **Accounts Center 正逐步升级为 Meta Account**（2026-04 宣布，约一年内完成），帮助中心提示两种入口都可能看到 | S41、S07、S15 |
| 要使用 Business Suite、月结发票、政治类广告、域名验证、发布商屏蔽列表，必须有业务组合 | S02 |

### 2.2 资产

| 事实 | 来源 |
|---|---|
| 可以用 Facebook 个人账户或 **managed Meta account** 登录并创建组合；每人最多创建 **2 个**，加入的组合数量不限 | S01 |
| **每个业务资产只能属于 1 个业务组合**（Page、IG、广告账户、目录均如此） | S01、S19、S30 |
| 在组合内新建的广告账户**永久属于该组合**，不能删除或转移；把现有账户加入组合也可能是永久的；广告账户不能从组合中删除，只能关闭 | S05、S15、S30 |
| **新组合只能创建 1 个广告账户**，有广告投放并完成付款后上限升为 3；关闭或停用的账户仍占名额 | S05、S06 |
| 一人最多管理 25 个广告账户，一个广告账户最多 25 人 | S06 |
| 创建广告账户时选择**名称、时区、币种**，以及是给「My business」还是「Another business or client」用 | S05 |
| Facebook 注册时默认带一个**个人广告账户**；不在组合里的广告账户使用 admin / advertiser / analyst 旧角色 | S07、S08 |
| 只有 **IG 专业账户**能加入组合；IG 要和 Page 连接，必须在同一组合，且操作者对 Page 有 full control；连接后，能访问其中任一资产的人就能管理两者 | S19、S20 |
| 资产放在同一组合里不等于已直接连接，交叉发帖等功能需要直接连接 | S21 |
| 在组合中创建 Pixel/dataset 需要组合 full access；**dataset 不能删除，也不能转移到其他组合**；每个组合上限 100 个 | S22 |
| 数据源包括 Catalogs、Datasets & pixels、Offline event sets、Custom conversions、Shared audiences、Business creative folders | S24 |
| 共享自定义受众时，双方都要有业务组合；接收方不能转分享；saved audience 不能分享；禁止出售受众 | S25 |
| 域名验证免费，有 meta tag、HTML 文件、DNS TXT 三种方式，可以控制链接和广告的编辑权限 | S27 |
| 业务支付方式挂在组合的 Billing & payments 下，只有 full access 或有 finance 权限的人可以修改 | S33 |
| 目录类型创建后不能更改 | S26 |

### 2.3 权限

| 事实 | 来源 |
|---|---|
| **当前官方术语**：组合和资产都只分 **Full access / Partial access** 两级；"full access (formerly full control)" | S03 |
| 组合层 partial access 分为 **Basic**（原 employee，新成员默认）和 **Apps and integrations**（原 developer）；**Finance** 是附加权限（查看或管理）；**临时访问**只能是 basic，期限 3～75 天 | S03 |
| 广告账户的任务型权限：**Manage campaigns**、**View performance**、**Manage Creative Hub mockups**（以上属 partial）和 **Manage ad accounts**（full，可以控制设置、财务、权限） | S04 |
| Dataset 权限：**Use events dataset** / **Manage events dataset** | S04 |
| 组合内 Page 有三级：partial access（business tools only）、partial access（business tools and Facebook）、**full control**；Page 必须至少有 1 人拥有 full control | S18 |
| Threads 从 2026 年 9 月起有独立的任务型权限（逐步推出） | S04 |
| 用户分三类：**People / Partners / System users**；Partner 必须有自己的组合 | S09 |
| 品牌方把资产授权给代理需要知道代理的**组合 ID**，只有 full control 的人能操作；**合作伙伴即使有 full control 也不能把资产再分享给其他企业** | S11 |
| 代理也可以主动发起「Ask a partner to assign you their assets」，或在 Ad accounts 页「Request access」 | S12、S05 |
| **Claim（Add an existing ad account）= 把账户移入自己的组合（所有权转移，通常不可逆）**；**Request access = 只拿到使用权，所有权留在原组合** | S05 |
| System user 分 admin / regular 两种，用于 API 集成（CRM、Conversions API），应最小权限使用 | S13、S14 |
| 组合层分配的权限会覆盖资产层权限 | S05 |

### 2.4 安全、验证、限制

| 事实 | 来源 |
|---|---|
| 2FA：90 天以内的组合可选；**部分**超过 90 天的组合由 Meta 自动强制且不能关闭；选项为 Admins only / Everyone / No one | S17（S16 说法更绝对） |
| 官方建议：2 位活跃的 full control 管理员（敏感操作需第二位审批）；full control 不超过约 10 人；移除 90 天未登录、未开 2FA/passkey、使用公共邮箱的用户；开启 peer approval；定期导出 business history | S15 |
| **商家验证（Business verification）≠ Meta Verified**：前者免费，用于解锁功能（花费上限、开发者 Advanced Access、WhatsApp 等）；后者是付费徽章订阅 | S28、S29、S27 |
| 商家验证要求组合 full control、网站使用 HTTPS、信息与注册主体一致，审核最长 14 个工作日；**中国地区代理访问共享账户需要完成商家验证** | S28、S29 |
| Meta Verified 的功能已并入 **Meta One** 订阅 | S42、S43 |
| 限制可能作用在组合、广告账户、Page、个人资料四个层级；原因包括违反政策、疑似被盗号、**未满足 2FA**、异常支付 | S35 |
| 个人资料被限制投放后，它作为唯一用户的广告账户也可能被停用，但组合里其他成员可能仍能投放 | S35 |
| 处理路径：Business Support Home → Account status overview → What you can do（确认身份、完成验证、Secure account、Request review）；复审需要管理员发起，次数有限，结果为最终决定；违规被停用、6 个月内都不符合恢复条件的账户无法恢复 | S34、S36 |

---

## 3. 有争议或不确定的点

1. **full control 和 full access 混用**：S03（权限总览）已改为 full access，并注明 "formerly full control"；但 S11、S15、S16、S17、S29 等仍写 full control；Page 权限（S18）也叫 full control。
   - 教学建议：以 **full access** 为主术语，同时告诉学员「界面和老文章里的 full control 是同一个意思」。
2. **2FA 是否强制**：S16 说「90 天及以上的组合必须开启」，S17 说「部分超过 90 天的组合会被自动强制」。
   - 教学建议：统一要求所有成员开启 2FA，并说明 Meta 可能强制，且未开启可能导致账户受限（S35、S36）。
3. **币种和时区能否修改**：官方原文未找到（S54 INACCESSIBLE）。S05 只说明创建时要选择。从业者（S47）称修改会新建账户、关闭旧账户，币种每 60 天只能改一次。
   - 教学建议：表述为「实际上不可原地修改，改了等于换新账户、丢掉旧账户的投放积累」，标签为【合理推断，多个来源一致】。
4. **广告账户上限**：S05 说新组合只能建 1 个，投放并付款后升到 3；S06 说确认付款前上限为 1。两者一致，但更高的上限「随花费提升」（S05），具体数字未公布。
5. **改名时间**：Meta 没有公布 Business Manager 改名为 business portfolio 的具体日期。S51 推断在 2023 年 9 月到 2024 年 11 月之间。开发者文档（S14）至今仍用 "Business Manager"。
6. **版位变动**：Messenger Stories 移除、IG Explore 退役等说法只见于第三方（S52），未经核实，第一课不要讲。
7. **"Organization verification"**：帮助中心汇总页 https://www.facebook.com/business/help/586400082815745（已访问，未单独编号）出现了这个词，但正文标题仍是 "Business verification"，可能是新命名的过渡期。

---

## 4. Meta 近期的变化（教学时要提醒学员「旧教程已经过时」）

| 旧称或旧状态 | 新称或新状态 | 来源 |
|---|---|---|
| Business Manager / Facebook Business Manager | **Business portfolio（业务组合）** | S01、S45、S48 |
| Business Settings（business.facebook.com/settings） | **Meta Business Suite → Settings** | S31 |
| Admin（组合管理员）/ full control | **Full access** | S03 |
| Employee | **Basic（partial access）** | S03 |
| Developer | **Apps and integrations** | S03 |
| Pixel（单独资产） | **Dataset**（Pixel 只是其中一个数据来源，ID 可能相同） | S22、S23 |
| Accounts Center | **Meta Account**（2026 年起逐步迁移） | S41 |
| Meta Verified（单独订阅） | 功能并入 **Meta One** | S42、S43 |
| Threads 没有广告 / 只在部分市场测试 | **2026-01 起向全球用户投放**；2026-09 起有独立权限 | S38、S04 |
| WhatsApp 没有广告 | Updates 标签有 Status 广告（2025-06） | S40 |
| 只能用个人 Facebook 账户登录 | 也可以用 **managed Meta account**（Organization Manager） | S01、S49 |
| 广告账户角色 Admin/Advertiser/Analyst | 只在**组合外的个人广告账户**中保留；组合内改为任务型权限 | S08、S04 |

---

## 5. 未能核实的内容

- 「更改币种/时区」的官方帮助原文（S54）。
- Ad Library 工具本体（S53，JS 应用），只核实了帮助文章 S37。
- Meta Blueprint 课程页（S55）。
- Meta Verified for business 的具体价格和权益（只看到个人/创作者页面，且已并入 Meta One）。
- Managed Meta account 的适用范围和普及程度（S49 只有摘要）。
- Messenger 的具体广告版位现状（S52 未核实）。
- 新版 Pages 体验下（组合外 Page）的具体权限名称：S18 只说明「不在组合中的 Page 访问级别不同」，没有展开。

---

## 6. 教学启示

### 6.1 学员常见误解（可以做成判断题）

1. 「Business Suite 和 Business Manager 是两个账户。」
   - 错。业务组合是容器，Business Suite 是使用它的工具，Settings 是管理它的后台（S31、S32）。
2. 「代理帮我开个广告账户最省事。」
   - 风险很大。账户属于谁的组合，所有权就归谁，而且不能转移（S05、S30）；Pixel/dataset 同样不能转移（S22）。
3. 「给代理 full access 才能干活。」
   - 不需要。Partial access 加 Manage campaigns 就够了（S04）。而且合作伙伴即使有 full access 也不能再转分享（S11），所以 full access 并不能满足代理转授权的需求。
4. 「把代理同事作为 person 加进来就行。」
   - 应该用 Partner 方式授权（S09、S11、S45）。
5. 「Meta Verified 就是商家验证。」
   - 错。前者是付费徽章订阅，后者免费、用于解锁功能（S28、S27）。
6. 「广告账户错了删掉重建就行。」
   - 组合内的广告账户不能删除，只能关闭，而且关闭后仍占名额（S06、S15）。
7. 「时区以后可以改。」
   - 实际上改了就等于换一个新账户（S47，推断）。
8. 「IG 和 Page 只要在同一组合就自动连好了。」
   - 不是，还需要直接连接（S21）。另外，连接后能访问其中一方的人就能管理两者（S20）。
9. 「我个人号被限制，公司广告就全完了。」
   - 不一定。组合里的其他成员可能仍能投放（S35），所以要有 2 位管理员（S15）。

### 6.2 ToB 案例：高客单价机器人公司（海外线索、代理、CRM）

- **品牌方自己建业务组合**，使用企业邮箱，组合名与公司注册名一致（S01）。
- **组合内至少 2 位**本公司 full access 管理员（S15）；全员开启 2FA（S17）。
- 资产都由品牌方持有：Page、IG 专业号（S19）、广告账户（由品牌方创建，正确设置时区和币种，例如按总部或目标市场选择）、dataset/Pixel（S22）、域名验证（S27）、业务支付方式（S33）。
- 通过 **Partners** 分享给代理组合：广告账户给 partial access 加 Manage campaigns；Page 给 Ads 和 Leads 任务（S18），让代理能建线索广告；dataset 给 Use events dataset（S04）。
- **CRM 集成（Conversions API 回传成交和 SQL）**使用 system user，或给 apps and integrations 权限（S03、S13），不要用个人 token。
- 完成**商家验证**，提升可信度并解锁功能（S28）。如果代理在中国，代理访问共享账户需要商家验证（S28）。
- 案例讨论题：
  - 代理离职或换代理时怎么办？答：移除 partner 即可，资产和历史数据都留在品牌方（S11）。
  - 当初如果让代理 claim 了账户，会发生什么？答：账户永久属于代理的组合（S05）。

### 6.3 ToC 案例：消费科技新品发布（官网、邮件注册、Discord、预售）

- 品牌方组合下放：Page、IG 专业号（与 Page 直接连接，S20）、Threads 账户（S02、S38）、广告账户、官网 dataset（Pixel + Conversions API，事件包括 Lead/邮件注册、预售 Purchase）、域名验证（S27）。
- 用来自定义受众的邮件名单（与后续课程衔接），可以通过 Shared audiences 分享给代理（S25）。
- 预售如果用到 Shopify 等商品目录，在 Commerce Manager 建目录，注意目录类型不能更改（S26）。
- 发布前在 **Ad Library** 研究竞品创意（S37）。
- 创作者合作或临时外包可以用**临时访问**（3～75 天，S03）。
- 案例讨论题：
  - 发布日前 IG 被代理的组合「占用」了，怎么办？答：IG 只能属于一个组合（S19），需要对方先移除，或改为共享访问。

### 6.4 故障排查速查（可以做成交互式诊断树）

| 现象 | 可能原因 | 处理 | 来源 |
|---|---|---|---|
| 看不到广告账户 | 没被分配该资产；或在错误的组合里查看；或权限是 partial 但缺少任务 | 让 full access 管理员在 Settings 中分配；切换组合下拉框查看 | S04、S05、S30 |
| 无法添加广告账户或 Page | 资产已在其他组合里 | 申请访问（Request access），或请对方添加你为合作伙伴 | S30 |
| Pixel 在代理手里 | dataset 不能转移 | 请代理把 dataset 分享给品牌方；长期做法是品牌方新建 dataset 并重新部署代码 | S22、S04 |
| Page 连到了错误的组合 | Page 只能属于一个组合 | 原组合移除后再添加，或改为共享访问 | S30、S19 |
| Ads Manager 报错，无法创建广告 | Page 或 IG 权限不足 | 补上 Page 的 Ads 任务权限 | S18 |
| 个人号受限 | 个人资料层级的限制 | 到 Business Support Home 处理；由组合里其他管理员继续投放 | S35、S36 |
| 突然无法访问组合 | 组合要求 2FA，个人没开启 | 在 Meta Account 或 Accounts Center 开启 2FA | S17、S36 |
| 无法新建广告账户 | 新组合上限为 1；或被限制 | 先投放并付款；检查 Business Support Home | S05、S35 |
