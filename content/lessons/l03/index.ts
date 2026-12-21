import type { Lesson } from '../../schema';

/**
 * Lesson 03 · 六大广告目标与优化事件
 * Research log: resources/research/lesson-03-research.md · Sources: resources/sources/lesson-03-sources.md
 * Facts verified 2026-12-21. Citations use [[L03-Sxx]].
 */
const lesson: Lesson = {
  id: 'l03',
  version: 1,
  lastVerified: '2026-12-21',
  researchDoc: 'resources/research/lesson-03-research.md',
  objectives: [
    '说明六大广告目标（Awareness、Traffic、Engagement、Leads、App promotion、Sales）各自适合什么业务目的，并能把一个业务需求对应到正确的目标',
    '区分业务目标、广告目标（objective）、转化位置（conversion location）与性能目标/优化事件（performance goal / optimization event），解释为什么真正决定“系统去找谁”的是优化事件',
    '用“深度 vs 信号量”的取舍，为 Nova Arm（ToB 线索）和 Nova Pal（ToC 预购）选择当前阶段合适的优化事件',
    '诊断“数据很好看、生意没起色”的常见原因：目标或优化事件与业务目标错位、信号量不足、结果口径误读',
  ],
  scenario: {
    title: 'Nova Robotics：便宜的点击，没用的线索',
    md: `**Nova Robotics** 的广告已经跑了一个月。

- **Nova Arm**（ToB）：协作机器人，单价数万美元。代理商负责投放，官网“预约演示”表单提交后进入 CRM，由销售跟进。
- **Nova Pal**（ToC）：消费级桌面机器人，即将开放**官网预购**。现在要先攒一批邮箱订阅，再在发布日转化成预购。

月度复盘会上，代理商的报表很漂亮，销售负责人的脸色却很难看。你要回答一个问题：**广告到底在帮系统找什么人？**`,
  },
  steps: [
    // ─────────────────────────────── 1
    {
      id: 'hook',
      title: '报表很漂亮，销售不买账',
      kind: 'hook',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'agency', text: 'Nova Arm 这个月 $3,000 带来了 7,500 次链接点击，CPC 只有 $0.40，比行业平均低一半！我们用的是 Traffic 目标，优化 link clicks。' },
            { who: 'boss', text: '不错啊，花得值。' },
            { who: 'sales', text: '值吗？同期官网只来了 22 个“预约演示”，一半是学生和求职的，能推进的 SQL 只有 1 个。上个季度我们自己投的时候还有 8 个。' },
            { who: 'you', text: '（我先核对过：官网表单和 Lead 事件都正常记录，落地页、主要素材、目标市场和上季度一样，唯一明显的变化是代理商接手后的广告设置。点击翻了几倍，线索反而更差……）' },
          ],
        },
        {
          type: 'check',
          id: 'hook-predict',
          mode: 'predict',
          prompt: '在表单、追踪、落地页和素材都已核验未变的前提下，你**首先**应该核查哪个设置？',
          options: [
            { id: 'a', text: '广告素材的吸引力', feedback: '素材和上季度相同，不是这次变化的来源；而且 7,500 次点击说明素材“吸引人点”。问题是被吸引来的是什么人。' },
            { id: 'b', text: '广告组的性能目标 / 优化事件：系统被要求找“最可能点击的人”，而不是“最可能预约演示的人”', correct: true, feedback: '你抓住了本课的核心。Meta 官方对 link clicks 性能目标的描述就是“把广告展示给最可能点击的人” [[L03-S03]]。在其他条件不变时，这是最值得先查的设置——系统完美地完成了交给它的任务，只是任务本身可能错了。' },
            { id: 'c', text: 'Meta 的整体流量质量', feedback: '平台层面的变化你无法直接核查，也不是首先该怀疑的对象。先检查你能控制、且确实变化了的设置。' },
            { id: 'd', text: '预算是否太少', feedback: '$3,000 换来 7,500 次点击，说明预算足以获得大量“结果”。问题不在于钱少，而在于钱换来的“结果”是什么。' },
          ],
          explain: '这节课的一句话：**你优化什么，系统就给你什么（You get what you optimize for）。** 下面我们把“优化什么”拆开：业务目标、广告目标、转化位置、优化事件——它们是四件不同的事。',
        },
        {
          type: 'md',
          md: `这节课要回答三个问题：

1. **结构**：业务目标、广告目标、优化事件分别是什么？谁真正决定“系统去找谁”？
2. **选择**：六大目标各适合什么？Nova Arm 和 Nova Pal 该优化哪个事件？
3. **取舍**：事件越深越接近生意，但也越稀少——系统需要多少信号才能学会？`,
        },
      ],
    },
    // ─────────────────────────────── 2
    {
      id: 'layers',
      title: '四层结构：从“老板要什么”到“系统找谁”',
      kind: 'learn',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'you', text: '我们明明告诉代理商“要线索”，为什么他们选了 Traffic？' },
            { who: 'mentor', text: '因为“要线索”是**业务目标**，而 Ads Manager 里要你做的是另外三个选择。很多误会就发生在这几层之间的“翻译”上。' },
          ],
        },
        {
          type: 'md',
          md: `### 四层结构

| 层级 | 在哪里设置 | 它回答的问题 | Nova Arm 的例子 |
|---|---|---|---|
| **业务目标** | 你的 CRM / 财务报表（Meta 看不到） | 公司真正要什么？ | 每月 10 个 SQL、最终成交 |
| **广告目标（Campaign objective）** | 广告系列（Campaign） | 这一组广告整体想要什么结果？ | Leads |
| **转化位置（Conversion location）** | 广告组（Ad set） | 希望人们在**哪里**行动？ | Website（官网表单）或 Instant forms |
| **性能目标 / 优化事件（Performance goal / Optimization event）** | 广告组（Ad set） | 系统在竞价中**为哪个结果出价**？ | Maximize number of leads（转化事件：Lead） |

官方定义 [[L03-S01]] [[L03-S05]]：
- **Campaign objective**：广告系列整体想要的结果；
- **Conversion location**：希望人们在哪里采取行动；网站、App 等位置还要再选一个**转化事件（conversion event）**，告诉系统“你希望受众做的那个动作” [[L03-S02]]；
- **Performance goal**：Ads Manager 优化投放所针对的具体结果——也就是**系统在广告竞价中为之出价的期望结果** [[L03-S03]]。

### 关键机制：目标只是“入口”，优化事件才是“指令”

Meta 官方明确写道：性能目标**可以与广告目标不同**，例如在 Sales 目标下，广告组可以优化 link clicks [[L03-S03]] [[L03-S06]]。目标决定你**能选什么**（可选的位置和性能目标）[[L03-S04]]，而性能目标决定系统**实际去找谁**。

从业者 Jon Loomer 的观察更直接：无论从哪个目标走到 “Impressions”，投放方式都一样；在 Sales 目标下选 Impressions，系统并不会“顺便”帮你找买家，界面甚至会弹出警告 [[L03-S21]] [[L03-S22]]。（这是**行业经验**，与官方“性能目标是系统出价对象”的表述一致。）`,
        },
        {
          type: 'callout',
          tone: 'assumption',
          title: '一个帮助理解的比喻（合理推断，不是官方算法描述）',
          md: `可以把优化事件理解为你交给系统的**“考试答案”**：每次有人完成这个事件，系统就多一个“正确样本”，并用机器学习去找“更像会做这件事的人” [[L03-S03]] [[L03-S06]]。

- 答案是“点击” → 系统学会找**爱点击的人**；
- 答案是“提交演示表单” → 系统学会找**会留资的人**；
- 答案是“CRM 中成为 SQL” → 系统学会找**会成为 SQL 的人**。

Meta 没有公开模型的具体细节；这个比喻只用于理解“信号决定学习方向”，不代表真实的特征或权重。`,
        },
        {
          type: 'check',
          id: 'layers-check',
          mode: 'check',
          prompt: '代理商新建了一个 **Sales** 目标的广告系列推广 Nova Pal 预购，但广告组的性能目标选的是 **Maximize number of landing page views**。系统实际会把广告优先展示给谁？',
          options: [
            { id: 'a', text: '最可能购买的人，因为目标是 Sales', feedback: '这是最常见的误解。目标只决定可选项；系统出价的对象是性能目标 [[L03-S03]]。' },
            { id: 'b', text: '最可能让落地页加载完成（浏览落地页）的人', correct: true, feedback: '正确。Maximize number of landing page views = “展示给最可能浏览你链接网站的人” [[L03-S03]]。他们可能会买，但系统没有为“购买”出价。' },
            { id: 'c', text: '系统会综合考虑浏览和购买，各占一半', feedback: 'Meta 没有说明存在这种“混合”。性能目标就是系统出价的那一个结果 [[L03-S03]] [[L03-S06]]。' },
          ],
          explain: '看一个广告组在“做什么”，**先看性能目标/优化事件，再看目标**。复盘别人的账户时，这是第一件要检查的事。',
        },
      ],
    },
    // ─────────────────────────────── 3
    {
      id: 'six-objectives',
      title: '六大目标：每个是为什么而生',
      kind: 'learn',
      blocks: [
        {
          type: 'md',
          md: `2022 年 Meta 把原来的 11 个目标简化为 6 个（常被称为 ODAX），**旧目标已于 2024 年停用** [[L03-S17]] [[L03-S22]]。

| 目标 | 官方用途（简述）[[L03-S01]] | 常见转化位置 [[L03-S02]] | 代表性性能目标 [[L03-S04]] |
|---|---|---|---|
| **Awareness** | 触达最可能**记住**广告的人 | 广告本身（无需选择） | Reach、Impressions、Ad recall lift、ThruPlay |
| **Traffic** | 把人送到某个目的地 | Website、App、Messenger、WhatsApp、Calls、Instagram profile | Landing page views、Link clicks |
| **Engagement** | 找最可能互动、发消息、在广告/Page 上行动的人 | 广告本身（视频/帖子/活动）、消息应用、Website、App、Page、Calls | Conversations、Post engagement、Event responses、Conversions |
| **Leads** | 通过表单、消息、电话、注册收集**线索** | Website、Instant forms、Messenger、Instagram、WhatsApp、Calls、App | Leads、**Qualified leads**、Conversions |
| **App promotion** | 获取 App 安装或 App 内行动 | App（自动选择） | App installs、App events、Value |
| **Sales** | 找最可能**购买**的人（也可以优化加购等其他行动） | Website、App、Website and app、消息应用、Calls 等 | Conversions、Value of conversions |

两条容易踩坑的“硬规则”（网站场景）[[L03-S02]]：

- **Purchase 事件只在 Sales 目标下可选**；
- **Lead 事件只在 Leads 目标下可选**；Complete registration 在 Leads 和 Sales 下都可选。

所以“要网站线索”却选了 Engagement，你会发现事件列表里根本没有 Lead。`,
        },
        {
          type: 'callout',
          tone: 'warn',
          title: '旧教程正在误导你：新旧目标对照',
          md: `| 旧教程里的目标 | 现在怎么做 [[L03-S01]] |
|---|---|
| Conversions（转化量） | 按转化位置拆分到 **Engagement / Leads / Sales** |
| Reach、Brand awareness、Video views、Store traffic | **Awareness**（选对应性能目标） |
| Lead generation | **Leads**（再选转化位置） |
| Messages | 按位置拆分到 Traffic / Engagement / Leads / Sales |
| Catalog sales | **Sales**（创建时选择目录） |
| App installs | **App promotion** |
| Conversion leads | 现称 **Maximize number of qualified leads** [[L03-S08]] |
| Advantage+ shopping campaign（ASC） | **Advantage+ sales campaign**——这是自动化设置，不是第七个目标 [[L03-S19]] |

另外注意：在 Business Suite、Instagram 等处“推广/Boost”时选的 **ad goal**（如 Get more website visitors）是把“目标 + 位置 + 性能目标”打包好的设置，甚至可能默认 **Automatic**；Get more website visitors 对应的性能目标就是 Link clicks 或 Landing page views [[L03-S05]]。随手 Boost，很可能就在优化点击。`,
        },
        {
          type: 'widget',
          id: 'objective-drill',
          widget: 'ChoiceDrill',
          props: {
            kicker: '快速匹配练习',
            title: '这个业务需求，该选哪个目标？',
            sub: '每题只有一个最贴切的目标。判断依据：你真正想让系统去找“做什么事的人”。',
            layout: 'chips',
            items: [
              {
                id: 'd1',
                prompt: 'Nova Pal 发布前一个月，让北美科技爱好者**记住**这个新品牌（暂不要求任何行动）',
                options: [
                  { id: 'aw', text: 'Awareness', correct: true, feedback: 'Awareness 的用途就是触达最可能记住广告的人，Ad recall lift 只在 Awareness 下可选 [[L03-S01]] [[L03-S04]]。' },
                  { id: 'tr', text: 'Traffic', feedback: 'Traffic 会让系统找最可能点击/浏览的人。“被记住”不需要点击。' },
                  { id: 'en', text: 'Engagement', feedback: 'Engagement 找的是会互动的人；这里不要求任何行动。' },
                  { id: 'sa', text: 'Sales', feedback: '产品还没开售，没有可优化的购买事件。' },
                ],
              },
              {
                id: 'd2',
                prompt: '让更多人在 Nova Pal 发布会的 **Facebook 活动（Event）** 上点“参加/感兴趣”',
                options: [
                  { id: 'aw', text: 'Awareness', feedback: 'Awareness 没有活动回复这类性能目标 [[L03-S04]]。' },
                  { id: 'en', text: 'Engagement', correct: true, feedback: '活动回复（Event responses）是 Engagement 下“广告本身”位置的互动类型 [[L03-S02]] [[L03-S04]]。' },
                  { id: 'le', text: 'Leads', feedback: '活动回复不是线索——没有收集联系方式。' },
                  { id: 'tr', text: 'Traffic', feedback: 'Traffic 是把人送去某个目的地，不优化活动回复。' },
                ],
              },
              {
                id: 'd3',
                prompt: 'Nova Arm 希望更多人在**官网提交“预约演示”表单**',
                options: [
                  { id: 'tr', text: 'Traffic', feedback: '这就是开头的坑：Traffic 只会优化点击或落地页浏览 [[L03-S04]]。' },
                  { id: 'en', text: 'Engagement', feedback: 'Engagement 的网站事件列表中没有 Lead [[L03-S02]]。' },
                  { id: 'le', text: 'Leads', correct: true, feedback: 'Leads + Website + Lead 事件，性能目标为 Maximize number of leads（或 qualified leads）[[L03-S02]] [[L03-S04]]。' },
                  { id: 'sa', text: 'Sales', feedback: 'Sales 网站事件中没有 Lead；ToB 预约演示也不是线上购买 [[L03-S02]]。' },
                ],
              },
              {
                id: 'd4',
                prompt: '让 iPhone 用户**下载并激活** Nova Pal 的配套 App',
                options: [
                  { id: 'ap', text: 'App promotion', correct: true, feedback: 'App promotion：获取安装或 App 内行动，可选所有标准与自定义 App 事件 [[L03-S01]] [[L03-S02]]。' },
                  { id: 'tr', text: 'Traffic', feedback: 'Traffic 可以把人送到 App，但在 App 位置下只能优化点击等，无法优化安装 [[L03-S04]]。' },
                  { id: 'aw', text: 'Awareness', feedback: 'Awareness 不追求任何行动。' },
                  { id: 'sa', text: 'Sales', feedback: 'Sales 可以优化 App 内购买事件，但“获取新安装”是 App promotion 的核心用途 [[L03-S01]]。' },
                ],
              },
              {
                id: 'd5',
                prompt: 'Nova Pal 开放**官网预购**（在线付全款或定金）',
                options: [
                  { id: 'le', text: 'Leads', feedback: 'Leads 的网站事件中没有 Purchase [[L03-S02]]。' },
                  { id: 'tr', text: 'Traffic', feedback: '点击不等于购买。' },
                  { id: 'sa', text: 'Sales', correct: true, feedback: 'Sales + Website + Purchase。Purchase 只在 Sales 下可选 [[L03-S02]]。' },
                  { id: 'en', text: 'Engagement', feedback: 'Engagement 的网站事件中没有 Purchase [[L03-S02]]。' },
                ],
              },
              {
                id: 'd6',
                prompt: 'Nova Arm 想让更多潜在客户打开**一篇公开的行业博客**（不需要留资），为后续再营销积累人群',
                options: [
                  { id: 'tr', text: 'Traffic', correct: true, feedback: '把人送到网站目的地；优化 Landing page views 比 Link clicks 质量更高（页面加载完成才计数）[[L03-S13]]。如果想优化“读完”这种更深的行为，需要自定义事件，那是 Engagement 的做法 [[L03-S12]] [[L03-S22]]。' },
                  { id: 'le', text: 'Leads', feedback: '这里明确不需要留资。' },
                  { id: 'aw', text: 'Awareness', feedback: 'Awareness 没有网站转化位置，不以把人送到网站为目的 [[L03-S02]]。' },
                  { id: 'sa', text: 'Sales', feedback: '没有购买行为。' },
                ],
              },
            ],
          },
        },
      ],
    },
    // ─────────────────────────────── 4
    {
      id: 'signal',
      title: '优化事件：深度与信号量的取舍',
      kind: 'learn',
      blocks: [
        {
          type: 'md',
          md: `既然系统“优化什么就找什么”，那是不是**永远选最深的事件**（成交、购买）就好？Meta 的几条官方建议恰好互相拉扯：

| 官方建议 | 含义 |
|---|---|
| **优化中、深漏斗事件**能带来更好结果；这类事件通常只有 1%–30% 的用户会完成 [[L03-S12]] | 越接近生意越好 |
| 最大化转化数时，选择**每周至少约 50 次**的事件，系统需要这么多来学习（只计归因窗口内的转化）[[L03-S13]] | 信号太少，投放更难稳定 |
| 开始前 2 周内最好有 **100 次以上**该事件的归因转化 [[L03-S12]] | 同上 |
| 广告组通常在上次重大修改后**一周内约 50 个结果**时退出学习期；不够就显示 **Learning limited**，学习期 CPA 通常更高 [[L03-S14]] | 信号不足的代价：更不稳定、可能更贵 |
| 日预算至少为性能目标**平均成本的 10 倍**（经验规则）[[L03-S03]] | 事件越贵，需要的预算越多 |

把它们画成一条漏斗：

\`\`\`
越浅 ← ───────────────────────────── → 越深
曝光 → 点击 → 落地页浏览 → 留资/订阅 → 合格线索/加购 → 成交/购买
量大、便宜、离生意远            量少、昂贵、离生意近
\`\`\`

实用原则（**行业经验**，与上述官方建议一致）：**选“发生得足够频繁的最深事件”** [[L03-S23]]。官方在预测“0 转化”时的建议也是如此：购买是最稀有的转化，可以先改为加购或页面浏览这类更常见、但仍比互动更接近购买的事件 [[L03-S13]]。

注意这些数字的性质：“约 50 次/周”“10 倍预算”都是官方给出的**约数和建议**，不是开关——低于 50 次也能投放，只是更可能处于 Learning limited、表现更不稳定。`,
        },
        {
          type: 'callout',
          tone: 'info',
          title: 'Learning limited ≠ 不能盈利',
          md: `- **Learning limited** 描述的是“投放还不够稳定” [[L03-S14]]，不是“亏钱”或“账户有问题”。如果深事件的**业务 CPA / ROAS 在可接受范围内**，继续优化它完全合理。
- 只有当业务结果**不可接受**、且确认原因是信号不足时，才考虑上移到更浅的事件。
- 上移前先验证两件事：① 新事件**确实有量**（看 Ads Manager 中的归因数量 [[L03-S12]]）；② 它**能预测购买**（例如历史上发起结账的人中，有多少最终付款）。否则你可能换来更多、但与生意无关的“结果”。（这两条验证是基于官方建议的**合理推断**。）`,
        },
        {
          type: 'check',
          id: 'signal-calc',
          mode: 'predict',
          prompt: '先算一算（数字为示意）：Nova Pal 每月广告预算 **$4,000**。历史测试显示：一个**邮箱订阅**约 $4，一个**预购**约 $80。如果把全部预算放在一个广告组，哪个事件的信号量能达到“每周约 50 次”？',
          options: [
            { id: 'a', text: '两个都能', feedback: '预购：$4,000 ÷ $80 = 50 次/月 ≈ 12 次/周，远低于 50 次/周。' },
            { id: 'b', text: '只有邮箱订阅：约 1,000 次/月（约 230 次/周）；预购只有约 12 次/周', correct: true, feedback: '正确。按 10 倍规则，优化预购建议约 $800/天 [[L03-S03]]，而现在的预算只有约 $130/天。优化预购的广告组很可能处于 Learning limited [[L03-S14]]——这代表投放更不稳定，不代表一定亏损。' },
            { id: 'c', text: '只有预购，因为它离生意更近', feedback: '“离生意近”是优点，但信号量远低于约 50 次/周，系统更难稳定 [[L03-S13]] [[L03-S14]]。深度和信号量要一起看。' },
            { id: 'd', text: '都不能，至少要 $10,000', feedback: '算一下：订阅约 230 次/周，已经远超 50 次。' },
          ],
          explain: '这不意味着“预购不能优化”——即使处于 Learning limited，只要每单预购成本可以接受，继续优化预购也合理；预算更大、转化率提高、或发布日集中爆发时情况也会变。它意味着：**优化事件是一个和预算、转化率、业务可接受成本一起做的决定**，而不是“永远选最深”或“永远选最便宜”。',
        },
        {
          type: 'callout',
          tone: 'myth',
          title: '两个相反的误区',
          md: `- **“先用点击把系统喂饱，再慢慢变深”**：点击优化学到的是“爱点击的人” [[L03-S03]]，并不会自动“升级”为找买家的能力。浅层事件只在“更深的事件确实没有信号”时作为**过渡**，而且要尽量用 Landing page views 而不是 Link clicks [[L03-S13]]。
- **“永远直接优化成交”**：如果每周只有个位数成交，系统可能被预测为 0 转化，或长期 Learning limited [[L03-S13]] [[L03-S14]]。这时先看业务 CPA：可接受就继续；不可接受再考虑调整。

另外记住：**优化事件的任何变化都是“重大修改”，会让广告组重新进入学习期** [[L03-S15]]。不要今天改订阅、明天改预购。`,
        },
      ],
    },
    // ─────────────────────────────── 5
    {
      id: 'lab',
      title: '实验室：你优化什么，就得到什么',
      kind: 'explore',
      blocks: [
        {
          type: 'md',
          md: `下面两个模拟器给你同样的月预算，让你为广告组选择不同的优化事件，观察**“报表上的结果”**和**“业务真正关心的结果”**怎样分道扬镳。

先预测再动手：对 Nova Arm，你觉得哪个优化事件的“单次结果成本”最低？哪个的“每个 SQL 成本”最低？它们会是同一个吗？

阅读模拟器时注意：
- 结果是按一组**人为设定的假设**构造出来的一种可能，用来展示“优化什么就得到什么”，不是行业基准；
- **qualified leads** 选项假设 Nova Arm **已有每月 200+ 条的历史线索池**并完成 CRM 回传——这和课程主线中“每月约 60 条”的现状不同；
- 表单类型（官网表单 / 即时表单）与性能目标是两个不同的设置，模拟器中分开标注。`,
        },
        { type: 'widget', id: 'optimize-sim-tob', widget: 'OptimizeSim', props: { scenario: 'tob' } },
        {
          type: 'check',
          id: 'lab-tob-check',
          mode: 'check',
          prompt: '从模拟器中你观察到的规律，哪一条最准确？',
          options: [
            { id: 'a', text: '单次结果成本最低的选项，业务结果也最好', feedback: '模拟器正好展示了反例：点击最便宜，但几乎不产生 SQL。“单次结果成本”的“结果”是什么，取决于你优化的事件 [[L03-S23]]。' },
            { id: 'b', text: '优化事件越深，结果数越少、单次成本越高，但每个业务结果的成本可能更低——前提是事件有足够的信号量', correct: true, feedback: '这就是“深度 vs 信号量”的取舍。注意模拟器的数字只是示意，真实账户需要你自己测量。' },
            { id: 'c', text: '应该永远选 CRM 合格线索（qualified leads）', feedback: '模拟器里它表现好，是因为假设了每月 200+ 条的线索池和完整 CRM 回传 [[L03-S10]]。现实中不满足这些前提时，效果可能不如预期。' },
          ],
          explain: '复盘时，先把“结果”翻译回业务语言：**这个结果是点击？表单？还是 SQL？** 然后用同一把尺子（如每个 SQL 成本）比较不同广告组。',
        },
        {
          type: 'md',
          md: '接下来是 Nova Pal。注意：ToC 模拟器的场景设定为**预购已经开放**（处于发布后），所以“预购”是一个可以真实优化的事件——这和发布前一个月只能收集订阅的情况不同。',
        },
        { type: 'widget', id: 'optimize-sim-toc', widget: 'OptimizeSim', props: { scenario: 'toc' } },
        {
          type: 'reveal',
          id: 'lab-toc-reflect',
          prompt: '在 ToC 模拟（预购已开放）中，“邮箱订阅”和“预购”两个选项各自的优缺点是什么？如果月预算只有约 $4,000，你选哪个做主优化事件？你会看哪些业务指标来决定是否调整？',
          placeholder: '写下你的选择和取舍……',
          answerMd: `参考思路：

- **邮箱订阅（CompleteRegistration）**：信号量大，投放更容易稳定；订阅名单可用于邮件和再营销。缺点是订阅≠购买，系统找的是“会订阅”的人。
- **预购（Purchase）**：最接近收入；但预算有限时每周可能远不到约 50 次，广告组多半处于 Learning limited [[L03-S14]]。

预购已开放时，一个合理做法是**直接测试 Sales + Purchase**，用每单预购成本 / ROAS 判断：
- 如果每单成本在业务可接受范围内，即使显示 Learning limited 也可以继续——它代表“不够稳定”，不代表“不赚钱”；
- 如果成本不可接受、且确认是信号不足，再考虑上移到 InitiateCheckout 或订阅——前提是先验证这个事件有量、且历史上能预测购买 [[L03-S13]]。

两者也可以并行：订阅广告组负责“攒人”，预购广告组负责“收割”。（具体的系列结构在 Chapter 02 讲。）`,
        },
      ],
    },
    // ─────────────────────────────── 6
    {
      id: 'tob-case',
      title: 'ToB 案例：Nova Arm 的线索质量从哪里来',
      kind: 'case',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'sales', text: '我不在乎有多少表单，我在乎的是能约上会议的 SQL。能不能让 Meta 直接找“会成为 SQL 的人”？' },
            { who: 'dev', text: '我们的 CRM 能把线索阶段推给 Meta 吧？Lesson 01 说过要用 System user 接 Conversions API。' },
            { who: 'mentor', text: '可以，这就是 **qualified leads**（旧称 conversion leads）。但它有门槛，先看看 Nova Arm 现在有哪几条路。' },
          ],
        },
        {
          type: 'md',
          md: `### Nova Arm 的四条路

| 方案 | 设置 | 系统去找谁 | 代价 / 前提 |
|---|---|---|---|
| ① Traffic | Traffic + Website + Landing page views / Link clicks | 最可能浏览/点击的人 [[L03-S03]] | 与线索无直接关系，就是开头的坑 |
| ② 官网线索 | Leads + Website + **Lead** 事件 → Maximize number of leads | 最可能在官网留资的人 [[L03-S02]] [[L03-S04]] | 需要 Pixel / Conversions API 正确记录表单提交（Chapter 04）；官网表单门槛较高，量相对少 |
| ③ 即时表单 | Leads + **Instant forms** → Maximize number of leads | 最可能留下联系方式的人 [[L03-S08]] | 不离开 Facebook/Instagram、信息可预填，通常量更大、更便宜；但更容易出现“随手一填”的低意向线索（行业经验） |
| ④ CRM 质量优化 | Leads + Instant forms（帮助中心称也支持 Website）→ **Maximize number of qualified leads** | 留资后**最可能转化**的人 [[L03-S08]] | 需 Conversions API for CRM、回传线索阶段；两条路径的匹配方式与门槛不同，见下 |

关于 ③：据从业者转述 Meta 的说明，Instant form 有 **More volume**（默认、提交最快）和 **Higher intent**（增加“企业可能联系你”的提示和确认页）等类型；当每条线索都需要销售跟进时，Higher intent 更合适 [[L03-S25]]。（官方原文未能直接读取，属于**待核实的行业转述**。）

### ④ 的门槛：不是“开个开关”，而且两条路径不同

**路径 A：即时表单（Instant forms）+ CRM 回传**——开发者文档的适配建议是针对这条路径写的 [[L03-S10]]：

- 建议在 CRM 中保存 Meta 的 **lead_id**（15–17 位）并随事件回传；**没有 lead_id 时，可以改发点击 ID、电话、邮箱等客户参数**用于匹配；
- 至少每天回传一次线索阶段；
- **每月至少约 200 条线索**（帮助中心的对比表写“每月超过 250 条”，并称 lead_id 为必需 [[L03-S07]]——两份文档说法不一致）；
- 要优化的阶段（如 SQL）在线索产生后 **28 天内**发生，转化率在 **1%–40%** 之间；从集成到见效约 **3–4 周**。

**路径 B：官网表单 + CRM 回传**——帮助中心称 qualified leads 也可用于网站表单 [[L03-S04]] [[L03-S08]]。网站表单没有 Meta 生成的 lead_id，CRM 事件只能靠邮箱、电话、点击 ID 等**客户信息参数**与广告互动匹配（这是根据 S10“无 lead_id 时发送客户参数”的说明做的**合理推断**）。这条路径的线索量门槛，我们在已读文档中**没有找到明确数字**——不要把 200/250 当作它的通用开关。

两条路径的共同入口：在 Ads Manager 创建线索广告时选择 **Qualified leads**，或在 Events Manager 添加 **CRM** 数据源 [[L03-S09]]。帮助中心称，使用 CRM 集成 + qualified leads **可能**获得更低的每条优质线索成本 [[L03-S08]]——注意官方用的是“may”，不是保证。`,
        },
        {
          type: 'callout',
          tone: 'warn',
          title: '官方文档之间的不一致',
          md: `- 帮助中心：qualified leads **可用于网站表单和 instant forms**，并在 Leads + Website 位置下列出 [[L03-S04]] [[L03-S08]]。
- 开发者文档：Conversion Leads **目前只兼容 Instant Forms** [[L03-S10]]。

这类不一致在 Meta 文档中很常见（产品先上线，文档后同步）。**以你账户中 Ads Manager 的实际可选项为准**——这正是本课实操任务要你亲自查看的内容。`,
        },
        {
          type: 'check',
          id: 'tob-volume-check',
          mode: 'check',
          prompt: 'Nova Arm 改用 **Instant forms** 后，每月约 **60 条**线索，其中约 8 条成为 SQL（约 13%），SQL 通常在留资后 2–3 周内确定。CRM 已经保存了每条线索的 Meta lead_id。现在**直接**把主力广告组切到 qualified leads（优化 SQL）合适吗？',
          options: [
            { id: 'a', text: '合适，SQL 是业务目标，越早优化越好', feedback: '方向没错，但 60 条/月远低于开发者文档对即时表单路径建议的约 200 条/月（帮助中心写 250）[[L03-S07]] [[L03-S10]]，系统能用来学习的信号太少。' },
            { id: 'b', text: '暂不合适：先用 Leads 优化线索并把 CRM 回传搭好、持续积累阶段数据；线索量接近官方建议量级后，再测试 qualified leads', correct: true, feedback: '正确。转化率（13%）和时间窗口（28 天内）都符合即时表单路径的适配建议，卡住的是线索量 [[L03-S10]]。先把“回传管道”建好不浪费——它本身也是衡量线索质量的基础。' },
            { id: 'c', text: '不合适，ToB 根本不适合在 Meta 上做线索', feedback: '过于悲观。问题是“现在的信号量是否够用”，而不是渠道本身。' },
            { id: 'd', text: '合适，但要把转化率提高到 50% 以上', feedback: '官方适配条件是目标阶段转化率在 1%–40% 之间 [[L03-S10]]；13% 已经在范围内。' },
          ],
          explain: '这里的“先 Leads、后 qualified leads”是根据官方门槛做的**合理推断**，不是 Meta 官方给出的固定路线。不同账户的实际表现可能不同，需要测试验证。',
        },
        {
          type: 'reveal',
          id: 'tob-plan',
          prompt: '为 Nova Arm 写一个“分阶段”的优化事件路线图（2–3 个阶段，每个阶段写清：优化什么、为什么、什么时候进入下一阶段）。',
          answerMd: `参考路线（不是唯一答案）。注意：你是在**写建议**，真实账户中的新建、预算调整和关停由获授权的负责人审批后执行。

1. **现在（提交迁移建议）**：建议把线索预算从 Traffic 迁移到 Leads + Website + Lead（或 Instant forms + Higher intent 表单并加 1–2 个筛选问题）。你可以在 Ads Manager 里搭一个**未发布草稿**供负责人审阅；Traffic 系列何时降预算、何时停，由负责人决定。同时建议工程团队用 System user 把 CRM 的线索阶段（MQL、SQL）回传：即时表单线索回传 lead_id；官网表单线索回传邮箱、电话、点击 ID 等匹配参数 [[L03-S09]] [[L03-S10]]。
2. **积累期**：持续观察每月线索量和各阶段转化率；建议用**每个 SQL 成本**而不是 CPL 评估广告组与代理商。
3. **切换条件**：线索量接近官方建议的量级（即时表单路径约 200–250 条/月）、CRM 每天稳定回传 → 建议新建一个 qualified leads 广告组做对比测试，而不是直接改掉在投广告组（优化事件变化会重启学习期 [[L03-S15]]）。

取舍：如果长期达不到线索量门槛，就留在 ②/③，用表单设计和 CRM 反馈来控制质量。`,
        },
      ],
    },
    // ─────────────────────────────── 7
    {
      id: 'toc-case',
      title: 'ToC 案例：Nova Pal 从邮箱订阅到预购',
      kind: 'case',
      blocks: [
        {
          type: 'md',
          md: `Nova Pal 的业务目标是**发布日的预购数**，但发布前它还买不到。每个阶段可优化的“最深事件”不一样：

| 阶段 | 业务动作 | 目标 + 位置 + 事件 | 依据 |
|---|---|---|---|
| 预热（T-30 天） | 官网邮箱订阅 | Leads（或 Sales）+ Website + **CompleteRegistration** | 官方事件定义中，订阅邮件的示例就是 CompleteRegistration；它在 Leads 和 Sales 下都可选 [[L03-S02]] [[L03-S11]] |
| 社群 | 点击 Discord 邀请 | Meta 没有相关标准事件；可在官网“加入 Discord”按钮上设**自定义事件**（如 DiscordInviteClick；自定义网站事件可在 Sales/Leads/Engagement 中优化）[[L03-S12]] | 这只能证明“点击了邀请链接”，**不能证明真的加入**——有人点了没注册、有人通过其他渠道加入。它只是代理指标；真实加入数要在 Discord 一侧统计（如专用邀请链接的使用次数），且无法回传给 Meta 作为“加入”信号（合理推断）。是否值得优化取决于社群对预购的贡献 |
| 发布日 | 官网预购 | Sales + Website + **Purchase** | Purchase 只在 Sales 下可选 [[L03-S02]] |
| 预购成本不可接受、且确认信号不足时 | 结账/加购 | Sales + Website + InitiateCheckout / AddToCart（过渡；先验证事件有量且能预测购买） | 官方对“预测 0 转化”的建议 [[L03-S13]] |

两个常被忽略的细节：

- **Subscribe ≠ 邮箱订阅**：Subscribe 标准事件指开始**付费**订阅 [[L03-S11]]。邮箱订阅用它会让你的数据口径和 Meta 的定义不一致。
- **事件要提前准备**：新建或修改的事件最多需要 **72 小时**才能用于优化 [[L03-S12]]。发布日当天才装 Purchase 事件，就来不及了。`,
        },
        {
          type: 'widget',
          id: 'toc-drill',
          widget: 'ChoiceDrill',
          props: {
            kicker: '情境决策',
            title: '为 Nova Pal 的每个阶段选设置',
            sub: '每题选一套“目标 + 优化事件”。判断依据：当前阶段能优化的最深、且信号足够的事件。',
            items: [
              {
                id: 'p1',
                prompt: '**T-30 天**：产品页已上线，只有“订阅发布通知”表单。月预算 $4,000，订阅约 $4/个。',
                options: [
                  { id: 'a', text: 'Traffic + Landing page views', feedback: '会带来大量浏览，但系统不会去找“会订阅的人”。订阅事件已经存在且信号充足，没有理由停在更浅的层。' },
                  { id: 'b', text: 'Leads + Website + CompleteRegistration', correct: true, feedback: '订阅是这个阶段能优化的最深事件，且约 230 次/周的信号量充足 [[L03-S11]] [[L03-S13]]。' },
                  { id: 'c', text: 'Sales + Website + Purchase', feedback: '还没开放预购，Purchase 事件没有数据，系统会预测 0 转化 [[L03-S13]]。' },
                  { id: 'd', text: 'Leads + Website + Subscribe', feedback: 'Subscribe 是付费订阅的标准事件 [[L03-S11]]，用它记录邮箱订阅会让口径混乱。' },
                ],
              },
              {
                id: 'p2',
                prompt: '**发布日起**：开放预购，日预算提高到 $1,000，前三天每天约 15–20 单预购。',
                options: [
                  { id: 'a', text: 'Sales + Website + Purchase', correct: true, feedback: '每周约 100 单以上，超过每周约 50 次的建议；按约 $50–70 的 CPA，日预算 $1,000 也满足“10×CPA”的经验规则 [[L03-S03]] [[L03-S13]]。' },
                  { id: 'b', text: '继续 Leads + CompleteRegistration', feedback: '已经有足够的购买信号，继续优化订阅等于让系统找“会订阅但不一定会买”的人。' },
                  { id: 'c', text: 'Leads + Website + Purchase', feedback: 'Leads 目标的网站事件里没有 Purchase [[L03-S02]]。' },
                  { id: 'd', text: 'Awareness + Reach', feedback: '发布日要的是预购，Reach 不追求任何行动 [[L03-S04]]。' },
                ],
              },
              {
                id: 'p3',
                prompt: '**发布两周后**：热度下降，日预算降回 $150，每周只有约 10 单预购，广告组显示 Learning limited。每单预购成本从发布周的 $60 升到约 $140，明显高于业务可接受的上限 $90；历史数据显示，发起结账（InitiateCheckout）的人约 40% 最终付款，每周约 60 次。',
                options: [
                  { id: 'a', text: '换成 Traffic + Link clicks，先把流量拉起来', feedback: '会从“找买家”退回到“找爱点击的人” [[L03-S03]]，过度退让。' },
                  { id: 'b', text: '保持 Purchase 不动，每天改一次素材和定向直到退出学习期', feedback: '频繁的重大修改只会不断重启学习期 [[L03-S15]]。' },
                  { id: 'c', text: '新建广告组测试优化 InitiateCheckout（或合并广告组集中预算），用“每单预购成本”判断效果', correct: true, feedback: '业务成本已不可接受，且 InitiateCheckout 已验证有量（约 60 次/周）、能预测购买（约 40% 付款），满足上移的前提。这是官方对信号不足的建议之一 [[L03-S13]] [[L03-S14]]。新建测试而不是直接改动，避免重启学习期 [[L03-S15]]。（如果每单成本仍在 $90 以内，继续 Purchase 也合理。）' },
                ],
              },
            ],
          },
        },
      ],
    },
    // ─────────────────────────────── 8
    {
      id: 'diagnose',
      title: '诊断台：好看的数据，没有生意',
      kind: 'explore',
      blocks: [
        {
          type: 'md',
          md: `诊断“目标/事件错位”问题的通用顺序：

1. **结果是什么？**先看广告组的性能目标与 Results 列的口径（点击、表单还是购买）[[L03-S06]] [[L03-S23]]；
2. **和业务目标差几层？**把广告结果与 CRM / 订单数据对齐，算出每个业务结果的成本；
3. **信号够不够？**看每周结果数与学习状态 [[L03-S14]]；
4. **怎么改？**目标不能改就新建 [[L03-S16]]；改优化事件会重启学习期 [[L03-S15]]，优先新建对照。作为学习者，你的产出是**诊断结论 + 迁移建议**（必要时附未发布草稿），真实的新建、预算和关停由获授权负责人审批执行。`,
        },
        {
          type: 'widget',
          id: 'objective-troubleshooter',
          widget: 'Troubleshooter',
          props: {
            cases: [
              {
                id: 'c-traffic',
                title: '案例 1 · 代理商的“超低 CPC”',
                symptom: 'Nova Arm 的广告系列 CPC $0.40、CTR 3%，但月度只有 22 个演示预约、1 个 SQL。你已用测试提交确认官网表单和 Lead 事件正常，落地页与主要素材和上季度相同。代理商建议“继续加预算，量大了线索自然会来”。',
                stages: [
                  {
                    q: '你首先核查哪个设置？',
                    options: [
                      { id: 'a', text: '广告组的性能目标：发现是 Traffic + Maximize number of link clicks', correct: true, feedback: '先看系统在为什么出价。Link clicks = 找最可能点击的人 [[L03-S03]]，在其他条件已核验不变时，这能解释“点击多、线索少”。' },
                      { id: 'b', text: '先把预算翻倍试试', feedback: '这不是“核查”，而且在错误的优化方向上加预算，只会买到更多“爱点击的人”。调整预算也不是学习者该做的操作。' },
                      { id: 'c', text: '先换一批素材', feedback: '素材与上季度相同，不是这次变化的来源；先确认确实变化了的设置——系统的优化方向。' },
                    ],
                  },
                  {
                    q: '确认是 Traffic 目标。你向负责人提交什么建议？',
                    options: [
                      { id: 'a', text: '建议在现有广告系列里把目标改成 Leads', feedback: '已发布广告系列的目标无法修改 [[L03-S16]]。' },
                      { id: 'b', text: '提交迁移建议：新建 Leads 广告系列（Website + Lead 事件），附一个未发布草稿供审阅；Traffic 系列的预算调整与关停时间由获授权负责人审批执行', correct: true, feedback: '目标不能改就新建 [[L03-S16]]；Lead 事件只在 Leads 目标下可选 [[L03-S02]]。你负责诊断和方案，真实账户的发布、预算与关停交给有权限、有审批的人。' },
                      { id: 'c', text: '建议保持 Traffic，只把性能目标改成 Landing page views', feedback: 'LPV 比 link clicks 好一点 [[L03-S13]]，但仍然不是线索。' },
                    ],
                  },
                ],
                lesson: '诊断第一步永远是“系统在为什么出价”。Traffic 目标的漂亮 CPC，衡量的是点击效率，不是生意。',
              },
              {
                id: 'c-junk',
                title: '案例 2 · 线索很多，销售说都是垃圾',
                symptom: '改用 Leads + Instant forms + Maximize number of leads 后，Nova Arm 每月 300 条线索、CPL $20。但销售说大量电话打不通、有人不记得填过表。',
                stages: [
                  {
                    q: '最可能的原因是？',
                    options: [
                      { id: 'a', text: '系统按“最可能留下联系方式的人”优化，而预填表单让提交门槛很低，于是低意向提交也很多', correct: true, feedback: 'Maximize number of leads 的定义就是找最可能留资的人 [[L03-S08]]；它不知道哪些线索后来成了 SQL。' },
                      { id: 'b', text: 'Meta 在伪造线索', feedback: '没有证据。先从优化目标和表单设计找原因。' },
                      { id: 'c', text: '预算太高了', feedback: '预算大小不是质量差的根本原因。' },
                    ],
                  },
                  {
                    q: '以下哪个建议组合最合理？',
                    options: [
                      { id: 'a', text: '回到 Traffic 目标，线索少一点但更“干净”', feedback: '退回点击优化，离业务更远了 [[L03-S03]]。' },
                      { id: 'b', text: '改用 Higher intent 表单、加 1–2 个筛选问题；把 CRM 阶段回传给 Meta；线索量满足门槛后测试 qualified leads', correct: true, feedback: '在表单层控制门槛（行业转述 [[L03-S25]]），在信号层让系统看到“哪些线索变成了 SQL” [[L03-S08]] [[L03-S10]]。' },
                      { id: 'c', text: '每天手动删除垃圾线索就行', feedback: '能清理 CRM，但系统仍在学习“留资就算成功”，问题会持续。' },
                    ],
                  },
                ],
                lesson: '线索质量问题的根源往往是“系统只看得到表单，看不到后续”。要么提高表单门槛，要么把后续阶段回传给系统。',
              },
              {
                id: 'c-limited',
                title: '案例 3 · 预购广告组一直 Learning limited',
                symptom: 'Nova Pal 的 Sales + Purchase 广告组日预算 $100，已经跑了 3 周，状态一直是 Learning limited。每单预购成本约 $80 且每周波动很大，业务可接受的上限是 $60。',
                stages: [
                  {
                    q: 'Learning limited 最可能的原因是？',
                    options: [
                      { id: 'a', text: '每周只有约 9 单，远低于退出学习期通常需要的约 50 个结果', correct: true, feedback: '$700/周 ÷ $80 ≈ 9 单/周 [[L03-S14]]；按 10 倍规则，建议日预算约 $800 [[L03-S03]]。注意：Learning limited 本身不等于亏损，这里需要调整是因为 $80 超出了可接受上限。' },
                      { id: 'b', text: '账户被 Meta 限制了', feedback: 'Learning limited 是投放学习状态，不是账户限制 [[L03-S14]]。' },
                      { id: 'c', text: 'Purchase 事件坏了', feedback: '有约 9 单/周的记录说明事件在工作。先排查信号量。' },
                    ],
                  },
                  {
                    q: '在预算不能增加的前提下，你建议怎么做？',
                    options: [
                      { id: 'a', text: '建议合并同类广告组集中信号；或先验证 InitiateCheckout 每周有足够量、且历史上能预测购买，再新建一个优化它的对照广告组，用“每单预购成本”评估', correct: true, feedback: '官方建议：合并广告组、或选择更常见但仍接近购买的事件 [[L03-S13]]；上移前先验证事件的量与预测力，避免换来与生意无关的结果。' },
                      { id: 'b', text: '改为 Awareness + Reach，提高曝光', feedback: 'Reach 不追求任何行动 [[L03-S04]]，离“预购”更远。' },
                      { id: 'c', text: '每隔两天调整一次定向，帮系统找人', feedback: '定向变化是重大修改，会不断重启学习期 [[L03-S15]]。' },
                    ],
                  },
                ],
                lesson: 'Learning limited 是“不够稳定”的信号，不是“不赚钱”的判决。先看业务成本：可接受就继续；不可接受且确认信号不足，再在验证后上移一层或集中信号。',
              },
            ],
          },
        },
      ],
    },
    // ─────────────────────────────── 9
    {
      id: 'wrap',
      title: '回到复盘会',
      kind: 'wrap',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'boss', text: '所以代理商的 $0.40 CPC，到底是好还是不好？下个月该怎么投？' },
            { who: 'mentor', text: '用你这节课学到的四层结构回答他：先说清楚系统在优化什么，再给出下个月的设置和衡量方式。' },
          ],
        },
        {
          type: 'reveal',
          id: 'reply-boss',
          prompt: '写给老板的回复（3–5 句话）：问题出在哪、为什么、下个月怎么设置、用什么指标判断好坏。',
          placeholder: '例如：$0.40 的 CPC 说明……，但我们的业务目标是……。原因是……。下个月……，衡量指标是……',
          answerMd: `一个好的回复大致是这样：

> $0.40 的 CPC 说明代理商很擅长买“点击”，但这正是问题：广告用的是 Traffic 目标、优化 link clicks，Meta 就去找最可能点击的人，而不是最可能预约演示的人——系统完全按我们的指令在做。
> 我的建议是：新建 Leads 广告系列，优化官网的 Lead 事件（或带筛选问题的高意向表单），我可以先搭好未发布草稿给你和代理商审阅，经你批准后由有权限的负责人上线、并安排 Traffic 系列的预算迁移；同时把 CRM 中的 SQL 阶段回传给 Meta；线索量接近官方建议的量级后，再测试直接优化“合格线索”。
> 评估指标从 CPC/CPL 改为**每个 SQL 成本**，并要求代理商按这个口径汇报。

检查你的回复是否包含：**诊断**（优化事件与业务目标错位）、**机制**（系统找“做这件事的人”）、**设置**（目标 + 位置 + 事件）、**衡量口径**（业务结果成本）以及**信号量的考虑**。`,
        },
        {
          type: 'callout',
          tone: 'info',
          title: '接下来',
          md: '去做**实操练习**：在 Ads Manager 里打开创建流程，亲眼看看每个目标下有哪些转化位置和性能目标（只看不发布）。然后参加**课后考核**。Lesson 04 会解释：系统拿到你的优化事件后，是如何在竞价中“出价”的。',
        },
      ],
    },
  ],

  practice: {
    title: '在 Ads Manager 中“拆开”六大目标（只读 / 未发布草稿）',
    intro: `用真实后台验证本课的“地图”。你会得到一份**本账户的“目标 → 位置 → 性能目标”对照表**，并且能确认 qualified leads 在你的账户里是否可用——这是文档之间不一致、只能自己看的内容。

全部任务**只看不发布**：进入创建流程只是为了查看选项。练习草稿要用可识别的名字标记，结束时只删除你自己的练习草稿。`,
    safety: [
      '**绝不点击 Publish（发布）**。创建流程中只查看选项。',
      '**不要编辑任何正在投放的广告系列、广告组或广告**，包括预算、优化事件、定向——这些都可能重启学习期或产生费用。',
      'Ads Manager 可能自动保存草稿：进入创建流程后，第一件事是把广告系列名称改为“L03练习-你的名字-日期”，并记下名称。结束时**只逐项删除这些本人练习草稿**。',
      '共享账户中可能有代理商或同事的未发布更改：**不要使用全局的 Discard drafts / “放弃所有更改”**；无法确认归属的草稿一律不删，告知账户负责人即可。',
      '不要在 Events Manager 中创建、修改或删除事件与数据源；不要连接 CRM。',
      '如果你没有广告账户权限，或账户被限制，改做下方的替代练习。',
    ],
    tasks: [
      {
        id: 'objective-menu',
        title: '查看六大目标及其说明',
        where: 'Ads Manager → Campaigns → **+ Create**',
        steps: [
          '点击 Create，在选择广告目标的窗口中逐个点选六个目标（不要点 Continue），阅读界面上的说明和示例。',
          '记录：每个目标的界面说明中，有哪些和本课表格一致或不同？',
          '关闭窗口（点 Cancel / X）。',
        ],
        record: '六个目标的界面说明（各一句）+ 与本课不同之处',
      },
      {
        id: 'leads-goals',
        title: '拆开 Leads：转化位置与性能目标',
        where: 'Create → 选择 **Leads** → Continue →（如出现）选择手动设置 → 广告组层级的 Conversion 区块',
        steps: [
          '进入后先把广告系列名称改为“L03练习-你的名字-日期”，并记下这个名称（后续清理只认这个名称）。',
          '在广告组层级，依次切换 Conversion location：Website、Instant forms、Website and instant forms、Messenger 等。',
          '每切换一个位置，展开 Performance goal 下拉，记录可选项；特别注意是否出现 **Maximize number of qualified leads**，以及它在 Website 位置下是否可选。',
          '选择 Website 时，查看转化事件列表中是否有 Lead、CompleteRegistration；事件旁是否显示“无近期活动”等提示（只看，不改）。',
          '不要填写预算、不要点 Publish。',
        ],
        record: '位置 → 可选性能目标对照表；qualified leads 是否可用、在哪些位置可用',
      },
      {
        id: 'sales-events',
        title: '拆开 Sales：能优化哪些网站事件',
        where: '另开 Create → 选择 **Sales** → Continue → 广告组层级 Conversion 区块',
        steps: [
          '同样先把广告系列名称改为“L03练习-你的名字-日期-Sales”，并记下名称。',
          '把 Conversion location 设为 Website，查看 dataset 下拉与转化事件列表：Purchase、InitiateCheckout、AddToCart 是否都在？',
          '展开 Performance goal，记录除 conversions / value 之外还有哪些“非转化”性能目标（如 landing page views、link clicks）。',
          '如可选，点选 Impressions 或 Link clicks，观察界面是否给出提醒；然后不发布、直接离开。',
        ],
        record: 'Sales 下可选事件与性能目标；是否看到“优化非转化目标”的提示',
      },
      {
        id: 'audit-existing',
        title: '审查现有广告的“结果”口径（只读）',
        where: 'Ads Manager → Campaigns / Ad sets 表格',
        steps: [
          '如果账户中有历史或在投广告组，查看 Results、Cost per result、Delivery 列（如需添加列，只改表格视图，不改广告）。',
          '逐个查看广告组的结果类型（Results 列下方的小字，如 Link clicks、Leads、Purchases），判断它与业务目标差几层。',
          '记录处于 Learning / Learning limited 的广告组及其每周结果数。',
        ],
        record: '广告组 | 目标 | 结果类型 | 与业务目标差几层 | 学习状态',
      },
      {
        id: 'discard-drafts',
        title: '清理：只删除本人的练习草稿',
        where: 'Ads Manager → Campaigns 表格中名称为“L03练习-…”的草稿行',
        steps: [
          '对照你在前面任务中记下的草稿名称，在 Campaigns 表格中逐个找到它们（只认名称完全匹配的行）。',
          '逐项勾选这些草稿，用该行的 Delete / 删除草稿操作删除；**不要使用页面顶部的全局 Discard drafts**，它可能连带丢弃代理商或同事的未发布更改。',
          '找不到、或无法确认是否属于你的草稿，一律不删，记录下来并告知账户负责人。',
          '刷新页面，确认你记录的练习草稿已不存在。',
        ],
        record: '本次练习草稿名称清单 + 每个是否已删除；无法确认归属而未删除的草稿（如有）',
      },
    ],
    fallback: `**没有广告账户权限？做这份“纸面对照”。**

1. 打开 Meta 帮助中心的两篇公开文章（无需登录）：[Available conversion locations and events by objective](https://www.facebook.com/business/help/2035196646663270) 和 [Performance goals available by ad objective and conversion location](https://www.facebook.com/business/help/416997652473726)。
2. 为 Nova Arm 和 Nova Pal 各填一张表：**业务目标 → 目标 → 位置 → 事件 → 性能目标 → 每周预计信号量 → 评估指标**。
3. 找出下面这份“代理商方案”中的至少 4 个问题，写在笔记里：

> Nova Pal 预热期：Traffic + Link clicks，因为点击最便宜；邮箱订阅用 Subscribe 事件记录；发布日当天上午安装 Purchase 事件，下午把预热广告系列的目标改为 Leads 并优化 Purchase；效果不好就每天调整优化事件。

<details><summary>参考答案要点</summary>

预热期应优化订阅事件而非点击；邮箱订阅应用 CompleteRegistration（Subscribe 是付费订阅）；事件最多 72 小时后才能用于优化，要提前安装；已发布广告系列的目标不能修改；Purchase 只能在 Sales 下优化；频繁更换优化事件会不断重启学习期。
</details>`,
  },

  quiz: [
    {
      id: 'q01',
      type: 'single',
      dimension: '概念',
      prompt: '关于广告目标（objective）、转化位置（conversion location）和性能目标（performance goal），哪种说法最准确？',
      options: [
        { id: 'a', text: '三者是同一个设置的不同叫法', feedback: '不是。它们分别在广告系列和广告组层级设置，回答不同的问题 [[L03-S01]]。' },
        { id: 'b', text: '目标在广告系列层设置，表示整体想要的结果；转化位置和性能目标在广告组层设置，分别表示“在哪里行动”和“系统为哪个结果出价”', correct: true, feedback: '正确 [[L03-S01]] [[L03-S03]] [[L03-S05]]。' },
        { id: 'c', text: '目标决定系统为什么出价，性能目标只影响报表', feedback: '反了。性能目标才是系统在竞价中为之出价的结果 [[L03-S03]]。' },
        { id: 'd', text: '性能目标必须与目标同名，例如 Sales 目标只能优化购买', feedback: 'Sales 目标下也可以优化 link clicks、landing page views 等 [[L03-S03]] [[L03-S04]]。' },
      ],
      explanation: '“目标 → 位置 → 性能目标/事件”三层，加上你自己的“业务目标”，就是本课的四层结构。',
      reviewStepId: 'layers',
    },
    {
      id: 'q02',
      type: 'single',
      dimension: '机制',
      prompt: '一个 **Sales** 目标的广告系列中，广告组的性能目标是 **Maximize number of link clicks**。系统在竞价中为什么出价？',
      options: [
        { id: 'a', text: '购买，因为目标是 Sales', feedback: '目标只决定可选项；出价对象是性能目标 [[L03-S03]] [[L03-S06]]。' },
        { id: 'b', text: '链接点击——它会把广告展示给最可能点击的人', correct: true, feedback: '正确。官方举的例子正是 Sales 目标下优化 link clicks [[L03-S03]]。' },
        { id: 'c', text: '先找点击的人，再从中找购买的人', feedback: 'Meta 没有说明存在这种两段式优化。' },
        { id: 'd', text: '系统会自动改为优化购买', feedback: '系统不会替你改性能目标。' },
      ],
      explanation: '“You get what you optimize for”：复盘任何广告组，先看它的性能目标。',
      reviewStepId: 'layers',
    },
    {
      id: 'q03',
      type: 'multiple',
      dimension: '机制',
      prompt: '为什么“直接优化最深的事件（如购买、成交）”**不一定**是最好的选择？（多选）',
      options: [
        { id: 'a', text: '系统需要足够的信号学习，官方建议所选转化每周至少约 50 次', correct: true, feedback: '正确 [[L03-S13]] [[L03-S14]]。' },
        { id: 'b', text: '深事件更贵，按经验规则日预算应至少为平均成本的 10 倍，预算可能撑不起来', correct: true, feedback: '正确 [[L03-S03]]。' },
        { id: 'c', text: '信号不足的广告组可能长期处于 Learning limited，学习期 CPA 通常更高', correct: true, feedback: '正确 [[L03-S14]]。' },
        { id: 'd', text: '因为 Meta 禁止新账户优化购买事件', feedback: '没有这样的规定。问题在于信号量，而不是权限。' },
      ],
      explanation: '深度和信号量要一起看：**选发生得足够频繁的最深事件**。这不是“永远选浅”，官方同样建议优化中深漏斗事件 [[L03-S12]]；而且“约 50 次/周”是约数——低于它时广告组更不稳定，但只要业务 CPA 可接受，继续优化深事件也合理。',
      reviewStepId: 'signal',
    },
    {
      id: 'q04',
      type: 'single',
      dimension: '应用',
      prompt: 'Nova Pal 预热期要收集**官网邮箱订阅**（免费订阅发布通知）。哪套设置最合适？',
      options: [
        { id: 'a', text: 'Traffic + Website + Landing page views', feedback: '会找“会浏览”的人，不是“会订阅”的人 [[L03-S03]]。' },
        { id: 'b', text: 'Leads + Website + CompleteRegistration', correct: true, feedback: '官方事件定义中，订阅邮件的示例就是 CompleteRegistration，且它在 Leads 下可选 [[L03-S02]] [[L03-S11]]。' },
        { id: 'c', text: 'Leads + Website + Subscribe', feedback: 'Subscribe 是开始**付费**订阅 [[L03-S11]]，用它记录免费邮箱订阅会让口径混乱。' },
        { id: 'd', text: 'Engagement + Website + Lead', feedback: 'Engagement 的网站事件中没有 Lead [[L03-S02]]。' },
      ],
      explanation: '选事件时，先对照官方标准事件定义，避免“名字像就用”。',
      reviewStepId: 'toc-case',
    },
    {
      id: 'q05',
      type: 'single',
      dimension: '应用',
      prompt: '代理商提出：“Nova Pal 预购用 **Leads** 目标，转化事件选 **Purchase**，这样线索和购买都能兼顾。”你的判断是？',
      options: [
        { id: 'a', text: '可行，Leads 和 Sales 下的事件是通用的', feedback: '不通用。Leads 的网站事件列表中没有 Purchase [[L03-S02]]。' },
        { id: 'b', text: '不可行：网站场景下 Purchase 只在 Sales 目标中可选，应使用 Sales + Website + Purchase', correct: true, feedback: '正确 [[L03-S02]]。' },
        { id: 'c', text: '可行，但需要先连接 CRM', feedback: 'CRM 与此无关；Leads 下本来就选不到 Purchase。' },
        { id: 'd', text: '不可行，Purchase 只能在 App promotion 中优化', feedback: '网站 Purchase 在 Sales 下可选 [[L03-S02]]。' },
      ],
      explanation: '记住两条硬规则：**Purchase → Sales；Lead → Leads**（网站场景）。',
      reviewStepId: 'six-objectives',
    },
    {
      id: 'q06',
      type: 'single',
      dimension: '数据分析',
      prompt: 'Nova Arm 三个广告组同期各花费 $6,000（数字为示意）。按**业务价值**，哪个广告组表现最好？',
      context: `| 广告组 | 目标 / 性能目标 | 结果 | 单次结果成本 | MQL | SQL |
|---|---|---|---|---|---|
| A | Traffic / Link clicks | 15,000 次点击 | $0.40 | 9 | 1 |
| B | Leads / Instant forms，Maximize leads | 300 条线索 | $20 | 45 | 6 |
| C | Leads / Website Lead 事件 | 120 条线索 | $50 | 48 | 10 |`,
      options: [
        { id: 'a', text: 'A：单次结果成本最低', feedback: 'A 的“结果”是点击。每个 SQL 成本 = $6,000 ÷ 1 = $6,000，是三者中最差的。' },
        { id: 'b', text: 'B：线索数量最多', feedback: '每个 SQL 成本 = $6,000 ÷ 6 = $1,000。量多不等于价值高。' },
        { id: 'c', text: 'C：每个 SQL 成本最低（约 $600）', correct: true, feedback: '$6,000 ÷ 10 = $600。单次结果成本最高的 C，业务结果反而最好。' },
        { id: 'd', text: '无法比较，因为三者目标不同', feedback: '目标不同时，正好要用同一把“业务尺子”（如每个 SQL 成本）来比较。' },
      ],
      explanation: '“单次结果成本”的“结果”取决于优化事件 [[L03-S23]]。比较不同广告组时，翻译成同一个业务指标。也要注意：10 个 SQL 的样本很小，结论需要更长时间验证。',
      reviewStepId: 'lab',
    },
    {
      id: 'q07',
      type: 'single',
      dimension: '数据分析',
      prompt: 'Nova Pal 的一个 Sales + Purchase 广告组：日预算 $100，过去 3 周平均每单预购成本约 $80，Delivery 列显示 **Learning limited**。按毛利测算，业务可接受的每单成本上限是 $100。哪个结论最合理？',
      options: [
        { id: 'a', text: '素材质量差，应该立刻全部换掉', feedback: '没有证据指向素材；频繁替换素材还会重启学习期 [[L03-S15]]。' },
        { id: 'b', text: '每周约 9 单，低于退出学习期通常需要的约 50 个结果，所以显示 Learning limited；但 $80 在可接受范围内，可以继续优化 Purchase 并观察稳定性。若要改善，可考虑合并广告组，或在验证 InitiateCheckout 有量且能预测购买后新建对照', correct: true, feedback: '$700 ÷ $80 ≈ 9 单/周 [[L03-S14]]。Learning limited 表示“不够稳定”，不等于亏损；业务指标可接受时没有必要为“退出学习期”而牺牲事件深度。合并或验证后上移是可选的改进手段 [[L03-S13]]。' },
        { id: 'c', text: 'Learning limited 表示账户被 Meta 限制，应联系客服', feedback: '它是投放学习状态，不是账户限制 [[L03-S14]]。' },
        { id: 'd', text: '必须立刻改为 Traffic + Link clicks，先退出学习期再说', feedback: '点击多了可能退出学习期，但系统会改去找“爱点击的人” [[L03-S03]]；在 CPA 可接受时这样做是用业务结果换一个状态标签。' },
      ],
      explanation: '读到 Learning limited，先算“每周结果数”，再看**业务 CPA / ROAS 是否可接受**——前者解释稳定性，后者决定要不要改。',
      reviewStepId: 'signal',
    },
    {
      id: 'q08',
      type: 'single',
      dimension: '诊断',
      prompt: '某广告系列 CTR 很高、CPC 很低，但官网几乎没有表单提交。你已用测试提交确认表单和 Lead 事件工作正常。查看后发现它是用 Business Suite 的“Get more website visitors”推广创建的。你**首先**应该核查、并最可能解释这个现象的是？',
      options: [
        { id: 'a', text: '这个 ad goal 对应的性能目标：Link clicks（有 Pixel 时为 Landing page views）——系统在找会点击/浏览的人，而不是会留资的人', correct: true, feedback: '官方映射表正是如此 [[L03-S05]]。' },
        { id: 'b', text: 'Business Suite 创建的广告不会被 Meta 优化', feedback: '会优化——只是优化的是打包设置中的性能目标 [[L03-S05]]。' },
        { id: 'c', text: '官网表单坏了', feedback: '题干已说明测试提交和 Lead 事件都正常，这个可能已被排除。' },
        { id: 'd', text: 'CTR 高说明受众太宽', feedback: 'CTR 高恰恰说明系统找到了爱点击的人——这正是它被要求做的事。' },
      ],
      explanation: 'Boost/推广的 ad goal 是“打包设置”，甚至可能默认 Automatic [[L03-S05]]。要优化留资，用 Ads Manager 建 Leads 广告系列。',
      reviewStepId: 'six-objectives',
    },
    {
      id: 'q09',
      type: 'multiple',
      dimension: '诊断',
      prompt: 'Nova Arm 使用 Leads + Instant forms + Maximize number of leads，线索很多但大量无效（电话打不通、不记得填过）。以下哪些是**合理的改进方向**？（多选）',
      options: [
        { id: 'a', text: '改用 Higher intent 表单类型，并加 1–2 个筛选问题', correct: true, feedback: '提高表单门槛（行业转述，官方原文待核实）[[L03-S25]]。' },
        { id: 'b', text: '把 CRM 中的线索阶段通过 Conversions API 回传，线索量满足门槛后测试 qualified leads', correct: true, feedback: '让系统看到“哪些线索成了 SQL” [[L03-S08]] [[L03-S10]]。' },
        { id: 'c', text: '改回 Traffic + Link clicks，减少表单数量', feedback: '这会让系统去找爱点击的人，离线索质量更远 [[L03-S03]]。' },
        { id: 'd', text: '用“每个 SQL 成本”而不是 CPL 评估广告组', correct: true, feedback: '评估口径必须和业务目标一致，否则会继续奖励“便宜但无效”的线索。' },
      ],
      explanation: '质量问题的两个杠杆：**提高提交门槛**（表单设计）和**让系统看到后续结果**（CRM 回传）。再加上正确的评估口径。',
      reviewStepId: 'tob-case',
    },
    {
      id: 'q10',
      type: 'single',
      dimension: '策略',
      prompt: 'Nova Arm 使用 Instant forms，每月约 60 条线索，SQL 转化率约 13%，SQL 一般在 2–3 周内确认，CRM 保存了 Meta lead_id。关于 qualified leads（CRM 质量优化），最合理的策略是？',
      options: [
        { id: 'a', text: '立刻把所有广告组切到 qualified leads', feedback: '线索量远低于开发者文档对即时表单路径建议的约 200 条/月（帮助中心写 250）[[L03-S07]] [[L03-S10]]，信号不足。' },
        { id: 'b', text: '先用 Leads 优化线索并搭好 CRM 回传、积累阶段数据；线索量接近官方建议量级后，新建广告组测试 qualified leads', correct: true, feedback: '转化率和时间窗口都符合条件，卡住的是线索量 [[L03-S10]]。新建测试可避免重启在投广告组的学习期 [[L03-S15]]。' },
        { id: 'c', text: '放弃 CRM 回传，因为暂时用不上', feedback: '回传管道本身也是衡量线索质量的基础，越早搭越好。' },
        { id: 'd', text: '把 SQL 转化率提升到 50% 以上再考虑', feedback: '官方适配条件是 1%–40% [[L03-S10]]，13% 已在范围内。' },
      ],
      explanation: '“先 Leads、后 qualified leads”是基于官方门槛的**合理推断**，具体阈值以账户实测为准。',
      reviewStepId: 'tob-case',
    },
    {
      id: 'q11',
      type: 'single',
      dimension: '概念',
      prompt: '一个已发布、正在投放的 Traffic 广告系列，老板想改成 Leads 目标。正确的做法是？',
      options: [
        { id: 'a', text: '在广告系列设置中直接把目标改成 Leads', feedback: '官方明确：已发布广告系列的目标不能修改 [[L03-S16]]。' },
        { id: 'b', text: '新建一个 Leads 广告系列，并在广告组中选择合适的转化位置和事件', correct: true, feedback: '正确 [[L03-S16]]。另外，广告组发布后转化位置也不能修改。' },
        { id: 'c', text: '只把广告组性能目标改为 Lead 就等于改了目标', feedback: 'Traffic 目标下根本选不到 Lead 事件 [[L03-S02]] [[L03-S04]]。' },
        { id: 'd', text: '联系 Meta 客服帮忙修改', feedback: '这是产品规则，不是客服能改的。' },
      ],
      explanation: '目标与转化位置是“发布即锁定”的选择，所以创建前要想清楚。',
      reviewStepId: 'diagnose',
    },
    {
      id: 'q12',
      type: 'order',
      dimension: '应用',
      prompt: '把“为一个新业务选择优化事件”的思考步骤排序（从先到后）：',
      items: [
        { id: 's1', text: '明确业务目标（如 SQL、预购），以及它在哪里发生、能否被 Meta 看到' },
        { id: 's2', text: '列出通往业务目标的可衡量事件（点击 → 留资 → 合格线索 / 加购 → 购买）' },
        { id: 's3', text: '用预算和历史成本估算每个事件的每周信号量，选“足够频繁的最深事件”' },
        { id: 's4', text: '据此选择目标、转化位置与性能目标，并确认事件提前就绪' },
        { id: 's5', text: '上线后用业务结果成本（如每个 SQL 成本）评估，条件满足时再向更深事件迁移' },
      ],
      explanation: '从业务倒推，而不是从 Ads Manager 的第一个下拉框开始。',
      reviewStepId: 'signal',
    },
    {
      id: 'q13',
      type: 'single',
      dimension: '迁移',
      prompt: '**新情境**：一家 B2B SaaS 公司，年费约 $20,000。官网“预约 Demo”每月约 150 次，每月成交约 6 单（成交周期 2–3 个月）。最合理的主优化事件是？',
      options: [
        { id: 'a', text: 'Sales + Purchase（成交）', feedback: '每月 6 单、周期 2–3 个月，远低于每周约 50 次，而且成交并不发生在网站上 [[L03-S13]]。' },
        { id: 'b', text: 'Leads + Website + 预约 Demo（Lead 或 Schedule 事件），并在 CRM 中追踪后续成交', correct: true, feedback: '每月约 150 次（约 35 次/周），是当前最深、且信号相对最充足的事件 [[L03-S02]] [[L03-S11]] [[L03-S12]]。同时用 CRM 衡量成交。' },
        { id: 'c', text: 'Traffic + Link clicks，量最大', feedback: '离业务太远 [[L03-S03]]。' },
        { id: 'd', text: 'Awareness + Reach，B2B 需要品牌', feedback: '品牌可以并行做，但不能作为获客主力的优化事件 [[L03-S04]]。' },
      ],
      explanation: '换了公司，原则不变：**足够频繁的最深事件** + 用业务结果衡量。约 35 次/周低于“约 50 次”的建议，广告组可能显示 Learning limited——但 50 是约数而非开关，只要每个 Demo / 每单成交成本可接受就可以继续；需要更稳定时再考虑合并广告组。',
      reviewStepId: 'tob-case',
    },
    {
      id: 'q14',
      type: 'single',
      dimension: '迁移',
      prompt: '**新情境**：一家本地口腔诊所希望顾客**直接打电话预约**。代理商说“电话只有 Leads 目标能做”。根据官方的性能目标说明，正确的是？',
      options: [
        { id: 'a', text: '代理商说得对，Calls 只在 Leads 目标下', feedback: '官方列表中，Maximize number of calls 出现在 Traffic、Engagement、Leads、Sales 等多个目标下 [[L03-S03]] [[L03-S04]]。' },
        { id: 'b', text: 'Maximize number of calls 可在多个目标下选到；关键是选择 Calls 位置与“通话”性能目标，而不是纠结从哪个目标进入', correct: true, feedback: '正确 [[L03-S03]] [[L03-S04]]。同一性能目标在不同目标下的投放方式相同，是从业者的观察 [[L03-S21]]。' },
        { id: 'c', text: '打电话无法在 Meta 上优化', feedback: '可以，Calls 是官方转化位置之一 [[L03-S02]]。' },
        { id: 'd', text: '必须用 Awareness 目标', feedback: 'Awareness 没有 Calls 位置 [[L03-S02]]。' },
      ],
      explanation: '把“目标只是入口、性能目标决定系统找谁”迁移到新情境：先确定要优化的行动，再找能选到它的目标。',
      reviewStepId: 'layers',
    },
    {
      id: 'q15',
      type: 'open',
      dimension: '策略',
      prompt: `**综合方案题。** 为 **Nova Pal** 设计“发布前 30 天 → 发布周 → 发布后 30 天”的目标与优化事件方案。已知：月预算约 $4,000（发布周可临时提高到 $1,000/天），邮箱订阅约 $4/个，预购约 $80/单。

要求写清：每个阶段的目标 + 转化位置 + 事件、选择理由（含信号量估算）、评估指标、以及你会在什么条件下切换。`,
      rubric: [
        '预热期优化订阅类事件（CompleteRegistration），而不是点击；并指出 Subscribe 是付费订阅、不适用',
        '发布周使用 Sales + Website + Purchase，并用“约 50 次/周”或“日预算约 10×CPA”估算信号量（理解它们是约数而非开关）',
        '发布后预算回落时，先用业务 CPA / ROAS 判断是否需要调整：可接受就继续 Purchase；不可接受且确认信号不足时，再在验证事件有量、能预测购买后，合并广告组或上移到 InitiateCheckout/AddToCart',
        '提到事件需要提前就绪（最多 72 小时）和/或已发布目标不能修改、改事件会重启学习期',
        '每个阶段都有与业务一致的评估指标（如每个订阅成本、每单预购成本、订阅→预购转化率）',
        '区分了官方建议与自己的推断/假设',
      ],
      reference: `**参考思路**：

- **T-30 → T-1（预热）**：Leads + Website + CompleteRegistration。$4,000 ÷ $4 ≈ 1,000 个/月（约 230/周），信号充足 [[L03-S13]]。评估：每个订阅成本、订阅者在发布日的打开/预购率。可另设小预算 Awareness（Ad recall lift / ThruPlay）做发布视频，但不当作获客主力。
- **发布周**：Sales + Website + Purchase。$1,000/天 ÷ $80 ≈ 12 单/天（约 87/周），且日预算 ≥ 10×CPA（$800）[[L03-S03]] [[L03-S14]]。Purchase 事件至少提前 3 天就绪 [[L03-S12]]。评估：每单预购成本、ROAS。
- **发布后（预算回落到约 $130/天）**：每周约 11 单，多半显示 Learning limited。先看每单预购成本：在可接受范围内就继续 Purchase；明显超出、且确认是信号不足时，再考虑合并广告组，或在验证 InitiateCheckout 有量且能预测购买后，新建一个优化它的对照广告组 [[L03-S13]]；对订阅名单做再营销（Chapter 03）。
- **切换规则**：不在在投广告组上频繁改事件 [[L03-S15]]；目标变化一律新建广告系列 [[L03-S16]]。

取舍：如果发布周的实际 CPA 远高于 $80 且不可接受，可以把 InitiateCheckout 作为备选（先验证）。数字都是假设，真实决策以测试数据为准；方案中的新建、发布和预算调整都应由获授权负责人审批执行。`,
      explanation: '这道题没有自动评分。对照评估标准自评，未达成的项就是你要复习的地方。',
      reviewStepId: 'toc-case',
    },
  ],
  passScore: 80,

  summary: {
    mentalModel: '**你优化什么，系统就去找“会做这件事的人”。** 目标只是入口，优化事件才是指令；选“发生得足够频繁的最深事件”，并用业务结果来衡量。',
    keyPoints: [
      '四层结构：**业务目标**（CRM/财务）→ **广告目标**（广告系列）→ **转化位置**（广告组）→ **性能目标/优化事件**（广告组，系统在竞价中为之出价的结果）。',
      '六大目标：Awareness（被记住）、Traffic（去目的地）、Engagement（互动/消息）、Leads（线索）、App promotion（安装与 App 内行动）、Sales（购买及其他转化）。旧的 11 个目标已于 2024 年停用。',
      '性能目标可以与目标不同（Sales 目标也能优化 link clicks）；目标决定可选项，性能目标决定系统找谁。',
      '硬规则（网站场景）：**Purchase 只在 Sales 下，Lead 只在 Leads 下**；邮箱订阅用 CompleteRegistration，Subscribe 是付费订阅。',
      '深度 vs 信号量：官方既建议中深漏斗事件，也建议约 50 次/周、日预算约 10×CPA（都是约数）。Learning limited ≠ 不能盈利：业务 CPA 可接受就继续；不可接受且信号不足时，验证后再上移一层或合并广告组。',
      'ToB 线索质量：Maximize number of leads 找“会留资的人”；**qualified leads**（旧称 conversion leads）通过 CRM 回传找“会转化的人”。即时表单路径可回传 lead_id（无则发客户参数），开发者文档建议每月约 200 条（帮助中心写 250）；官网表单路径靠客户参数匹配，门槛未见明确数字。',
      '已发布广告系列的目标、已发布广告组的转化位置不能改；改优化事件会重启学习期——创建前想清楚，改动用新建对照。',
      '“结果”列的口径随优化事件变化；比较广告组时翻译成同一个业务指标（如每个 SQL 成本、每单预购成本）。',
    ],
  },

  readings: [
    { sourceId: 'L03-S01', title: 'How to choose an ad objective in Meta Ads Manager', url: 'https://www.facebook.com/business/help/1438417719786914', publisher: 'Meta Business Help Center', kind: '官方', why: '六大目标的官方定义与新旧目标对照表。', accessed: '2026-12-21' },
    { sourceId: 'L03-S04', title: 'Performance goals available by ad objective and conversion location', url: 'https://www.facebook.com/business/help/416997652473726', publisher: 'Meta Business Help Center', kind: '官方', why: '查“某个目标 + 位置下能选什么性能目标”的权威对照表。', accessed: '2026-12-21' },
    { sourceId: 'L03-S03', title: 'About performance goals', url: 'https://www.facebook.com/business/help/355670007911605', publisher: 'Meta Business Help Center', kind: '官方', why: '“性能目标是系统出价的结果”以及 10 倍预算规则的出处。', accessed: '2026-12-21' },
    { sourceId: 'L03-S08', title: 'About performance goals for lead ads', url: 'https://www.facebook.com/business/help/782657799338685', publisher: 'Meta Business Help Center', kind: '官方', why: '线索数量 vs 线索质量（qualified leads）的官方说明。', accessed: '2026-12-21' },
    { sourceId: 'L03-S10', title: 'Conversions API for CRM integration', url: 'https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration.md/', publisher: 'Meta for Developers', kind: '官方', why: 'CRM 质量优化的适配条件、角色分工与时间线，ToB 必读。', accessed: '2026-12-21' },
    { sourceId: 'L03-S21', title: '21 Performance Goals: The Focus of Meta Ads Optimization', url: 'https://www.jonloomer.com/performance-goals/', publisher: 'Jon Loomer Digital', kind: '行业经验', why: '从业者视角解释“性能目标比目标更重要”，并逐个说明使用场景（数据为 2024 年）。', accessed: '2026-12-21' },
  ],

  caveats: [
    'Meta 的目标、转化位置与性能目标列表会持续变化。本课以 2026-12-21 核实的帮助中心为准，具体可选项以你账户的 Ads Manager 为准。',
    'qualified leads 是否支持网站表单：帮助中心（S04、S08）与开发者文档（S10）说法不一致；即时表单路径的线索量建议有 200（S10）与 250（S07）两种说法，lead_id 也有“推荐”（S10）与“必需”（S07）两种说法；官网表单路径的匹配方式（客户参数）是合理推断，门槛未见官方数字。学员需在实操中亲自确认可选项。',
    '“约 50 次/周”“10×CPA”是官方约数与建议；本课把“业务 CPA 可接受时继续优化深事件”“上移前验证事件量与预测力”作为合理推断提出。',
    '官网“加入 Discord”按钮事件只能证明点击了邀请链接，不能证明实际加入；真实加入数需在 Discord 一侧统计。',
    '“优化事件 = 系统的考试答案”是帮助理解的**比喻（合理推断）**，Meta 未公开模型细节。',
    '“同一性能目标在不同目标下投放方式相同”来自从业者 Jon Loomer 的观察（行业经验），官方只说明性能目标是系统出价的对象且可与目标不同。',
    'Instant form 的 More volume / Higher intent 表单类型说明来自第三方对 Meta 文档的转述，官方原文未能定位（见来源目录 S25、S26）。“即时表单量大但质量参差”属于行业经验。',
    '“先 Leads、积累后再切 qualified leads”的路线是基于官方门槛的**合理推断**，不是 Meta 给出的固定流程。',
    '课程中的成本、转化率与 OptimizeSim 模拟器数字均为人为构造的示意，不代表真实行业基准；模拟器的 qualified leads 选项假设已有每月 200+ 条线索池，ToC 场景假设预购已开放。',
    'Advantage+ leads campaigns 等 2025 年变化只拿到媒体摘要（S24），本课仅作背景，相关机制在 Chapter 02/03 再核实。',
  ],
};

export default lesson;
