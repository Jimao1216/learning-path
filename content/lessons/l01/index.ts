import type { Lesson } from '../../schema';

/**
 * Lesson 01 · Meta 商业生态、资产与权限
 * Research log: resources/research/lesson-01-research.md · Sources: resources/sources/lesson-01-sources.md
 * Facts verified 2026-12-21. Citations use [[L01-Sxx]].
 */
const lesson: Lesson = {
  id: 'l01',
  version: 1,
  lastVerified: '2026-12-21',
  researchDoc: 'resources/research/lesson-01-research.md',
  objectives: [
    '说清楚个人账号、Business Portfolio、Meta Business Suite、Ads Manager、Events Manager 等之间的关系，并知道每件事该去哪个工具做',
    '画出一家公司投放 Meta 广告所需的资产地图，解释每个资产的作用，以及哪些决定“一旦做了就不可逆”',
    '区分“归属（ownership）”与“访问（access）”，判断代理商合作中的资产风险',
    '按“最小够用”原则，为代理商、同事、财务、系统集成分配权限',
    '排查“看不到广告账户”“加不进 IG”“个人号被限制”等常见问题',
  ],
  scenario: {
    title: 'Nova Robotics 的第一周',
    md: `你刚加入 **Nova Robotics** 负责海外增长。公司有两条业务线：

- **Nova Arm**（ToB）：单价数万美元的协作机器人，面向欧美制造企业，目标是获取**销售线索**，由海外代理商协助投放，线索进入 CRM 跟进。
- **Nova Pal**（ToC）：即将发布的消费级桌面机器人，需要官网引流、邮箱订阅、Discord 社群和**预购**。

老板希望下周一就开始在 Meta 上投广告。在你花第一分钱之前，有些决定必须先做对——而且其中几个，**做了就改不回来**。`,
  },
  steps: [
    // ─────────────────────────────── 1
    {
      id: 'hook',
      title: '一个“很省事”的提议',
      kind: 'hook',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'boss', text: '代理商那边说了，广告账户、Pixel 他们都可以帮我们建好，我们只管付钱、看效果。省事吧？下周一能上吗？' },
            { who: 'agency', text: '对，我们直接在我们的 Business Manager 里给你们开户，账户、Pixel 统一管理，效率最高。' },
            { who: 'you', text: '（听起来确实省事……但好像哪里不对？）' },
          ],
        },
        {
          type: 'check',
          id: 'hook-predict',
          mode: 'predict',
          prompt: '先凭直觉判断：接受这个提议，**最大**的风险是什么？',
          options: [
            { id: 'a', text: '代理商可能会多收服务费', feedback: '商务条款确实要谈，但这是可以协商、可以改的。这一课要讨论的风险更“结构性”——有些东西签了就改不回来。' },
            { id: 'b', text: '广告账户和 Pixel 归代理商所有，合作结束时，账户历史和转化数据可能无法带走', correct: true, feedback: '你抓住了关键。在 Meta 的规则里，“谁的组合创建了资产，资产就归谁”，而且广告账户和 dataset（Pixel）都不能转移。后面你会用模拟器亲自推演。' },
            { id: 'c', text: '代理商的账户投放效果会比较差', feedback: '账户归谁和投放效果没有直接关系。真正的问题在于：花钱积累的历史数据、转化信号最终属于谁。' },
            { id: 'd', text: '没有风险，大公司都是这么做的', feedback: '现实中确实很多公司这样做——也有很多公司在换代理时发现账户、Pixel、历史数据都拿不回来。“常见”不等于“正确”。' },
          ],
          explain: '这节课结束时，你要能给老板一个有理有据的答复：**哪些可以交给代理商做，哪些必须握在自己手里，以及怎样授权最安全。**',
        },
        {
          type: 'md',
          md: `要回答这个问题，你需要三块拼图：

1. **生态**：Meta 有哪些平台、哪些工具，它们是什么关系？
2. **资产**：投放广告需要哪些“零件”？谁能拥有它们？哪些决定不可逆？
3. **权限**：怎样让别人*使用*你的资产，而不*拥有*它们？

我们按这个顺序走。`,
        },
      ],
    },
    // ─────────────────────────────── 2
    {
      id: 'surfaces',
      title: '你的广告会出现在哪里',
      kind: 'learn',
      blocks: [
        {
          type: 'md',
          md: `先建立全局视角。你在 Meta 投一条广告，它可能出现在多个 App 里——但背后是**同一套广告系统、同一个广告账户**在决定给谁看。

| 平台 | 广告出现在哪里（简化） | 对你的业务意味着什么 |
|---|---|---|
| **Facebook** | Feed、Reels、Stories、视频、搜索结果等 | 覆盖面最广，ToB 决策者也在用 |
| **Instagram** | Feed、Stories、Reels、Explore 等 | ToC 新品的主战场之一，视觉驱动 |
| **Threads** | Feed 中的广告；2026 年 1 月起向全球用户逐步投放，并自动纳入 Advantage+ 与手动版位 [[L01-S38]] | 新兴版位，信息流文字+图片为主 |
| **Messenger / WhatsApp** | WhatsApp 在 Updates 标签提供 Status 广告，个人聊天中**没有**广告 [[L01-S40]]；两者也常作为“点击后开启对话”的目的地 | 适合需要沟通的高客单价咨询 |
| **Audience Network** | Meta 合作的第三方 App 和网站 [[L01-S44]] | 量大、便宜，但流量质量需要盯紧 |

具体版位列表会持续变化，以 Ads Manager 中当前显示为准。版位的选择策略在 Lesson 09 展开。`,
        },
        {
          type: 'check',
          id: 'surfaces-check',
          mode: 'check',
          prompt: 'Nova Pal 想在 WhatsApp 上做推广。根据 Meta 公布的信息，下面哪种说法正确？',
          options: [
            { id: 'a', text: '可以把广告插入用户和好友的私聊对话中', feedback: 'Meta 明确说明个人聊天中不会出现广告 [[L01-S40]]。' },
            { id: 'b', text: 'WhatsApp 的广告出现在 Updates 标签（如 Status 广告），也可以用广告把人引导进入与品牌的 WhatsApp 对话', correct: true, feedback: '正确。Status 广告在 Updates 标签中 [[L01-S40]]；“点击发消息”类广告则把 WhatsApp 作为对话目的地。' },
            { id: 'c', text: 'WhatsApp 和 Meta 广告系统无关，必须单独开户', feedback: 'WhatsApp 是 Meta 技术家族的一部分，相关资产（WhatsApp 账户）可以纳入 Business Portfolio 统一管理 [[L01-S04]]。' },
          ],
          explain: '记住一个核心概念：**多个平台，一个广告系统。** 你在一个广告账户里设置目标和预算，系统决定在哪个平台、哪个版位、给哪个人展示。这也是后面讲竞价与算法（Lesson 04–05）的基础。',
        },
      ],
    },
    // ─────────────────────────────── 3
    {
      id: 'container-and-tools',
      title: '一个容器，一组工具',
      kind: 'learn',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'you', text: '我搜了一下教程，有人说 Business Manager，有人说 Business Suite，还有 Business Portfolio……这是三个不同的东西吗？' },
            { who: 'mentor', text: '这是新手最常见的困惑，因为 Meta 这几年改了很多名字。先记住一个比喻：**Business Portfolio 是“公司档案柜”，其他都是“用这个档案柜干活的工具”。**' },
          ],
        },
        {
          type: 'md',
          md: `### 三层关系

1. **个人账号**（Facebook 个人账号，或 managed Meta account）：代表“一个人”。你用它登录，Meta 用它确认是谁在操作 [[L01-S01]]。
2. **Business Portfolio（业务组合，旧称 Business Manager）**：代表“一家公司”。它是一个**容器**，集中拥有并管理 Page、Instagram 账号、广告账户、dataset、目录等资产，以及能访问这些资产的人和合作伙伴 [[L01-S02]]。
3. **工具**：在容器之上完成具体工作的界面。

| 工具 | 你用它来做什么 |
|---|---|
| **Meta Business Suite** | 管理 Page / IG / Threads 的内容、消息、洞察；其中的 **Settings**（原 Business Settings）用于管理人员、资产、合作伙伴、支付、安全 [[L01-S31]] [[L01-S32]] |
| **Ads Manager** | 创建与管理广告、查看广告效果（本课程的主要工作台）[[L01-S32]] |
| **Events Manager** | 管理 dataset / Pixel / Conversions API，查看转化事件 [[L01-S23]] |
| **Commerce Manager** | 管理商品目录（catalog）[[L01-S26]] |
| **Ad Library** | 公开数据库，任何人都能搜索正在投放的广告 [[L01-S37]] |
| **Business Support Home** | 查看账户状态、限制原因，申请复审 [[L01-S34]] |
| **Accounts Center → Meta Account** | 管理个人登录、2FA 等个人账号设置（2026 年起逐步升级为 Meta Account）[[L01-S41]] |

几件事**必须**有 Business Portfolio 才能做：使用 Business Suite、月结发票、域名验证、社会议题/政治类广告等 [[L01-S02]]。所以无论 ToB 还是 ToC，第一步都是建立公司自己的组合。`,
        },
        {
          type: 'callout',
          tone: 'warn',
          title: '旧教程正在误导你：新旧名称对照',
          md: `| 你在旧教程里看到的 | 现在官方叫法 |
|---|---|
| Business Manager | **Business portfolio** [[L01-S01]] |
| Business Settings | **Meta Business Suite 中的 Settings** [[L01-S31]] |
| Admin / full control | **Full access**（官方写明 “formerly full control”；部分页面和 Page 权限中仍写 full control）[[L01-S03]] |
| Employee | **Basic**（partial access 的一种）[[L01-S03]] |
| Developer | **Apps and integrations** [[L01-S03]] |
| Pixel | **Dataset**（Pixel 是 dataset 的数据来源之一）[[L01-S23]] |
| Accounts Center | **Meta Account**（逐步迁移中）[[L01-S41]] |

搜索资料时，同时用新旧两种名称；判断一篇教程是否过时，看它用的是哪套术语。`,
        },
        {
          type: 'widget',
          id: 'tool-finder',
          widget: 'ChoiceDrill',
          props: {
            kicker: '快速检索练习',
            title: '这件事，去哪个工具做？',
            sub: '真实工作中，你经常要在几秒内判断“该打开哪个后台”。每题选一个工具，选错会告诉你原因。',
            layout: 'chips',
            items: [
              {
                id: 't1',
                prompt: '看看竞争对手（另一家机器人公司）最近在投什么广告',
                options: [
                  { id: 'lib', text: 'Ad Library', correct: true, feedback: 'Ad Library 是公开数据库，不需要对方授权就能搜索 [[L01-S37]]。Lesson 14 会专门练习。' },
                  { id: 'am', text: 'Ads Manager', feedback: 'Ads Manager 只能看到你有权限的广告账户。' },
                  { id: 'em', text: 'Events Manager', feedback: 'Events Manager 管理的是你自己的转化数据。' },
                  { id: 'set', text: 'Business Suite Settings', feedback: 'Settings 管理的是你自己组合里的人员和资产。' },
                ],
              },
              {
                id: 't2',
                prompt: '给新入职的设计师开通权限，并把代理商添加为合作伙伴',
                options: [
                  { id: 'lib', text: 'Ad Library', feedback: 'Ad Library 只用于查询广告。' },
                  { id: 'am', text: 'Ads Manager', feedback: 'Ads Manager 用于做广告。人员与合作伙伴在组合的 Settings 中管理。' },
                  { id: 'set', text: 'Business Suite Settings', correct: true, feedback: 'Settings 中的 Users（People / Partners / System users）和 Accounts 区块就是干这个的 [[L01-S31]]。' },
                  { id: 'em', text: 'Events Manager', feedback: 'Events Manager 可以设置 dataset 的访问，但人员与合作伙伴的整体管理在 Settings。' },
                ],
              },
              {
                id: 't3',
                prompt: '检查官网的“预约演示”表单提交后，Meta 有没有收到 Lead 事件',
                options: [
                  { id: 'am', text: 'Ads Manager', feedback: 'Ads Manager 能看到“结果”，但要排查事件是否被正确接收，应该去事件的“源头”。' },
                  { id: 'em', text: 'Events Manager', correct: true, feedback: 'Dataset、Pixel、Conversions API 的事件都在 Events Manager 中查看与诊断 [[L01-S23]]。Chapter 04 会深入。' },
                  { id: 'cm', text: 'Commerce Manager', feedback: 'Commerce Manager 管理商品目录，不管事件。' },
                  { id: 'bsh', text: 'Business Support Home', feedback: 'Business Support Home 用于账户状态与限制。' },
                ],
              },
              {
                id: 't4',
                prompt: '广告账户突然显示“受限”，想知道原因并申请复审',
                options: [
                  { id: 'bsh', text: 'Business Support Home', correct: true, feedback: '在 Account status overview 中查看限制原因与可采取的措施 [[L01-S34]] [[L01-S36]]。' },
                  { id: 'set', text: 'Business Suite Settings', feedback: 'Settings 管理人员与资产；账户状态与复审在 Business Support Home。' },
                  { id: 'am', text: 'Ads Manager', feedback: 'Ads Manager 会提示账户有问题，但处理入口在 Business Support Home。' },
                  { id: 'lib', text: 'Ad Library', feedback: 'Ad Library 只用于查询广告。' },
                ],
              },
              {
                id: 't5',
                prompt: '为 Nova Pal 预购建立商品目录，用于后续的商品广告',
                options: [
                  { id: 'cm', text: 'Commerce Manager', correct: true, feedback: '目录在 Commerce Manager 中创建与管理；注意目录类型创建后不能更改 [[L01-S26]]。' },
                  { id: 'em', text: 'Events Manager', feedback: 'Events Manager 管事件，不管商品。' },
                  { id: 'am', text: 'Ads Manager', feedback: 'Ads Manager 使用目录投放广告，但目录本身在 Commerce Manager 中管理。' },
                  { id: 'set', text: 'Business Suite Settings', feedback: 'Settings 的 Data sources 中能看到目录并分配权限，但创建和管理商品在 Commerce Manager。' },
                ],
              },
              {
                id: 't6',
                prompt: '为自己的个人账号开启两步验证（2FA）',
                options: [
                  { id: 'acc', text: 'Accounts Center / Meta Account', correct: true, feedback: '2FA 是“人”的设置，在个人账号的 Accounts Center（逐步升级为 Meta Account）中开启 [[L01-S41]]。组合管理员可以在 Settings 中“要求”成员开启 2FA [[L01-S17]]。' },
                  { id: 'set', text: 'Business Suite Settings', feedback: '这里可以“要求”成员开启 2FA，但开启本身是在个人账号设置中完成的。' },
                  { id: 'am', text: 'Ads Manager', feedback: '2FA 与广告无关，是个人账号安全设置。' },
                ],
              },
            ],
          },
        },
      ],
    },
    // ─────────────────────────────── 4
    {
      id: 'assets',
      title: '资产：广告运转需要哪些“零件”',
      kind: 'learn',
      blocks: [
        {
          type: 'md',
          md: `下面是投放 Meta 广告会用到的主要资产。理解它们的方法是问：**它“装着”什么？丢了会损失什么？什么时候才需要它？**

| 资产 | 它是什么 | 它装着什么价值 | 什么时候需要 |
|---|---|---|---|
| **广告账户（Ad Account）** | 花钱、建广告的地方。创建时就要选定**时区和币种** [[L01-S05]] | 所有广告结构、历史表现数据、账单记录 | 投放的基本前提 |
| **支付方式** | 挂在组合的 Billing & payments 下 [[L01-S33]] | 财务控制权 | 投放的基本前提 |
| **Facebook Page** | 品牌在 Facebook 上的身份，广告通常以 Page 的名义出现 | 粉丝、评论、品牌口碑 | 绝大多数品牌广告都需要 |
| **Instagram 专业账号** | 品牌在 IG 上的身份。只有专业账号能加入组合，与 Page 连接后才能以品牌身份投放 [[L01-S19]] [[L01-S20]] | 粉丝、内容 | 想以品牌 IG 身份出现时 |
| **Dataset（含 Pixel / Conversions API）** | 接收网站、App、线下、CRM 等转化事件的“数据容器” [[L01-S23]] | 转化历史——算法学习“什么样的人会转化”的原材料 | 要衡量/优化网站或 CRM 转化时（对 Nova 两条业务线都关键） |
| **域名（Domain）验证** | 证明官网属于你，控制谁能编辑指向你网站的链接 [[L01-S27]] | 品牌安全 | 推荐尽早完成，引流到官网时尤其重要 |
| **其他** | 商品目录、自定义受众、App、WhatsApp 账户等 [[L01-S24]] | 视业务而定 | 商品广告、再营销、消息广告等场景 |

不是每个资产都要“开户当天”配齐；但 Nova 两条业务线都要引流到官网并衡量线索/预购，所以前六项都需要提前规划。`,
        },
        {
          type: 'check',
          id: 'assets-predict',
          mode: 'predict',
          prompt: '你认为下面哪些操作在 Meta 中是**不可逆**的？（多选，凭直觉先猜）',
          multiple: true,
          options: [
            { id: 'a', text: '在某个 Business Portfolio 中创建的广告账户，之后想移到另一个组合', correct: true, feedback: '不可逆。组合中创建的广告账户永久属于该组合，不能删除或转移，只能关闭 [[L01-S05]] [[L01-S15]]。' },
            { id: 'b', text: '把 dataset / Pixel 转移到另一个组合', correct: true, feedback: '不可逆。Dataset 不能删除，也不能转移到其他组合，只能“共享”访问 [[L01-S22]]。' },
            { id: 'c', text: '更换一个 Page 的管理员', feedback: '这是可以调整的。只要有 full control 的人操作，Page 的访问可以增删；Page 也可以从一个组合移除后加入另一个组合 [[L01-S18]] [[L01-S30]]。' },
            { id: 'd', text: '改掉广告账户的时区和币种', correct: true, feedback: '实际上不能“原地修改”。Meta 帮助中心说明创建时需选择时区与币种 [[L01-S05]]；多个从业者来源称修改会产生新的广告账户、关闭旧账户 [[L01-S47]]——我们没有找到官方原文，属于**合理推断**。效果上，等于丢掉旧账户的积累。' },
          ],
          explain: `三个“一次性决定”，开户前必须想清楚：

1. **广告账户在谁的组合里创建** → 永远属于那个组合。
2. **Dataset 在谁的组合里创建** → 永远属于那个组合。
3. **广告账户的时区与币种** → 选错几乎等于换账户。

ToB 实例：Nova Arm 主要投欧美，财务按美元结算——时区选总部还是目标市场？关键是**和你的报表、CRM 的日界线保持一致**，否则每天的线索数会对不上（Lesson 20 会讲数据对账）。`,
        },
        {
          type: 'md',
          md: `### 还有几条“硬规则”

- **每个资产只能属于一个 Business Portfolio**（Page、IG、广告账户、目录皆如此）[[L01-S01]] [[L01-S19]]。所以“被别人的组合占着”是添加资产失败的常见原因 [[L01-S30]]。
- 一个人最多**亲自创建 2 个**组合，加入别人的组合数量不限 [[L01-S01]]。
- **新组合一开始只能创建 1 个广告账户**；有了投放和成功付款后上限升到 3，此后随花费提升。关闭的账户仍占名额 [[L01-S05]] [[L01-S06]]。
- 同一个组合里的 Page 和 IG **不会自动连接**，需要直接连接 [[L01-S21]]；连接后，能访问其中一方的人就能管理两者 [[L01-S20]]。`,
        },
        {
          type: 'reveal',
          id: 'why-irreversible',
          prompt: '停下来想一想：Meta **为什么**要把广告账户和 dataset 设计成不能转移？对平台来说有什么好处？',
          answerMd: `Meta 没有公开解释具体原因，以下是**合理推断**（不是官方说法）：

- **责任与合规可追溯**：广告账户里有花费、账单和政策违规记录。如果能随意转移，违规账户可以“洗白”，责任主体也会变得模糊。
- **数据归属清晰**：Dataset 里是网站访客的行为数据。数据由谁收集、在谁的条款下使用，需要明确的主体。
- **安全**：资产越容易转移，被盗号后整体“搬走”的风险越大。

对你来说，结论很实际：**既然不能转移，就必须从一开始就在正确的地方创建。**`,
        },
      ],
    },
    // ─────────────────────────────── 5
    {
      id: 'ownership',
      title: '归属 vs 访问：推演一次换代理商',
      kind: 'explore',
      blocks: [
        {
          type: 'md',
          md: `现在把前面的规则放进真实情境。这一步的核心概念只有一个：

> **归属（Ownership）**：资产在谁的组合里。决定了“最终谁说了算”，而且部分资产无法转移。
> **访问（Access）**：别人被允许对资产做哪些事。可以随时授予、调整、收回。

代理商、员工、外包，**都只需要访问，不需要归属。** 下面用模拟器验证这句话。`,
        },
        { type: 'widget', id: 'ownership-sim', widget: 'OwnershipSim' },
        {
          type: 'md',
          md: `### 让别人用你的资产：三种方式

| 方式 | 发生了什么 | 适用 |
|---|---|---|
| **Partner 共享**（Settings → Partners） | 你保留归属，把指定资产的指定权限授予代理商的**组合**；对方再把权限分配给自己的员工 [[L01-S11]] | ✅ 与代理商合作的标准方式 |
| **Request access**（申请访问） | 对方申请使用你的资产，资产仍留在你的组合里 [[L01-S05]] [[L01-S12]] | ✅ 代理商主动发起的同类操作 |
| **Claim**（Add an existing ad account） | 把一个**尚未属于任何组合**的账户（例如某人的个人广告账户）**移入**发起方的组合——所有权转移，通常不可逆 [[L01-S05]] | ⚠️ 只在“把公司自己的资产收归公司组合”时使用 |

三个重要细节：

- 已经属于某个组合的广告账户，其他组合**无法 claim**，只能申请访问 [[L01-S05]]。所以风险集中在两种情况：**资产一开始就建在别人的组合里**，或**有价值的个人广告账户被别人的组合 claim 走**。

- 合作伙伴**即使拿到某个资产的 full access，也不能把它再分享给其他企业** [[L01-S11]]。
- 你需要对方的 **Business Portfolio ID**，而且只有在你的组合中拥有 full access 的人才能操作分享 [[L01-S11]]。`,
        },
        {
          type: 'check',
          id: 'claim-check',
          mode: 'check',
          prompt: 'Nova 创始人早年用自己的**个人广告账户**推广过 Page，积累了一些投放历史，这个账户还没加入任何组合。代理商说：“把这个账户 **claim** 到我们的组合里，我们直接接着用。” 你应该怎么做？',
          options: [
            { id: 'a', text: '同意，反正都是为了投放', feedback: 'Claim 会把账户的**所有权**移入代理商组合，而组合内的广告账户无法再转出 [[L01-S05]]。这是本课最需要避免的操作。' },
            { id: 'b', text: '拒绝；如果要继续用这个账户，由**我们自己的组合**把它加进来（若满足加入条件），再通过 Partners 共享给代理商', correct: true, feedback: '正确。先让资产归属公司组合，再让代理商通过共享获得使用权 [[L01-S05]] [[L01-S11]]。（个人广告账户需满足一定条件才能加入组合；不满足时，在公司组合新建账户即可。）' },
            { id: 'c', text: '把我们组合的管理员账号密码发给代理商', feedback: '共享登录凭据违反安全原则，也让你无法区分是谁做了什么操作。应该用 Partner 机制授权。' },
          ],
          explain: '一句话记忆：**Claim 是“搬家”，Share / Request access 是“借钥匙”。** 资产只能搬进你自己的组合；和代理商合作，只借钥匙。',
        },
      ],
    },
    // ─────────────────────────────── 6
    {
      id: 'permissions',
      title: '权限：给每个人“刚好够用”的钥匙',
      kind: 'learn',
      blocks: [
        {
          type: 'md',
          md: `### 谁可以被授权：三类用户 [[L01-S09]]

- **People**：你组合里的个人（同事）。
- **Partners**：另一家企业的组合（代理商、服务商）。你把权限给对方组合，对方再分配给他们的人 [[L01-S10]] [[L01-S11]]。
- **System users**：代表“程序”而不是“人”，用于 API 集成，例如 CRM 回传、Conversions API 服务器 [[L01-S13]] [[L01-S14]]。不会因为某个员工离职而失效。

### 两层权限 [[L01-S03]]

**组合层**（对整个公司档案柜）：
- **Full access**：能管理整个组合，包括人员、资产、设置。
- **Partial access**：
  - **Basic**：新成员默认，只能操作被分配的资产（原 employee）。
  - **Apps and integrations**：可以设置 Conversions API、管理应用与 token（原 developer）。
- 附加：**Finance**（查看或管理交易、发票、支付方式）；**临时访问**（只能是 Basic，期限 3–75 天，到期自动移除）。

**资产层**（对某个具体资产的“任务”）[[L01-S04]]：

| 资产 | 常用任务权限 |
|---|---|
| 广告账户 | **Manage campaigns**（建/改广告、看报告）· **View performance**（只看）· Manage Creative Hub mockups · **Manage ad accounts**（= full access：设置、财务、权限） |
| Page | Content、Messages、Community activity、**Ads**、Insights 等任务；以及 full control [[L01-S18]] |
| Dataset | **Use events dataset**（用于广告、看数据）· **Manage events dataset**（全部设置）|

注意：**组合层授予的权限会覆盖资产层的设置** [[L01-S05]]——给了某人组合 full access，资产层再怎么限制也没用。`,
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'Meta 官方的安全建议（值得照做）',
          md: `- 保持 **2 位**活跃的、可信的 full access 管理员（一个人出问题时另一个还能操作），full access 总人数不超过约 10 人；
- 移除 90 天未登录、未开启 2FA、使用公共邮箱的成员；
- 开启 2FA 要求（Meta 会对部分成立较久的组合自动强制）[[L01-S15]] [[L01-S17]]。`,
        },
        {
          type: 'widget',
          id: 'permission-planner',
          widget: 'ChoiceDrill',
          props: {
            kicker: '情境决策',
            title: '为 Nova Robotics 分配权限',
            sub: '每个角色选一套授权方案。判断标准：能完成工作，且风险最小（最小权限原则）。',
            items: [
              {
                id: 'p-agency',
                prompt: '**海外代理商**：负责 Nova Arm 线索广告的搭建与优化',
                options: [
                  { id: 'a', text: '把代理商的 3 位投手作为 People 加入我们的组合，给 Full access', feedback: '两个问题：用 People 而不是 Partner，代理商人员变动要你来维护；Full access 让外部人员能管理你的人员、支付和所有资产——远超所需。' },
                  { id: 'b', text: '添加代理商为 Partner：广告账户 Manage campaigns；Page 的 Ads 任务（若使用 Instant Forms 线索广告，再加 Page 的 Leads 任务）；dataset 的 Use events dataset', correct: true, feedback: '刚好够用：能建广告、看报告、以 Page 身份投放、使用转化数据优化。Leads 任务用于创建线索广告和下载线索 [[L01-S18]]——只有代理商确实负责表单线索时才给。不能改支付、不能管理人员、不能修改 dataset 设置。合作结束时移除 Partner 即可 [[L01-S04]] [[L01-S11]]。' },
                  { id: 'c', text: '添加代理商为 Partner，所有资产都给 Full access，省得以后反复加权限', feedback: '“省事”是权限过度的最常见理由。即使 full access，合作伙伴也不能把资产转分享给他人 [[L01-S11]]，但能修改设置、财务等敏感项。' },
                ],
              },
              {
                id: 'p-crm',
                prompt: '**CRM 集成**：工程师要把“合格线索 / 成交”从 CRM 自动回传给 Meta（Conversions API）',
                options: [
                  { id: 'a', text: '用你的个人账号生成访问 token 给工程师', feedback: '个人 token 绑定在你个人身上：你离职、改密码或被限制时，回传会中断；也无法区分人和程序的操作。' },
                  { id: 'b', text: '创建 System user，只分配相关的 dataset 权限，由它生成 token', correct: true, feedback: 'System user 就是为“程序对接”设计的，独立于任何员工，并且可以只授予必要资产 [[L01-S13]] [[L01-S14]]。负责配置的工程师可以在组合层获得 Apps and integrations 权限 [[L01-S03]]。' },
                  { id: 'c', text: '给工程师组合 Full access，让他自己看着办', feedback: '工程师需要的是“集成能力”，不是“管理整个公司资产”的能力。Apps and integrations 才是对应的权限 [[L01-S03]]。' },
                ],
              },
              {
                id: 'p-ceo',
                prompt: '**CEO**：想随时看到广告花费和效果，但不会自己操作广告',
                options: [
                  { id: 'a', text: '组合 Full access + Finance，老板嘛', feedback: '职位高不等于需要高权限。权限越大，账号被盗时的损失越大——高管账号恰恰是钓鱼攻击的常见目标。' },
                  { id: 'b', text: 'Basic + 广告账户 View performance', correct: true, feedback: '只看不改，完全满足需求 [[L01-S04]]。（另一种可行做法：定期发送报表，不开权限。）' },
                  { id: 'c', text: 'Basic + 广告账户 Manage campaigns', feedback: 'Manage campaigns 可以修改和创建广告——误操作风险没必要承担。' },
                ],
              },
              {
                id: 'p-finance',
                prompt: '**财务同事**：需要下载发票、更新公司信用卡',
                options: [
                  { id: 'a', text: 'Basic + Finance（管理）', correct: true, feedback: 'Finance 是专门的附加权限，覆盖交易、发票、支付方式 [[L01-S03]] [[L01-S33]]。' },
                  { id: 'b', text: '组合 Full access', feedback: '能完成工作，但给了远超所需的权限（人员、资产、设置都能动）。' },
                  { id: 'c', text: '广告账户 Manage campaigns', feedback: '这个任务管广告，不管支付和发票。' },
                ],
              },
              {
                id: 'p-freelancer',
                prompt: '**外部剪辑师**（个人，非公司）：两周项目，需要看 Nova Pal 素材的表现数据来改视频',
                options: [
                  { id: 'a', text: '临时访问（Basic，设为 14 天）+ 广告账户 View performance', correct: true, feedback: '临时访问到期自动移除，不依赖你记得去删 [[L01-S03]]。只看数据，不能改广告。' },
                  { id: 'b', text: '永久 Basic + Manage campaigns', feedback: '项目结束后权限仍在——“忘了删”是权限泄露最常见的来源。' },
                  { id: 'c', text: '把他添加为 Partner', feedback: 'Partner 授权对象是另一家企业的组合。对个人用临时访问更合适。' },
                ],
              },
              {
                id: 'p-admins',
                prompt: '**组合管理员**：谁应该拥有组合 Full access？',
                options: [
                  { id: 'a', text: '只有你自己，这样最安全', feedback: '单点故障：你的个人号一旦被限制或丢失，整个公司的资产可能无人能管 [[L01-S35]]。' },
                  { id: 'b', text: '你和另一位可信的公司负责人，均开启 2FA', correct: true, feedback: 'Meta 官方建议保持 2 位活跃的 full access 管理员 [[L01-S15]]。' },
                  { id: 'c', text: '市场部所有同事，方便互相补位', feedback: '人越多，被钓鱼、误操作的入口越多。官方建议 full access 不超过约 10 人，并且越少越好 [[L01-S15]]。' },
                ],
              },
            ],
          },
        },
      ],
    },
    // ─────────────────────────────── 7
    {
      id: 'blueprints',
      title: '案例：两条业务线的资产蓝图',
      kind: 'case',
      blocks: [
        {
          type: 'md',
          md: `把前面的规则组合起来，就是一张可以直接执行的“资产蓝图”。

### Nova Arm（ToB · 线索 · 代理商 · CRM）

\`\`\`
Nova Robotics Business Portfolio（公司自建，公司邮箱，名称与注册主体一致）
├─ 管理员：你 + 另一位负责人（Full access，2FA）
├─ Page：Nova Robotics ──直接连接── Instagram 专业号
├─ 广告账户：Nova Arm – US/EU（时区/币种与财务、CRM 对齐）
├─ Dataset：nova-website（Pixel + Conversions API）
├─ 域名验证：novarobotics.com
├─ 支付方式：公司卡（财务 Finance 权限）
├─ System user：crm-integration → 仅 dataset 权限
└─ Partner：海外代理商组合
      广告账户 Manage campaigns · Page Ads（+ Leads，若投 Instant Forms）· dataset Use events dataset
\`\`\`

额外考虑：

- **商家验证（Business verification）**：免费，用于解锁部分功能、提升可信度；需要网站 HTTPS、信息与注册主体一致，审核最长约 14 个工作日 [[L01-S28]] [[L01-S29]]。官方还特别说明：**中国地区的代理商访问共享广告账户需要完成商家验证** [[L01-S28]]。不要和付费的 **Meta Verified** 徽章订阅混淆（其功能已并入 Meta One）[[L01-S42]] [[L01-S43]]。
- **线索访问**：如果用 Instant Forms 线索广告，创建线索广告和下载线索需要 Page 的 **Leads** 任务 [[L01-S18]]。线索含个人信息，只授予真正需要处理线索的人；更稳妥的做法是线索直接同步进 CRM，由销售在 CRM 中跟进（Lesson 20、26 会展开）。`,
        },
        {
          type: 'reveal',
          id: 'toc-blueprint',
          prompt: '轮到你：**Nova Pal**（ToC 新品：官网、邮箱订阅、Discord 社群、预购）的资产蓝图和 Nova Arm 有什么**不同**？至少写出两点。',
          answerMd: `参考思路（不是唯一答案）：

1. **同一个组合，独立的广告账户**：两条业务线的目标、预算、账单和报表都不同，分开账户便于核算 ROI 和分别授权（注意新组合初期只能建 1 个账户 [[L01-S06]]，需要提前规划）。至于 ToB 线索信号和 ToC 购买信号能否分清，靠的是**事件、dataset 和广告系列的设计**，而不是账户本身（Chapter 04 会讲）。
2. **Dataset 规划**：如果 Nova Pal 有独立官网/商城，通常需要能区分的转化事件（订阅、预购 Purchase），是共用还是分开 dataset 取决于网站结构——Chapter 04 会详细讨论。
3. **更多身份资产**：IG 和 Threads 对 ToC 更重要，Threads 账户也可以纳入组合 [[L01-S02]]。
4. **受众资产**：邮箱订阅名单未来可以做自定义受众；共享受众给代理商时，接收方不能再转分享，saved audience 不能分享 [[L01-S25]]。
5. **商品目录**：如果预购走 Shopify 等电商平台并投放商品广告，需要在 Commerce Manager 建目录，且目录类型创建后不能改 [[L01-S26]]。
6. **Discord 不是 Meta 资产**：社群转化要靠官网事件 + UTM 衡量（Lesson 20、28）。
7. **短期外部协作**：达人/剪辑等短期合作多，适合用**临时访问** [[L01-S03]]。`,
        },
      ],
    },
    // ─────────────────────────────── 8
    {
      id: 'troubleshoot',
      title: '诊断台：常见问题怎么查',
      kind: 'explore',
      blocks: [
        {
          type: 'md',
          md: '权限与资产问题几乎每个广告主都会遇到。排查的通用顺序是：**确认“在哪个组合看” → 确认“资产归谁” → 确认“权限分配到人了没有” → 再看账户状态。**',
        },
        {
          type: 'widget',
          id: 'troubleshooter',
          widget: 'Troubleshooter',
          props: {
            cases: [
              {
                id: 'c-agency',
                title: '案例 1 · 代理商看不到广告账户',
                symptom: '代理商：“你们说已经分享了 Nova Arm 的广告账户，但我们的 Ads Manager 里看不到。”',
                stages: [
                  {
                    q: '你先检查什么？',
                    options: [
                      { id: 'a', text: '在 Settings → Partners 确认：分享给的是代理商**正确的 Portfolio ID**，且确实分配了这个广告账户和任务', correct: true, feedback: '最常见的原因就是分享对象或分配内容不对。这一步成本最低 [[L01-S11]]。' },
                      { id: 'b', text: '为代理商新建一个广告账户', feedback: '新组合的广告账户名额有限，而且不能删除 [[L01-S06]]。问题出在授权，不在账户。' },
                      { id: 'c', text: '让代理商把账户 claim 过去', feedback: '已属于你组合的账户，对方本来就 claim 不了，只能申请访问 [[L01-S05]]；而且“转移归属”从来不是排查手段。' },
                    ],
                  },
                  {
                    q: '你确认分享无误，代理商仍然看不到。下一步呢？',
                    options: [
                      { id: 'a', text: '直接给代理商 Full access 试试', feedback: '用扩大权限来“试”问题，是权限失控的开始。先找到原因。' },
                      { id: 'b', text: '请代理商在**他们自己的组合**里，把这个广告账户分配给具体负责的投手；并在 Ads Manager 中确认选择了正确的组合/账户', correct: true, feedback: 'Partner 授权给的是代理商的组合，对方还需要把资产分配给自己的人员 [[L01-S03]] [[L01-S11]]。多组合用户经常在错误的组合下查看。' },
                      { id: 'c', text: '等 24 小时再看', feedback: '等待既浪费时间，也找不到原因。先把可检查的环节查一遍。' },
                    ],
                  },
                ],
                lesson: '先查“授给了谁”，再查“对方有没有分给具体的人”，最后查“是否在正确的组合下查看”。',
              },
              {
                id: 'c-ig',
                title: '案例 2 · Instagram 加不进组合',
                symptom: '你想把 Nova Pal 的 Instagram 账号加入公司组合，系统报错。这个账号是去年一位实习生注册的，之前的活动公司也用过。',
                stages: [
                  {
                    q: '第一个要确认的是？',
                    options: [
                      { id: 'a', text: '这个 IG 是不是**专业账号**（Professional account）', correct: true, feedback: '只有专业账号能加入组合 [[L01-S19]]。这是最基础、最快能确认的条件。' },
                      { id: 'b', text: '重新注册一个新的 IG 账号', feedback: '会丢掉已有的粉丝和内容。先查明原因。' },
                      { id: 'c', text: '联系 Meta 客服', feedback: '先自查明确的规则条件，效率更高。' },
                    ],
                  },
                  {
                    q: '已经是专业账号，依然报错。最可能的原因是？',
                    options: [
                      { id: 'a', text: '它已经属于另一个组合（比如之前的活动公司）。需要对方先移除，或改为请求访问', correct: true, feedback: '一个资产只能属于一个组合 [[L01-S19]] [[L01-S30]]。这也说明：品牌身份资产必须尽早收归公司组合。' },
                      { id: 'b', text: '你的组合 IG 数量满了', feedback: '不是最可能的原因。结合背景（“活动公司用过”），资产被其他组合占用的可能性更大。' },
                    ],
                  },
                ],
                lesson: '“加不进来”多半是“已经属于别人”。预防胜于治疗：所有品牌身份资产都应由公司组合持有，并记录在资产清单中。',
              },
              {
                id: 'c-restricted',
                title: '案例 3 · 个人号被限制，明天要上线',
                symptom: '你的个人 Facebook 账号突然被限制投放广告。Nova Pal 的预购广告明天就要上线。',
                stages: [
                  {
                    q: '第一步做什么？',
                    options: [
                      { id: 'a', text: '注册一个新的 Facebook 个人账号继续投', feedback: '用新账号规避限制可能违反 Meta 政策，带来更严重的后果，甚至连带影响公司资产。' },
                      { id: 'b', text: '去 Business Support Home 查看限制原因与建议措施（如确认身份、加强账户安全、申请复审）', correct: true, feedback: '限制可能作用于个人、广告账户、Page 或组合不同层级 [[L01-S35]]；Business Support Home 会给出可执行的步骤 [[L01-S34]] [[L01-S36]]。' },
                      { id: 'c', text: '借代理商的广告账户先投', feedback: '这样投放的数据和资产都不在你手里，正是本课要避免的局面。' },
                    ],
                  },
                  {
                    q: '复审需要时间。明天的上线怎么办？',
                    options: [
                      { id: 'a', text: '如果限制只作用于你的个人资料，由组合里另一位有权限的同事（第二位管理员或有 Manage campaigns 的同事）操作上线', correct: true, feedback: '个人资料受限时，组合中其他成员**可能**仍能投放 [[L01-S35]]——前提是广告账户、Page 本身没有被限制。这正是“2 位管理员”原则的价值 [[L01-S15]]。' },
                      { id: 'b', text: '只能推迟上线', feedback: '如果提前配置了第二位管理员，就不必推迟。这是预防性设计的意义。' },
                    ],
                  },
                ],
                lesson: '账户安全问题要走官方渠道处理；业务连续性靠的是提前设计的“冗余权限”，而不是临时找办法。',
              },
            ],
          },
        },
      ],
    },
    // ─────────────────────────────── 9
    {
      id: 'wrap',
      title: '回到最初的问题',
      kind: 'wrap',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'boss', text: '所以，代理商那个“帮我们开户”的提议，到底行不行？' },
            { who: 'mentor', text: '现在你已经有足够的知识回答了。试着用老板听得懂的话，写一段简短的回复。' },
          ],
        },
        {
          type: 'reveal',
          id: 'reply-boss',
          prompt: '写给老板的回复（3–5 句话）：同意什么、不同意什么、建议怎么做、为什么。',
          placeholder: '例如：代理商可以负责……，但账户和 Pixel 必须……，因为……。具体做法是……',
          answerMd: `一个好的回复大致是这样：

> 代理商可以负责投放操作，但广告账户、Pixel（dataset）、Page、IG 都应该**由我们公司自己的 Business Portfolio 创建和拥有**。原因是：在 Meta 的规则里，广告账户和 dataset 在哪个组合里创建就永远属于那个组合，无法转移；如果由代理商开户，一旦换代理，我们花钱积累的历史数据和转化信号都带不走。
> 做法：我们自建组合并完成商家验证，设两位管理员并开启 2FA；把代理商添加为 Partner，只开放“管理广告、使用转化数据”这类必要权限。这样代理商的工作效率不受影响，合作结束时移除权限即可。

检查你的回复是否包含：**结论**（可以合作，但资产要自持）、**原因**（不可转移）、**做法**（Partner + 最小权限）、**对老板关心的“效率”的回应**。`,
        },
        {
          type: 'callout',
          tone: 'info',
          title: '接下来',
          md: '完成学习后，去做**实操练习**（在真实后台做一次只读的资产与权限盘点），然后参加**课后考核**。记得在右侧笔记里写下这节课你最大的“原来如此”。',
        },
      ],
    },
  ],

  practice: {
    title: '盘点你公司的 Meta 资产与权限（只读）',
    intro: `用真实后台把这节课的概念“对号入座”。你会得到一份 **资产与权限审计表**，这份表本身就是有价值的工作成果——很多公司从来没有人做过。

全部任务都是**只读观察**：看、记录，不修改任何东西。发现问题时，写下来，和管理员讨论后再处理。`,
    safety: [
      '**只看不改**：不要点击 Claim、Request access、Remove、Add people、Assign 等任何会改变归属或权限的按钮。',
      '不要添加、删除或修改支付方式；不要修改 2FA 要求或任何安全设置。',
      '不要创建新的广告账户（名额有限，且无法删除）。',
      '记录信息时避免保存他人的隐私信息；审计表只保存在你的本地学习记录中。',
      '如果某个页面你没有权限打开，记录“无权限”即可——这本身就是一条有用的发现。',
    ],
    tasks: [
      {
        id: 'portfolio',
        title: '找到你的 Business Portfolio',
        where: 'business.facebook.com → **Settings**（设置）→ Business info',
        steps: [
          '登录后，确认组合切换菜单里有几个组合；记录你所在组合的名称。',
          '在 Business info 中记录 Portfolio ID、商家验证状态（Verified / Not verified）。',
        ],
        record: '组合名称 / Portfolio ID / 是否已验证 / 我在这个组合中的权限（Full 或 Partial）',
      },
      {
        id: 'asset-inventory',
        title: '盘点资产与归属',
        where: 'Settings → **Accounts**（Pages、Instagram accounts、Ad accounts）和 **Data sources**（Datasets & pixels）',
        steps: [
          '逐类查看资产列表，记录每个 Page、IG、广告账户、dataset 的名称。',
          '对每个资产判断：它是**本组合拥有**的，还是由**其他组合共享**给你们的（列表或详情页会显示所有者/共享来源）。',
          '打开广告账户详情，记录它的**时区和币种**（只看，不改）。',
        ],
        record: '资产清单：名称 | 类型 | 归属（我们 / 他人共享）| 备注（如时区币种）',
      },
      {
        id: 'people',
        title: '审计人员、合作伙伴与系统用户',
        where: 'Settings → **Users**（People / Partners / System users）',
        steps: [
          '数一数有多少人拥有组合 Full access；是否至少有 2 位活跃管理员？',
          '查看 Partners：有哪些代理商/服务商？他们被分配了哪些资产和任务？',
          '查看 System users：是否存在？用于什么集成？',
          '标出你认为“权限过大”或“可能已不再需要”的账号（例如离职员工、结束合作的代理）。',
        ],
        record: 'Full access 人数 / Partner 列表及其权限 / System users / 我认为的风险点',
      },
      {
        id: 'security',
        title: '查看安全中心',
        where: 'Settings → **Security center**',
        steps: ['查看 2FA 要求的当前设置，以及 Meta 给出的安全建议条目（只看不改）。'],
        record: '2FA 要求：Admins only / Everyone / No one；安全中心给出的建议',
      },
      {
        id: 'adlibrary',
        title: '用 Ad Library 看一个竞品',
        where: '[facebook.com/ads/library](https://www.facebook.com/ads/library/)（无需广告权限）',
        steps: [
          '选择国家（例如 United States）和广告类别 All ads，搜索一个机器人或消费科技竞品的品牌名。',
          '观察：对方现在有多少条在投广告？在哪些平台投放？',
        ],
        record: '竞品名称 / 在投广告大致数量 / 投放平台 / 一个你注意到的现象',
      },
    ],
    fallback: `**没有后台权限？做这份“纸面审计”。** 下面是 Nova Robotics 的现状描述，找出至少 5 个问题，并写出修正方案（写在笔记中）：

> Nova 的广告账户是 2024 年由前代理商在其组合中创建的，Pixel 也是代理商装的。公司 Page 由市场部主管的个人账号管理，不在任何组合中。Instagram 账号属于公司组合。公司组合里有 6 个 Full access 成员，其中 2 人已离职，没人开启 2FA。CRM 回传使用的是一位工程师个人生成的 token。财务同事拥有组合 Full access，以便下载发票。

此外，**Ad Library 任务（第 5 项）不需要任何权限**，可以照常完成。

<details><summary>参考答案要点</summary>

广告账户与 Pixel 归属代理（无法转移，应在公司组合新建并规划迁移）；Page 不在组合中且依赖个人；离职人员未移除；2FA 未开启；Full access 过多；CRM 应使用 System user；财务应改为 Basic + Finance。
</details>`,
  },

  quiz: [
    {
      id: 'q01',
      type: 'single',
      dimension: '概念',
      prompt: '关于 Business Portfolio 和 Meta Business Suite 的关系，哪种说法最准确？',
      options: [
        { id: 'a', text: '它们是两个独立的账户，需要分别注册', feedback: '不是两个账户。Portfolio 是容器，Business Suite 是使用这个容器的工具。' },
        { id: 'b', text: 'Business Portfolio 是集中拥有资产、人员和权限的“容器”；Business Suite（含 Settings）、Ads Manager 等是在它之上工作的工具', correct: true, feedback: '正确。Business Settings 现在就是 Business Suite 中的 Settings [[L01-S31]]。' },
        { id: 'c', text: 'Business Portfolio 是 Business Suite 的付费升级版', feedback: 'Business Portfolio 和 Business Suite 都免费。付费的是 Meta Verified（现为 Meta One）徽章订阅，与此无关。' },
        { id: 'd', text: 'Business Portfolio 是旧名称，已经被 Business Suite 取代', feedback: '被改名的是 Business Manager → Business portfolio；Business Suite 是工具，不是容器。' },
      ],
      explanation: '把“容器”和“工具”分开，你就能读懂所有新旧教程。容器：Business Portfolio（旧称 Business Manager）。工具：Business Suite / Settings、Ads Manager、Events Manager、Commerce Manager 等。',
      reviewStepId: 'container-and-tools',
    },
    {
      id: 'q02',
      type: 'multiple',
      dimension: '机制',
      prompt: 'Nova 与代理商合作 2 年后决定更换代理。当初广告账户和 dataset 都是**代理商在其组合中创建**的。以下哪些说法正确？（多选）',
      options: [
        { id: 'a', text: '广告账户永久属于代理商的组合，无法转移到 Nova 的组合', correct: true, feedback: '组合中创建的广告账户不能转移 [[L01-S05]]。' },
        { id: 'b', text: 'Dataset 无法转移；Nova 只能请对方继续共享，或在自己的组合中新建 dataset 并重新部署', correct: true, feedback: 'Dataset 不能删除，也不能转移 [[L01-S22]]。' },
        { id: 'c', text: '只要代理商同意，可以一键把账户的历史数据迁移到 Nova 的新账户', feedback: 'Meta 没有提供这种迁移。广告账户的历史留在原账户中。' },
        { id: 'd', text: '新建 dataset 后，算法可以立即沿用旧 dataset 积累的转化信号', feedback: '新 dataset 需要重新积累事件，这正是信号损失的代价（Lesson 05 会讲信号对算法的意义）。' },
      ],
      explanation: '“谁的组合创建，就永远归谁”。这就是为什么资产必须由品牌方组合创建，代理商只获得访问权。',
      reviewStepId: 'ownership',
    },
    {
      id: 'q03',
      type: 'single',
      dimension: '应用',
      prompt: '代理商负责 Nova Arm 的线索广告搭建和优化。以下哪套授权最符合“最小够用”原则？',
      options: [
        { id: 'a', text: '把代理商投手作为 People 加入，组合 Full access', feedback: '对外部人员给 Full access 风险太高，而且应使用 Partner 机制。' },
        { id: 'b', text: '添加代理商为 Partner：广告账户 Manage campaigns、Page Ads 任务、dataset Use events dataset（若代理商负责 Instant Forms 线索，再加 Page Leads 任务）', correct: true, feedback: '能建广告、以 Page 身份投放、使用转化数据，但不能管理人员、支付和 dataset 设置 [[L01-S04]] [[L01-S11]]；Leads 任务按需授予 [[L01-S18]]。' },
        { id: 'c', text: '添加代理商为 Partner：广告账户 View performance', feedback: '只能看，无法建广告，完成不了工作。最小权限的前提是“够用”。' },
        { id: 'd', text: '添加代理商为 Partner：所有资产 Full access', feedback: '超出需要。权限过大会扩大误操作和安全事件的影响。' },
      ],
      explanation: '最小权限原则 = 能完成工作 + 不多给一点。对代理商的常用组合：Partner + 广告账户 Manage campaigns + Page Ads + dataset Use events dataset；涉及 Instant Forms 线索时按需增加 Page Leads。',
      reviewStepId: 'permissions',
    },
    {
      id: 'q04',
      type: 'single',
      dimension: '应用',
      prompt: '工程团队要把 CRM 中的“合格线索（SQL）”通过 Conversions API 自动回传给 Meta。最合适的授权方式是？',
      options: [
        { id: 'a', text: '由市场负责人用个人账号生成 token', feedback: '个人 token 依附于个人：人离职或账号受限时集成会中断。' },
        { id: 'b', text: '创建 System user，只分配所需 dataset 的权限并生成 token', correct: true, feedback: 'System user 专为 API 集成设计，独立于任何员工 [[L01-S13]] [[L01-S14]]。' },
        { id: 'c', text: '把 dataset 设为公开', feedback: 'Dataset 没有“公开”选项，也不应该这样做。' },
        { id: 'd', text: '给工程师组合 Full access', feedback: '工程师配置集成需要的是 Apps and integrations 权限，而不是 Full access [[L01-S03]]。' },
      ],
      explanation: '“人”用 People，“公司”用 Partners，“程序”用 System users。',
      reviewStepId: 'permissions',
    },
    {
      id: 'q05',
      type: 'multiple',
      dimension: '诊断',
      prompt: '你已在 Settings 中把广告账户共享给代理商组合，但代理商的投手说在 Ads Manager 里看不到。以下哪些是**合理的排查方向**？（多选）',
      options: [
        { id: 'a', text: '确认共享对象是代理商正确的 Portfolio ID', correct: true, feedback: '分享对象错误是常见原因 [[L01-S11]]。' },
        { id: 'b', text: '确认代理商已在自己的组合中把该账户分配给这位投手', correct: true, feedback: 'Partner 授权给的是对方组合，对方还要分配给具体人员 [[L01-S03]]。' },
        { id: 'c', text: '确认投手在 Ads Manager 中选择了正确的组合/广告账户', correct: true, feedback: '多组合用户经常在错误的组合下查看。' },
        { id: 'd', text: '让代理商 claim 这个广告账户', feedback: '已属于你组合的账户无法被其他组合 claim，只能申请访问 [[L01-S05]]；转移归属也不是排查手段。' },
      ],
      explanation: '排查顺序：授给了谁 → 对方是否分给了具体的人 → 是否在正确的组合下查看。不要用“扩大权限”或“转移归属”来试错。',
      reviewStepId: 'troubleshoot',
    },
    {
      id: 'q06',
      type: 'single',
      dimension: '诊断',
      prompt: 'Nova Pal 的 Instagram 已是专业账号，但加入公司组合时报错。这个账号之前由活动公司运营过。最可能的原因是？',
      options: [
        { id: 'a', text: '它仍属于活动公司的组合，一个资产只能属于一个组合', correct: true, feedback: '正确 [[L01-S19]] [[L01-S30]]。解决：请对方移除，或改为请求访问。' },
        { id: 'b', text: 'Instagram 账号不能加入 Business Portfolio', feedback: '专业账号可以加入 [[L01-S19]]。' },
        { id: 'c', text: '需要先购买 Meta Verified', feedback: 'Meta Verified 是付费徽章订阅，与资产归属无关。' },
        { id: 'd', text: '需要先把 IG 和 Page 直接连接，才能把 IG 加入组合', feedback: '顺序反了：IG 与 Page 需要在同一个组合中才能连接 [[L01-S20]]。' },
      ],
      explanation: '“加不进来”首先想到“已经属于别人”。',
      reviewStepId: 'troubleshoot',
    },
    {
      id: 'q07',
      type: 'single',
      dimension: '策略',
      prompt: '新代理商提议：“你们公司组合还没建好，我们先在**我们的组合里新建**一个广告账户给你们用，等你们组合建好再把账户还给你们。”合同里也愿意写上“合作结束归还账户”。你应该如何决策？',
      options: [
        { id: 'a', text: '接受，合同条款可以保障我们', feedback: '合同约束不了平台规则：在组合中创建的广告账户永久属于该组合，无法转出 [[L01-S05]]。“归还”在技术上无法兑现，最多只能继续共享给你。' },
        { id: 'b', text: '拒绝；先花时间建好我们自己的组合并在其中创建广告账户，再通过 Partner 共享给代理商', correct: true, feedback: '多花一两天建组合，换来资产永久自持；代理商通过共享获得使用权 [[L01-S11]]。' },
        { id: 'c', text: '接受，但要求对方给我们这个账户的 Full access', feedback: '即使拿到 full access，所有权仍在对方组合；对方随时可以调整或收回你的访问。' },
        { id: 'd', text: '拒绝合作，自己投放', feedback: '没必要。问题出在资产建在谁名下，而不在于是否和代理商合作。' },
      ],
      explanation: '策略判断的关键是：分清哪些风险能用商务手段（合同）控制，哪些只能用技术结构（归属）控制。为了“快一两天上线”接受不可逆的归属，是不划算的交换。',
      reviewStepId: 'ownership',
    },
    {
      id: 'q08',
      type: 'multiple',
      dimension: '数据分析',
      prompt: '下面是 Nova 组合的人员权限导出（简化）。哪些是**需要优先处理**的风险？（多选）',
      context: `| 成员 | 组合权限 | 2FA | 最近登录 | 备注 |
|---|---|---|---|---|
| Alice（你） | Full access | ✅ | 今天 | 市场负责人 |
| Ben | Full access | ❌ | 120 天前 | 已离职 |
| Chen | Basic + Finance | ✅ | 3 天前 | 财务 |
| Dana | Full access | ❌ | 2 天前 | 实习生，负责发帖 |
| crm-sync | System user | — | — | 仅 dataset 权限 |`,
      options: [
        { id: 'a', text: 'Ben：已离职、120 天未登录，仍有 Full access', correct: true, feedback: '官方建议移除 90 天未登录的成员 [[L01-S15]]。离职人员保留 Full access 是高危项。' },
        { id: 'b', text: 'Dana：实习生只负责发帖，却拥有 Full access，且未开 2FA', correct: true, feedback: '权限远超需要，且没有 2FA，是钓鱼攻击的理想入口。可改为 Basic + Page 的 Content 任务。' },
        { id: 'c', text: 'Chen：财务拥有 Basic + Finance', feedback: '这正是推荐配置 [[L01-S03]]。' },
        { id: 'd', text: 'crm-sync：System user 只有 dataset 权限', feedback: '这是正确的集成方式 [[L01-S13]]。' },
        { id: 'e', text: '处理完 Ben 和 Dana 后，只剩 Alice 一位 Full access 管理员——需要再指定一位可信的第二管理员', correct: true, feedback: '官方建议保持 2 位活跃的 full access 管理员，避免单点故障 [[L01-S15]]。' },
      ],
      explanation: '审计权限时看三件事：**权限是否超出工作需要**、**账号是否仍然活跃/在职**、**安全措施（2FA）是否到位**。同时别忘了“修完之后”的状态：不能把管理员减到只剩一个。',
      reviewStepId: 'permissions',
    },
    {
      id: 'q09',
      type: 'single',
      dimension: '机制',
      prompt: '为什么 Meta 官方建议一个组合保持 **2 位**活跃的 Full access 管理员？',
      options: [
        { id: 'a', text: '因为系统要求至少 2 人才能创建广告', feedback: '没有这个要求。' },
        { id: 'b', text: '避免单点故障：一位管理员的个人号受限、丢失或离职时，另一位仍能管理组合与投放', correct: true, feedback: '个人资料层面的限制可能让此人无法投放，但组合中其他成员可能不受影响 [[L01-S35]] [[L01-S15]]。' },
        { id: 'c', text: '因为管理员越多越安全', feedback: '恰恰相反，Full access 人数应该少而精（官方建议不超过约 10 人）[[L01-S15]]。' },
        { id: 'd', text: '为了能同时在两台设备上登录', feedback: '与设备无关。' },
      ],
      explanation: '安全设计同时追求两件事：**入口少**（Full access 少、开 2FA）与**不怕单点故障**（至少 2 位管理员）。',
      reviewStepId: 'permissions',
    },
    {
      id: 'q10',
      type: 'single',
      dimension: '概念',
      prompt: '关于 Business verification（商家验证）和 Meta Verified，哪项正确？',
      options: [
        { id: 'a', text: '两者是同一件事的不同叫法', feedback: '不是。' },
        { id: 'b', text: '商家验证免费，用于确认企业身份、解锁部分功能；Meta Verified 是付费订阅（其功能现已并入 Meta One）', correct: true, feedback: '正确 [[L01-S28]] [[L01-S42]] [[L01-S43]]。' },
        { id: 'c', text: '商家验证是付费的，Meta Verified 免费', feedback: '说反了。' },
        { id: 'd', text: '只有完成 Meta Verified 才能投放广告', feedback: '投放广告不需要 Meta Verified。' },
      ],
      explanation: '商家验证还有一个对中国出海企业很实际的影响：中国地区的代理商访问共享广告账户需要完成商家验证 [[L01-S28]]。',
      reviewStepId: 'blueprints',
    },
    {
      id: 'q11',
      type: 'order',
      dimension: '应用',
      prompt: '把与新代理商开展合作的正确步骤排序（从先到后）：',
      items: [
        { id: 's1', text: '准备：确认相关资产（广告账户、Page、dataset）都在我们自己的组合中，并向代理商索取其 Business Portfolio ID' },
        { id: 's3', text: '在 Settings → Partners 中添加代理商，并为每个资产分配必要的任务权限' },
        { id: 's4', text: '代理商在其组合中把资产分配给负责的投手' },
        { id: 's5', text: '请代理商在 Ads Manager 中确认可以看到账户、能创建草稿（不发布）' },
      ],
      explanation: '先确保“归属正确”，再做“授权”，最后“验证”。顺序反了（例如先让代理商开户）就会掉进不可逆的坑。',
      reviewStepId: 'ownership',
    },
    {
      id: 'q12',
      type: 'single',
      dimension: '迁移',
      prompt: '新情境：公司决定把 Nova Pal 业务拆分为独立子公司，子公司将有自己的 Business Portfolio。哪项判断**正确**？',
      options: [
        { id: 'a', text: 'Nova Pal 的广告账户可以从母公司组合直接转到子公司组合', feedback: '组合中创建的广告账户不能转移 [[L01-S05]]。子公司需要新建广告账户（或由母公司共享给子公司组合使用）。' },
        { id: 'b', text: 'Page 和 IG 可以从母公司组合移除后加入子公司组合；广告账户和 dataset 不能转移，只能共享或在子公司新建', correct: true, feedback: '正确。身份类资产可以“移除再添加”[[L01-S30]]，而广告账户和 dataset 不可转移 [[L01-S05]] [[L01-S22]]。' },
        { id: 'c', text: '所有资产都无法变更归属，子公司只能全部重新创建', feedback: '过于悲观。Page、IG 可以从原组合移除后再加入新组合。' },
        { id: 'd', text: '只要两个组合的管理员是同一个人，资产就会自动共享', feedback: '组合之间不会自动共享，必须显式授权。' },
      ],
      explanation: '把同样的规则迁移到新情境：**哪些资产可以“搬家”，哪些只能“借钥匙”或“重建”**。',
      reviewStepId: 'assets',
    },
    {
      id: 'q13',
      type: 'single',
      dimension: '机制',
      prompt: '你给某同事分配了广告账户的 View performance（只看）权限，但他仍然能修改广告。最可能的原因是？',
      options: [
        { id: 'a', text: '他在组合层拥有 Full access，组合层权限覆盖了资产层设置', correct: true, feedback: '组合层的权限会覆盖资产层 [[L01-S05]]。' },
        { id: 'b', text: 'View performance 本来就包含修改权限', feedback: 'View performance 只能查看广告与报告 [[L01-S04]]。' },
        { id: 'c', text: '权限变更需要 7 天才生效', feedback: '没有这样的规则。' },
      ],
      explanation: '排查“权限不符合预期”时，先看组合层，再看资产层。',
      reviewStepId: 'permissions',
    },
    {
      id: 'q14',
      type: 'open',
      dimension: '策略',
      prompt: `**综合方案题。** 为 **Nova Arm（ToB）** 写一份“Meta 资产与权限方案”，要求覆盖：

1. 需要哪些资产，由谁拥有；
2. 代理商、CRM 集成、财务、CEO 的授权方式；
3. 安全措施；
4. 你认为最大的一个风险及应对。

（不需要很长，要点式即可。）`,
      rubric: [
        '所有核心资产（Page、IG、广告账户、dataset、域名、支付方式）都由公司自己的 Business Portfolio 拥有',
        '代理商通过 Partner 授权，且只给完成工作所需的任务权限（如 Manage campaigns、Page Ads、Use events dataset；线索表单按需加 Leads）',
        'CRM / Conversions API 集成使用 System user，而不是个人 token',
        '财务、CEO 等角色权限与其工作匹配（如 Basic + Finance、View performance）',
        '安全：至少 2 位 Full access 管理员、全员 2FA、定期移除不活跃人员',
        '提到广告账户时区/币种需提前确定，或提到商家验证（特别是涉及中国地区代理商时）',
        '指出了一个具体风险，并给出可执行的应对，而不是泛泛而谈',
      ],
      reference: `**参考思路**（可以和课程第 7 步的蓝图对照）：

- 资产：公司组合（公司邮箱创建，名称与注册主体一致）拥有 Page、IG 专业号（与 Page 直接连接）、Nova Arm 广告账户（时区与 CRM 日界线一致、币种与财务一致）、dataset（Pixel + CAPI）、域名验证、公司支付方式。
- 授权：代理商 = Partner + 广告账户 Manage campaigns + Page Ads + dataset Use events dataset（若负责 Instant Forms 线索，再加 Page Leads；线索最好直接同步进 CRM）；CRM = System user（仅 dataset）；配置集成的工程师 = Apps and integrations；财务 = Basic + Finance；CEO = Basic + View performance（或只收报表）。
- 安全：2 位 Full access 管理员、2FA 要求、季度权限审计（移除 90 天不活跃成员与已结束合作的 Partner）、完成商家验证。
- **风险与取舍示例**：
  - “代理商以效率为由要求更大权限” → 列出其真实需要的任务清单逐项授予，拒绝组合层 Full access。
  - “新组合只能建 1 个广告账户，但 ToB/ToC 想分开” → 先为最急的业务线建账户，产生投放与付款后再建第二个；提前规划命名与结构。
  - “代理商在中国地区” → 提前完成商家验证。

没有唯一正确答案；评估重点是：**归属是否自持、授权是否最小够用、是否考虑了人员与集成的连续性**。`,
      explanation: '这道题没有自动评分。对照评估标准自评，未达成的项就是你要复习的地方。',
      reviewStepId: 'blueprints',
    },
  ],
  passScore: 80,

  summary: {
    mentalModel: '**资产自己拥有，访问按需授予。** Business Portfolio 是公司的档案柜；代理商、同事、程序都只拿“刚好够用的钥匙”，而不拿“柜子”。',
    keyPoints: [
      '多个平台（Facebook、Instagram、Threads、Messenger/WhatsApp、Audience Network），**一个广告系统**：在一个广告账户里设置，系统决定广告出现在哪里。',
      '**容器 vs 工具**：Business Portfolio（旧称 Business Manager）是容器；Business Suite / Settings、Ads Manager、Events Manager、Commerce Manager、Ad Library、Business Support Home 是工具。',
      '每个资产**只能属于一个组合**；组合中创建的**广告账户**与 **dataset** 都**不能转移**；广告账户的**时区/币种**实际上无法原地修改。',
      '**归属 ≠ 访问**：和代理商合作用 Partner 共享（或对方 Request access），**不要让对方 claim** 你的资产。',
      '用户三类：**People**（人）、**Partners**（企业）、**System users**（程序）。权限两层：组合层（Full / Partial：Basic、Apps and integrations；附加 Finance、临时访问）与资产层任务（如 Manage campaigns、View performance、Use events dataset）。组合层覆盖资产层。',
      '安全：**2 位**活跃 Full access 管理员、Full access 少而精、全员 2FA、定期移除不活跃人员；商家验证（免费）≠ Meta Verified（付费）。',
      '排查顺序：在哪个组合看 → 资产归谁 → 权限是否分配到人 → 账户状态（Business Support Home）。',
    ],
  },

  readings: [
    { sourceId: 'L01-S03', title: 'About business portfolio and business asset permissions', url: 'https://www.facebook.com/business/help/442345745885606', publisher: 'Meta Business Help Center', kind: '官方', why: '当前权限术语（Full / Partial、Basic、Apps and integrations、Finance、临时访问）的权威来源。', accessed: '2026-12-21' },
    { sourceId: 'L01-S04', title: 'Business portfolio assets and their task-based access settings', url: 'https://www.facebook.com/business/help/1242256693745272', publisher: 'Meta Business Help Center', kind: '官方', why: '每类资产有哪些任务权限，授权时对照使用。', accessed: '2026-12-21' },
    { sourceId: 'L01-S05', title: 'How to add an ad account to your business portfolio', url: 'https://www.facebook.com/business/help/915885887059947', publisher: 'Meta Business Help Center', kind: '官方', why: 'Create / Claim / Request access 的区别与不可逆性。', accessed: '2026-12-21' },
    { sourceId: 'L01-S11', title: 'Give a partner access to business assets', url: 'https://www.facebook.com/business/help/1717412048538897', publisher: 'Meta Business Help Center', kind: '官方', why: '与代理商合作的标准操作。', accessed: '2026-12-21' },
    { sourceId: 'L01-S15', title: 'Best practices for making a business portfolio more secure', url: 'https://www.facebook.com/business/help/608572510632070', publisher: 'Meta Business Help Center', kind: '官方', why: '官方安全清单，可直接用于季度审计。', accessed: '2026-12-21' },
    { sourceId: 'L01-S45', title: 'Have Advertising Clients Add You as a Partner', url: 'https://www.jonloomer.com/qvt/have-advertising-clients-add-you-as-a-partner/', publisher: 'Jon Loomer Digital', kind: '行业经验', why: '从代理/顾问视角理解 Partner 授权的实际流程。', accessed: '2026-12-21' },
  ],

  caveats: [
    'Meta 的界面名称与菜单位置变化频繁（例如 full control → full access 正在过渡，Accounts Center 正在升级为 Meta Account）。本课以 2026-12-21 核实的帮助中心为准，界面以你看到的为准。',
    '“广告账户时区/币种修改会产生新账户”来自从业者资料 [[L01-S47]]，未找到 Meta 官方原文，属于**合理推断**。',
    '“Meta 为什么让广告账户和 dataset 不可转移”的解释是**合理推断**，Meta 未公开原因。',
    '归属模拟器是规则的简化模型：“受制于人”表示需要对方配合，真实结果还受账户状态、地区政策等影响。',
    'Meta Blueprint 课程页与 Ad Library 工具本体在研究时未能直接读取（见研究记录），相关内容以帮助中心文章为依据。',
    '具体版位列表（如 Messenger、Explore 的变化）在本课只做概览，Lesson 09 会重新核实。',
  ],
};

export default lesson;
