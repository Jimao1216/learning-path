# Lesson 01 来源目录：Meta 商业生态、资产与权限

- 访问日期：所有来源均为 **2026-12-21**
- 访问方式说明：Meta Business Help Center 页面是 JS 渲染的，普通抓取工具（web_fetch）无法转换正文。我们改用 `curl` 加 `facebookexternalhit/1.1` UA 获取原始 HTML，再从页面内嵌的 `__html` JSON 片段里还原英文正文，所以下面标为「已访问」的官方页面都读过完整正文。
- 可靠性标签：**官方机制**（Meta 官方帮助中心、开发者文档、Newsroom）/ **行业经验**（从业者、媒体）/ **合理推断**（只拿到搜索摘要，或由多个来源推断）
- 访问状态：✅ 已访问全文；🟡 仅搜索摘要（未打开全文）；❌ INACCESSIBLE

## 一、来源目录表

| ID | 标题 | 发布方 | URL | 状态 | 可靠性 |
|---|---|---|---|---|---|
| L01-S01 | How to create a business portfolio in Meta Business Suite | Meta Business Help Center | https://www.facebook.com/business/help/1710077379203657 | ✅ | 官方机制 |
| L01-S02 | About business portfolios | Meta Business Help Center | https://www.facebook.com/business/help/486932075688253 | ✅ | 官方机制 |
| L01-S03 | About business portfolio and business asset permissions in Meta Business Suite | Meta Business Help Center | https://www.facebook.com/business/help/442345745885606 | ✅ | 官方机制 |
| L01-S04 | Business portfolio assets and their task-based access settings | Meta Business Help Center | https://www.facebook.com/business/help/1242256693745272 | ✅ | 官方机制 |
| L01-S05 | How to add an ad account to your business portfolio in Meta Business Suite | Meta Business Help Center | https://www.facebook.com/business/help/915885887059947 | ✅ | 官方机制 |
| L01-S06 | Ad account limits | Meta Business Help Center | https://www.facebook.com/business/help/1026272311098874 | ✅ | 官方机制 |
| L01-S07 | How to create an ad account in Meta Ads Manager | Meta Business Help Center | https://www.facebook.com/business/help/407323696966570 | ✅ | 官方机制 |
| L01-S08 | How to add people to your ad account in Meta Ads Manager（非业务组合广告账户的角色） | Meta Business Help Center | https://www.facebook.com/business/help/195296697183682 | ✅ | 官方机制 |
| L01-S09 | About users in your business portfolio | Meta Business Help Center | https://www.facebook.com/business/help/2399703093590353 | ✅ | 官方机制 |
| L01-S10 | About partners in Meta Business Suite | Meta Business Help Center | https://www.facebook.com/business/help/695463587559330 | ✅ | 官方机制 |
| L01-S11 | Give a partner access to business assets in your business portfolio | Meta Business Help Center | https://www.facebook.com/business/help/1717412048538897 | ✅ | 官方机制 |
| L01-S12 | Ask a partner to share assets with your business | Meta Business Help Center | https://www.facebook.com/business/help/408759743051505 | ✅ | 官方机制 |
| L01-S13 | About system users in Meta Business Suite | Meta Business Help Center | https://www.facebook.com/business/help/327596604689624 | ✅ | 官方机制 |
| L01-S14 | System Users（开发者文档） | Meta for Developers | https://developers.facebook.com/docs/business-management-apis/system-users/ | ✅ | 官方机制 |
| L01-S15 | Best practices for making a business portfolio more secure | Meta Business Help Center | https://www.facebook.com/business/help/608572510632070 | ✅ | 官方机制 |
| L01-S16 | About Security Center | Meta Business Help Center | https://www.facebook.com/business/help/216940652189296 | ✅ | 官方机制 |
| L01-S17 | How to require two-factor authentication for people in your Meta business portfolio | Meta Business Help Center | https://www.facebook.com/business/help/280940009201586 | ✅ | 官方机制 |
| L01-S18 | About Facebook Page access in a business portfolio | Meta Business Help Center | https://www.facebook.com/business/help/1101781386943864 | ✅ | 官方机制 |
| L01-S19 | How to add an Instagram account to a business portfolio | Meta Business Help Center | https://www.facebook.com/business/help/620548115562686 | ✅ | 官方机制 |
| L01-S20 | How to connect or disconnect Instagram and a Facebook Page | Meta Business Help Center | https://www.facebook.com/business/help/898752960195806 | ✅ | 官方机制 |
| L01-S21 | About connected business assets | Meta Business Help Center | https://www.facebook.com/business/help/1794960871196803 | ✅ | 官方机制 |
| L01-S22 | How to create a dataset for a Meta Pixel in Meta Business Suite | Meta Business Help Center | https://www.facebook.com/business/help/314143995668266 | ✅ | 官方机制 |
| L01-S23 | About datasets in Meta Events Manager | Meta Business Help Center | https://www.facebook.com/business/help/750785952855662 | ✅ | 官方机制 |
| L01-S24 | About data sources in your business portfolio | Meta Business Help Center | https://www.facebook.com/business/help/1910428752389787 | ✅ | 官方机制 |
| L01-S25 | About shared audiences | Meta Business Help Center | https://www.facebook.com/business/help/1676733802590358 | ✅ | 官方机制 |
| L01-S26 | About catalogs for products and services | Meta Business Help Center | https://www.facebook.com/business/help/890714097648074 | ✅ | 官方机制 |
| L01-S27 | About domain verification in Meta Business Suite | Meta Business Help Center | https://www.facebook.com/business/help/286768115176155 | ✅ | 官方机制 |
| L01-S28 | About business verification in Meta Business Suite | Meta Business Help Center | https://www.facebook.com/business/help/1095661473946872 | ✅ | 官方机制 |
| L01-S29 | How to verify your business in Meta Business Suite | Meta Business Help Center | https://www.facebook.com/business/help/2058515294227817 | ✅ | 官方机制 |
| L01-S30 | Troubleshoot why you can't add or connect business assets | Meta Business Help Center | https://www.facebook.com/business/help/742119383392414 | ✅ | 官方机制 |
| L01-S31 | About Settings in Meta Business Suite | Meta Business Help Center | https://www.facebook.com/business/help/530540643805698 | ✅ | 官方机制 |
| L01-S32 | How Meta Business Suite works | Meta Business Help Center | https://www.facebook.com/business/help/205614130852988 | ✅ | 官方机制 |
| L01-S33 | How to add or use business payment methods in Meta Business Suite | Meta Business Help Center | https://www.facebook.com/business/help/915454841921082 | ✅ | 官方机制 |
| L01-S34 | About Meta Business Support Home | Meta Business Help Center | https://www.facebook.com/business/help/254088759757736 | ✅ | 官方机制 |
| L01-S35 | About advertising restrictions | Meta Business Help Center | https://www.facebook.com/business/help/975570072950669 | ✅ | 官方机制 |
| L01-S36 | Troubleshoot a disabled or restricted account | Meta Business Help Center | https://www.facebook.com/business/help/422289316306981 | ✅ | 官方机制 |
| L01-S37 | About the Meta Ad Library | Meta Business Help Center | https://www.facebook.com/business/help/2405092116183307 | ✅ | 官方机制 |
| L01-S38 | Ads on Threads: One Year In – Now Reaching All Users and Markets Globally（2026-01-21） | Meta for Business News | https://www.facebook.com/business/news/ads-on-threads-one-year-in | ✅ | 官方机制 |
| L01-S39 | Threads rolls out ads to all users worldwide（2026-01-21） | TechCrunch | https://techcrunch.com/2026/01/21/threads-rolls-out-ads-to-all-users-worldwide/ | ✅ | 行业经验（媒体） |
| L01-S40 | Helping You Find More Channels and Businesses on WhatsApp（2025-06-16） | Meta Newsroom | https://about.fb.com/news/2025/06/helping-you-find-more-channels-businesses-on-whatsapp/ | ✅ | 官方机制 |
| L01-S41 | Meta Account: The Simpler Way to Access Your Apps and Devices（2026-04-23） | Meta Newsroom | https://about.fb.com/news/2026/04/meta-account/ | ✅ | 官方机制 |
| L01-S42 | Protect your brand with Meta Verified | Meta | https://www.meta.com/meta-verified/ | ✅（部分正文） | 官方机制 |
| L01-S43 | More with Meta One | Meta | https://www.meta.com/meta-one-plans/ | ✅（部分正文） | 官方机制 |
| L01-S44 | How the Meta delivery system works using Advantage+ placements | Meta Business Help Center | https://www.facebook.com/business/help/965529646866485 | ✅ | 官方机制 |
| L01-S45 | Have Advertising Clients Add You as a Partner | Jon Loomer Digital | https://www.jonloomer.com/qvt/have-advertising-clients-add-you-as-a-partner/ | ✅ | 行业经验 |
| L01-S46 | A Complete Guide to Meta Advertising Settings | Jon Loomer Digital | https://www.jonloomer.com/meta-advertising-settings/ | ✅（前半部分） | 行业经验 |
| L01-S47 | Change Meta Ad Account Currency or Time Zone (2026) / Ad Account Currency and Time Zone on Meta Explained | theautomate.ai / meta-ads.si | https://theautomate.ai/blog/meta-ads-change-currency-time-zone/ ; https://meta-ads.si/what-is-ad-account-currency-and-time-zone/ | 🟡 | 合理推断（转述 Meta 帮助中心，原文未找到） |
| L01-S48 | Meta Business Manager Partner Access: Steps | DashOps | https://dashops.io/resources/meta-business-manager-partner-access | 🟡 | 行业经验 |
| L01-S49 | Managed Meta Accounts & Third-party Integrations | Meta for Developers | https://developers.facebook.com/documentation/facebook-login/managed-accounts.md/ | 🟡 | 官方机制（仅摘要） |
| L01-S50 | Manage connected experiences across your profiles in a Meta Account | Meta Help Center | https://www.meta.com/help/accounts-center/469011081363524/ | 🟡 | 官方机制（仅摘要） |
| L01-S51 | Meta Business Manager: Set Up a Business Portfolio（命名时间线） | Outfeed AI | https://outfeed.ai/blog/meta-business-manager/ | 🟡 | 合理推断 |
| L01-S52 | Meta Ads Placements 2026: Advantage+ vs Manual | Wevion | https://wevion.ai/en/blog/meta-ads-placements/ | 🟡 | 合理推断（版位细节待后续课程核实） |
| L01-S53 | Meta Ad Library（工具本体） | Meta | https://www.facebook.com/ads/library/ | ❌ INACCESSIBLE（JS 应用，只拿到标题 "Ad Library"） | — |
| L01-S54 | Meta 帮助中心「更改广告账户币种/时区」官方原文 | Meta Business Help Center | 未找到 URL | ❌ INACCESSIBLE（多次搜索、试探 ID 均未定位） | — |
| L01-S55 | Meta Blueprint / Meta Certification 课程页 | Meta | https://www.facebook.com/business/learn | ❌ 未访问（只在 S01 页面的导航里看到入口是 "Free lessons" 和 "Meta Certification"） | — |

---

## 二、逐条摘要

### L01-S01 创建业务组合（business portfolio）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 业务组合在 Meta Business Suite（business.facebook.com）里创建，可以用 **Facebook 个人账户或 managed Meta account** 登录。
  - 名称应与对外的公司名一致，因为会在 Meta 各处显示；名称不能含特殊字符。
  - 用 Facebook 个人账户创建时，需要填写姓名和**企业邮箱**，并完成邮箱确认。
  - **一个人最多亲自创建 2 个业务组合**，可以加入的业务组合数量不限。
  - 创建者自动获得 full control（这里仍用旧称），之后可以添加 Page、IG、广告账户、应用、Pixel。
  - **每个业务资产只能归属 1 个业务组合**。
  - 新组合/新广告账户不一定能用全部广告功能，具体看 Business Support Home。
  - 你的联系信息对组合内被添加的人可见。
- 支持结论：组合是资产容器；个人账户与组合的关系；创建上限；资产唯一归属。

### L01-S02 About business portfolios
- 状态 ✅ ｜ 官方机制
- 要点：
  - 业务组合把 Facebook Page、Instagram 账户、**Threads 账户**、广告账户、目录等资产集中管理。
  - 可以在 Facebook、Instagram、Threads 上投广告，与合作伙伴/代理/顾问协作，并添加 system users。
  - 以下事项**必须有业务组合**：使用 Meta Business Suite、月结发票（monthly invoicing）、投放社会议题/选举/政治广告、**域名验证**、发布商屏蔽列表。
  - 内置 Security Center，用于识别安全风险。
- 支持结论：组合的作用；为什么 ToB/ToC 都应该建组合。

### L01-S03 业务组合与资产权限（当前术语的核心来源）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 只有两级访问：**full access** 和 **partial access**，组合层和资产层都适用。
  - 原文写明 "full access (formerly full control)"，**full control 已改称 full access**。
  - 组合层的 partial access 分两种：**Basic**（原 employee 角色，是新加入成员的默认权限，只能操作被分配的资产）和 **Apps and integrations**（原 developer 角色，可以设置 Conversions API、监控事件、编辑应用、创建 token）。
  - **Finance access** 是附加的高级选项，分「查看」和「管理」，涵盖交易、发票、花费、支付方式。给某人 full access 时，finance 可能被默认勾选。
  - **临时访问**：只能是 basic 级别，期限 3～75 天，到期自动移除。
  - 一个人可以对某项资产有 full access，但对整个组合没有 full access。
  - 合作伙伴如果只有 partial access，只能把被授予的那些任务再分配给自己的员工。
- 支持结论：当前官方权限术语；新旧名称对照。

### L01-S04 资产的任务型访问设置
- 状态 ✅ ｜ 官方机制
- 要点：
  - **广告账户**的 partial access 任务包括：**Manage campaigns**（查看广告、创建编辑广告、查看报告）、**View performance**（查看广告、报告）、**Manage Creative Hub mockups**。Full access 对应 **Manage ad accounts**，额外可以控制广告账户的设置、财务和权限。
  - **Page** 的任务分组：Content、Community activity、Messages and calls、Ads、Insights、Revenue、Creator management/content。另有 Full access 和「Full access with partner access」。敏感操作只有最高级别可以做。
  - **Instagram** 的任务：Content、Messages、Community activity、Ads、Insights 等。Full access 可以管理包括广告支付方式在内的一切。
  - **Threads**：从 2026 年 9 月起有独立的任务型权限，不再绑定 IG，正在逐步推出。
  - **Datasets & pixels**：Use events dataset（查看数据、用它做转化广告）和 Manage events dataset（全部设置、事件、用户访问、建受众）。
  - 另有 App、Commerce account、Catalog、WhatsApp account（模板/号码权限）、Custom conversion、Offline event set、Publisher block list 等资产的权限。
- 支持结论：广告账户/像素/页面权限的具体命名；给代理授权应遵循最小权限。

### L01-S05 把广告账户加入业务组合
- 状态 ✅ ｜ 官方机制
- 要点：
  - 有三种方式：**Create a new ad account**、**Add an existing ad account（界面按钮叫 "Claim ad account"）**、**Request access to an ad account**（例如代理使用客户的账户，账户仍留在客户组合里）。
  - 在组合里新建的广告账户**永久属于该组合**，不能删除，也不能转移。加入现有账户也可能是永久移入。
  - **新业务组合只能创建 1 个广告账户**；有广告实际投放并完成付款后，上限升到 3。停用的账户仍占名额。
  - 创建时要填写账户名、**时区、币种**，并选择「My business」还是「Another business or client」。
  - 广告账户只能属于一个组合；属于别人的账户只能申请访问（request access）。也可以由对方在 Ad accounts 页点 **Assign Partner**，输入你的组合 ID。
  - 组合层分配的权限会覆盖资产层权限。
- 支持结论：claim 与 request access 的区别；账户归属不可逆；新组合的创建上限。

### L01-S06 Ad account limits
- 状态 ✅ ｜ 官方机制
- 要点：
  - 一人最多管理 25 个广告账户；一个广告账户最多分配给 25 人。
  - 业务在**完成确认付款前，广告账户创建上限为 1**。
  - 关闭的广告账户不会从组合中删除，仍计入上限。
- 支持结论：上限数字（与 S05 互相印证）。

### L01-S07 在 Ads Manager 创建广告账户
- 状态 ✅ ｜ 官方机制
- 要点：
  - 注册 Facebook 时默认会获得一个**个人广告账户**。
  - 所有广告主在确认付款前都只能有 1 个广告账户 ID。
  - Meta 鼓励管理多个客户/项目的人建业务组合，组合内的账户能用到更高级的广告方案。
  - 投广告前需要有一个 Facebook Page，或者在别人的 Page 上有相应角色。只用 IG 专业号做加热（boost）可以不用 Facebook 账户，但功能受限。
  - 页面提示「Meta Accounts」正在逐步替代 Accounts Center 的入口。
- 支持结论：个人广告账户与组合广告账户的区别。

### L01-S08 非组合广告账户的角色
- 状态 ✅ ｜ 官方机制
- 要点：
  - **不在业务组合里**的广告账户仍使用旧角色：Ad account admin / advertiser / analyst。
  - 添加人员要求对方是 Facebook 好友。
  - 禁止共用 Facebook 账户或创建多人共用的非真实账户。
- 支持结论：「为什么 ToB 不该用个人广告账户」；共享登录违反条款。

### L01-S09 About users
- 状态 ✅ ｜ 官方机制
- 要点：
  - 组合有三类用户：**People**（个人，两层权限体系）、**Partners**（其他企业，比如代理或客户，必须有自己的组合）、**System users**（服务器/软件调用 API，不是所有账户都能使用）。
- 支持结论：people、partners、system users 三者的区别。

### L01-S10 / S11 / S12 合作伙伴（Partners）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 两种合作方式：作为品牌方，**把资产授权给代理**（Give a partner access to your assets）；作为代理，**请求对方分享资产**（Ask a partner to assign you their assets）。
  - 只有拥有组合 full control/full access 的人能看到 **Partners** 菜单并进行分享，操作时需要对方的**组合 ID**。
  - 即使合作伙伴拿到资产的 full control，**也不能把资产再分享给第三方企业**，只有资产所有者能分享。
  - 官方步骤里要求分享前先为组合开启 2FA。
  - 有时需要组合里另一位 full control 的人审批（second admin approval）。
- 支持结论：「客户持有资产 → 分享给代理组合」的官方机制。

### L01-S13 / S14 System users
- 状态 ✅ ｜ 官方机制
- 要点：
  - System user 代表发起 API 调用的服务器或软件，分 **admin system user** 和 **regular system user**。
  - 最佳实践：按用途各建一个 system user，最小权限；admin system user 的 token 要严格保管。
  - 开发者文档仍用 "Business Manager" 旧称，说明官方文档的命名并不统一。
  - 代表真实用户操作时应走 Facebook Login（OAuth），不应使用 system user token。
- 支持结论：CRM / Conversions API 集成应使用 system user，而不是个人账号。

### L01-S15 组合安全最佳实践
- 状态 ✅ ｜ 官方机制
- 要点：
  - 移除 90 天未登录的用户；关闭一年没投过广告的闲置广告账户（**广告账户不能从组合中删除**）。
  - 移除没开 **passkey 或 2FA** 的用户；移除使用公共邮箱域名的用户。
  - full control 人数尽量控制在 **10 人以内**；建议（不强制）有 **2 位**活跃的 full control 管理员，敏感操作需要第二位管理员审批。
  - 可以开启 peer approval（广告发布前的同伴审核）。
  - 可以导出人员权限报表和 business history 做审计。
  - 2FA 建议用验证器 App 并保存恢复码。
  - 本页仍用 "full control" 旧称，与 S03 的 "full access" 并存。
- 支持结论：安全清单；新旧术语在帮助中心混用。

### L01-S16 / S17 Security Center 与 2FA 要求
- 状态 ✅ ｜ 官方机制
- 要点：
  - Security Center 可以：要求 2FA、添加第二位 full control 管理员、查看商家验证状态。
  - S16 原话是 2FA 对 90 天及以上的组合是必须的；S17 的说法更细：90 天以内的组合可选，**部分**超过 90 天的组合由 Meta 自动强制，强制后不能关闭。
  - 设置路径：Settings → Business portfolio info → Business options → Two-factor authentication，选项为 Admins only / Everyone / No one。
  - 无痕浏览或关闭浏览器时清除记录，会导致每次登录都要输入验证码；第三方工具也需要重新输入验证码。
- 支持结论：2FA 要求的细节；两篇官方文章表述不一致。

### L01-S18 Page 访问（组合内）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 组合内 Page 有三级访问：**partial access（business tools only）**、**partial access（business tools and Facebook）**、**full control**。Page 这里仍然叫 full control。
  - 「Business tools only」只能在 Meta Business Suite 和 Ads Manager 里操作，不能在 Facebook 上切换成以 Page 身份行动。
  - Leads 任务包括下载线索和创建线索广告，对 ToB 很关键。
  - Page 必须至少有 1 人拥有 full control，否则会被停用并排期删除。
  - Page 或 IG 权限不足会导致 Ads Manager 报错，无法创建或编辑广告。
  - 不在组合里的 Page 使用另一套访问体系（新版 Pages 体验）。
- 支持结论：Page 权限名称；线索权限；常见报错原因。

### L01-S19 / S20 / S21 Instagram 与资产连接
- 状态 ✅ ｜ 官方机制
- 要点：
  - 只有 **Instagram 专业账户**（business 或 creator）能加入组合，个人号会在流程中被提示转换。
  - **每个 IG 账户只能属于一个组合**；IG 要和 Page 连接，必须在**同一组合**里，且操作者对 Page 有 full control。
  - IG 一旦连接 Page，**对其中任一资产有访问权的人都能管理两者**，这是一个安全隐患。
  - 资产放在同一组合里**不等于**已直接连接；交叉发帖、统一收件箱等功能需要直接连接。
  - 只有能访问与 IG 关联的广告账户的人，才能用该 IG 投广告。
  - 断开 Page 和 IG 的连接，可能导致 Meta Verified 订阅被取消。
- 支持结论：IG 关联规则；「Page 连错组合」类故障的原因。

### L01-S22 / S23 / S24 Pixel、Dataset 与数据源
- 状态 ✅ ｜ 官方机制
- 要点：
  - Pixel 的数据进入 **dataset**；dataset 把网站、App、线下、消息事件合并到一处（Events Manager）。dataset ID 可以像 pixel ID 一样用于配置 Pixel 或 Conversions API。
  - 在组合内创建 dataset 需要组合 full access；**dataset 不能删除，也不能转移到其他组合**。
  - 一个组合最多 100 个 dataset。
  - 有人代管广告、有多个网站或产品线时，Meta 建议在组合内创建 dataset。
  - 组合里的「数据源」包括 Catalogs、Datasets & pixels、Offline event sets、Custom conversions、Shared audiences、Business creative folders。
- 支持结论：Pixel 必须由品牌方组合创建，否则由代理创建后无法迁回。

### L01-S25 Shared audiences
- 状态 ✅ ｜ 官方机制
- 要点：
  - 自定义受众和类似受众可以分享给其他广告账户或代理，**双方都要有业务组合**。
  - 所有者删除受众后，接收方的受众也会被删除，相关广告组会暂停。
  - 接收方不能再转分享；保存的受众（saved audiences）不能分享；禁止出售受众。
- 支持结论：受众共享规则。

### L01-S26 Catalogs
- 状态 ✅ ｜ 官方机制
- 要点：
  - 目录在 **Commerce Manager** 中管理，目录类型创建后**不能更改**。
  - 可以给他人或合作企业分配目录访问权限，也可以连接 dataset。
  - 支持 Products、Professional services、Apps and software 等类型。
- 支持结论：ToC 预售可能用到目录；ToB 通常不需要。

### L01-S27 域名验证
- 状态 ✅ ｜ 官方机制
- 要点：
  - 免费，有三种方式：meta tag、上传 HTML 文件、DNS TXT 记录。
  - 用于声明域名所有权，并控制链接预览和广告链接的编辑权限（可以指定哪些 Page 有编辑权）。
  - 页面开头介绍了 **Meta Verified for businesses 是付费订阅**（带认证徽章、增强支持、防冒充），与域名验证不是一回事。
- 支持结论：域名验证的作用；和 Meta Verified 的区别。

### L01-S28 / S29 商家验证（Business verification）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 用来确认组合属于合法注册的企业，并证明操作者是授权代表。
  - 某些功能可能需要它：更快提升每日花费上限、开发者 Advanced Access、成为 Meta Business Partner、WhatsApp Business Platform 部分功能、美国政治类广告、**中国地区代理访问共享账户**等。
  - 只有组合 **full control** 才能发起，入口在 Security Center。也可能看到 "Ineligible for verification"。
  - 网站必须能访问且使用 HTTPS；可以通过邮箱、电话、短信、WhatsApp 或**域名验证**确认关系。审核最长约 14 个工作日；修改商家信息后需要重新验证。
  - **商家验证 ≠ Meta Verified**，验证后不会获得徽章。
  - 帮助中心目录里有一处写成 "Organization verification"，正文标题仍是 "Business verification"。
- 支持结论：商家验证与 Meta Verified 的区别；ToB 跨境注意事项。

### L01-S30 无法添加或连接资产的排错
- 状态 ✅ ｜ 官方机制
- 要点：
  - Page、广告账户、目录已经在另一个组合里时，只能申请共享访问，或请对方把你加为合作伙伴。
  - 已经属于某组合的广告账户**不能转移**到另一个组合。
  - 个人广告账户只有满足特定条件才能加入组合；由第三方管理支付的账户不能迁移。
  - 申请 Page 访问的前提是你的企业没有被限制投放广告。
  - 没有人拥有 full control 时，可以提交申请来获取 full control。
- 支持结论：「看不到广告账户」「Page 在错的组合里」等常见故障。

### L01-S31 / S32 Settings 与 Meta Business Suite
- 状态 ✅ ｜ 官方机制
- 要点：
  - 原来的 Business settings 现在是 **Meta Business Suite 中的 Settings**，分为：Users（people/partners/system users）、Accounts（Pages、广告账户、应用、IG、Threads、commerce、Pixel、WhatsApp）、Data sources、Brand safety（域名、屏蔽列表）、Payments、Security center、Requests、Business info 等。
  - Meta Business Suite 是免费工具，用于管理 Facebook、Instagram、Threads、WhatsApp 的内容、收件箱、洞察，也能创建简单广告。复杂广告推荐用 **Ads Manager**。
  - 「All tools」入口包含 Ads Manager、Events Manager、Business Support Home、Billing & payments 等。
- 支持结论：工具地图（Business Suite / Settings / Ads Manager / Events Manager / Commerce Manager 的分工）。

### L01-S33 业务支付方式
- 状态 ✅ ｜ 官方机制
- 要点：
  - 业务支付方式加在组合的 Billing & payments 中，可以设为广告账户的主支付方式。
  - 只有组合 full access 或有 finance 权限的人才能修改。
- 支持结论：支付方式应该挂在品牌方组合下。

### L01-S34 / S35 / S36 Business Support Home 与限制、封禁
- 状态 ✅ ｜ 官方机制
- 要点：
  - Business Support Home 统一查看组合、广告账户、commerce、目录、Page 的状态，并发起复审。
  - 限制可能作用在四个层级：**业务组合 / 广告账户 / Page / 个人资料**。个人资料受限时，它作为唯一用户的广告账户也可能被停用，但组合里的其他成员可能仍能投放。
  - 触发原因：违反政策、疑似被盗号、**未满足 2FA 要求**、异常支付（失败或拒付率高）等。
  - 处理步骤可能包括：确认身份、完成验证、Secure your account（开启 2FA）、Request review（必须是管理员；次数有限，结果为最终决定）。
  - 因违反政策被停用、且 6 个月内都不符合恢复条件的广告账户无法再恢复。
  - 因异常活动被临时限制时，可能无法添加管理员、合作伙伴或新建广告账户。
- 支持结论：封禁和限制的基础知识，以及排错路径。

### L01-S37 Meta Ad Library
- 状态 ✅（帮助文章）｜ 官方机制
- 要点：
  - Ad Library 是**任何人都能搜索**的广告数据库，包含 Meta 上所有**正在投放**的广告，以及带付费合作标签的品牌内容。
  - 社会议题、选举、政治类广告会存档 7 年，并显示花费和展示区间。
  - 投放到欧盟、巴西、英国的广告展示更多数据（覆盖人数、存档 1 年）。
- 支持结论：竞品调研工具，适合在第一课做练习。

### L01-S38 / S39 Threads 广告
- 状态 ✅ ｜ S38 官方机制，S39 媒体
- 要点：
  - 2025 年春季对所有广告主开放；**2026-01-21 宣布向全球所有用户逐步投放**，初期投放量较低。
  - Threads 版位会自动加入 Advantage+ 和手动版位的广告系列，支持图片、视频、轮播（含 4:5），以及 Advantage+ catalog/app 广告。
  - Threads 账户可以在业务组合里与 FB、IG、WhatsApp 一起管理；Threads 月活超过 4 亿（Meta 自报）。
- 支持结论：Threads 广告的现状。

### L01-S40 WhatsApp Updates 标签广告
- 状态 ✅ ｜ 官方机制
- 要点：
  - 2025-06-16 宣布在 WhatsApp 的 **Updates 标签**中推出 Status 广告、推广频道（Promoted Channels）和频道订阅。
  - 广告不会出现在个人聊天中，个人消息仍为端到端加密，不用于广告。
- 支持结论：WhatsApp 已成为广告版位之一（仅限 Updates 标签）。

### L01-S41 Meta Account（取代 Accounts Center 的入口）
- 状态 ✅ ｜ 官方机制
- 要点：
  - 2026-04-23 宣布：**Accounts Center 将在一年内逐步自动升级为 Meta Account**。
  - Meta Account 支持统一登录、passkey、安全建议；WhatsApp 是否加入可选。
  - 可以为不同 App 使用不同的 Meta Account。
  - 帮助中心多篇文章已提示：「你可能看到 Accounts Center 或 Meta Account settings」。
- 支持结论：Accounts Center 的命名变化；个人账户安全（2FA、passkey）的入口。

### L01-S42 / S43 Meta Verified 与 Meta One
- 状态 ✅（部分正文）｜ 官方机制
- 要点：
  - Meta Verified 是面向创作者和企业的订阅，提供认证徽章、防冒充保护、增强支持等，价格和功能因地区而异。
  - 页面顶部写明「**Meta Verified 的功能现已并入 Meta One**」；Meta One 是一个新的订阅体系，分 Personal、Creator、Business 计划。
  - 企业版入口：facebook.com/business/tools/meta-verified-for-business（未打开）。
- 支持结论：区分 Meta Verified（付费徽章）与商家验证（免费，解锁功能）；命名正在变化。

### L01-S44 Advantage+ placements
- 状态 ✅ ｜ 官方机制
- 要点：
  - 官方建议使用 Advantage+ placements；系统追求的是**整体**最低平均成本，而不是每个版位各自的最低成本。
  - 示例里的版位包含 Facebook、Instagram、Audience Network。
- 支持结论：生态中的 Audience Network 仍是版位（细节留给后续课程）。

### L01-S45 Jon Loomer：让客户把你加为合作伙伴
- 状态 ✅ ｜ 行业经验
- 要点：
  - 客户和代理**各自拥有业务组合**（作者注明 "formerly Business Manager"），由客户把代理添加为合作伙伴。
  - 客户应该分享给代理的资产：Page、IG、WhatsApp/Commerce、**所有 dataset（含 pixel）**、自定义转化、需要用到的受众，以及（尽量）广告账户本身，这样可以保留历史数据。
  - 代理不应以 person/admin 身份加入客户组合，以免客户的历史违规牵连代理和代理的其他客户。
  - 拿不到客户账户时，应为每个客户单独建广告账户。
- 支持结论：代理协作最佳实践。

### L01-S46 Jon Loomer：Advertising Settings
- 状态 ✅（前半部分）｜ 行业经验
- 要点：
  - 广告账户层面有 Advertising Settings：Industry（最多选 2 个）、Account Controls（受众控制、账户级版位排除）、Value Rules，以及数据集/像素连接情况。
  - 作者建议除非确有必要，不要在账户层排除版位。
- 支持结论：账户级设置的存在（细节留给后续课程）。

### L01-S47 币种和时区（从业者转述）
- 状态 🟡 仅搜索摘要 ｜ 合理推断
- 要点（两个站点一致，都称引用 Meta 帮助中心）：
  - 可以在 Ads Manager 的 Payment settings → Business info → Edit 中修改币种或时区，但这**并不是原地修改**：系统会**新建一个广告账户**，旧账户关闭、广告停止，且不能重新启用。
  - 币种每 60 天只能改一次，且要求没有未结余额；使用月结发票的账户不能改币种。
  - 新账户默认时区为太平洋时间。
- 支持结论：「币种和时区实际上不可变」。官方原文未找到，教学时应表述为「改了等于换一个新账户」。

### L01-S48 DashOps：合作伙伴访问
- 状态 🟡 ｜ 行业经验
- 要点：
  - 文章称 Meta 帮助页已经统一使用 business portfolio，并整理了新旧称呼：full access/full control、basic/employee、apps and integrations/developer。
  - 建议代理默认只给 partial access 加 Manage campaigns。
  - 强调合作伙伴即使有 full control 也不能再分享资产。
- 支持结论：与 S03、S11 互相印证。

### L01-S49 Managed Meta accounts
- 状态 🟡 ｜ 官方机制（仅摘要）
- 要点：
  - 组织可以用 SSO 管理 **managed Meta account**，员工用工作凭证使用 Business Suite，不必用个人 Facebook 账户。
  - 账户由 Organization Manager 管理（S01 也提到）。
- 支持结论：大型 ToB 企业可以考虑把员工登录与个人社交账户分开（需要进一步核实可用性）。

### L01-S50 Meta Account 的连接体验
- 状态 🟡 ｜ 官方机制（仅摘要）
- 要点：
  - 2026 年初起取消「Logging in with profiles」选项，同一 Meta Account 内的资料默认可以互相登录；部分 FB/IG 资料可能被移到不同的 Meta Account。
- 支持结论：个人账户层变化（这部分只做提示，不深讲）。

### L01-S51 命名时间线（Outfeed AI）
- 状态 🟡 ｜ 合理推断
- 要点：
  - 文章称 2023 年 9 月帮助中心仍写 "Business Manager"，到 2024 年 11 月已称 business portfolio，并说「正逐步升级 Business settings」。
  - Meta 没有公布具体的改名日期。
- 支持结论：改名大约发生在 2023～2024 年（推断）。

### L01-S52 版位（Wevion）
- 状态 🟡 ｜ 合理推断
- 要点：
  - 文章称 2026 年的版位覆盖 Facebook、Instagram、Threads、Messenger、Audience Network。
  - 文章称根据 Meta 开发者更新日志，Messenger Stories 版位于 2026-10-27 起移除，Instagram Explore feed 版位正在退役。**以上均未经官方核实。**
- 支持结论：仅作提示，具体以后续课程核实为准。

### L01-S53 / S54 / S55 无法访问
- S53：Ad Library 工具本体是 JS 应用，只抓到标题；功能说明改用 S37。
- S54：「更改币种/时区」的官方帮助文章没能找到具体 URL，用 S05（创建时需选择时区和币种）加 S47（从业者转述）替代。
- S55：Blueprint 课程页未访问；Meta 官网导航显示学习入口叫 "Free lessons" 和 "Meta Certification"（见 S01 页面导航）。
