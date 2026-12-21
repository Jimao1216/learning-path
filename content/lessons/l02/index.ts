import type { Lesson } from '../../schema';

/**
 * Lesson 02 · Campaign / Ad Set / Ad 三级结构
 * Research log: resources/research/lesson-02-research.md · Sources: resources/sources/lesson-02-sources.md
 * Facts verified 2026-12-21. Citations use [[L02-Sxx]].
 */
const lesson: Lesson = {
  id: 'l02',
  version: 1,
  lastVerified: '2026-12-21',
  researchDoc: 'resources/research/lesson-02-research.md',
  objectives: [
    '说明 Campaign、Ad Set、Ad 三层各自控制哪些设置，并能把任意一个设置放到正确的层级（包括随预算方式“移动”的预算与出价策略）',
    '解释为什么结构决定了每个 ad set 能拿到多少优化信号，以及碎片化如何导致 Learning limited',
    '判断“拆 ad set / 加广告 / 复制重来”等常见做法是否合理，并给出更好的替代方案',
    '为 ToB 线索（Nova Arm）和 ToC 新品（Nova Pal）设计简洁的账户结构与命名规范',
    '诊断结构导致的常见问题：学习受限、预算分配“不均”、报表与 UTM 对不上',
  ],
  scenario: {
    title: 'Nova Pal 发布前的“结构评审会”',
    md: `上一课，你帮 **Nova Robotics** 把资产和权限理顺了：公司自己的 Business Portfolio、广告账户、dataset，代理商通过 Partner 获得刚好够用的权限。

现在是发布前两周。代理商发来了 **Nova Pal**（ToC 消费级桌面机器人）预购期的投放方案，同时也在准备 **Nova Arm**（ToB 协作机器人线索）的新一轮投放。

方案看起来非常“专业”：几十个 ad set、上百条广告、每个兴趣单独一组，“这样才能看清哪个人群最好”。老板很满意，问你：**“这个结构没问题吧？下周就按这个上。”**

这节课结束时，你要能回答：这个结构哪里有问题？更好的结构长什么样？为什么？`,
  },
  steps: [
    // ─────────────────────────────── 1
    {
      id: 'hook',
      title: '一份“很专业”的投放方案',
      kind: 'hook',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'agency', text: 'Nova Pal 预购期方案：1 个 Sales campaign，按 5 个兴趣（机器人、AI 硬件、智能家居、Kickstarter 玩家、科技 YouTuber 粉丝）× 2 个国家（美国、加拿大）× 2 组版位（Feed、Reels/Stories）拆成 **20 个 ad set**，每个 ad set 放 6 条广告，一共 **120 条广告**。' },
            { who: 'agency', text: '每周预算 3,500 美元，平均分给 20 个 ad set。这样每个组合的数据都清清楚楚。' },
            { who: 'boss', text: '看起来很细致啊，每个人群都照顾到了。预购定金我们估计每单获取成本 35 美元左右。下周能上吗？' },
            { who: 'you', text: '（细是真的细……但好像哪里不太对？）' },
          ],
        },
        {
          type: 'check',
          id: 'hook-predict',
          mode: 'predict',
          prompt: '先凭直觉判断：这个方案**最大**的问题是什么？',
          options: [
            { id: 'a', text: '兴趣选得不够多，应该再加几个人群', feedback: '加人群只会让问题更严重。这节课要讨论的不是“选哪些人”，而是“怎么组织”——同样的钱，拆得越碎，每一组能学到的东西就越少。' },
            { id: 'b', text: '预算被拆成 20 份：每个 ad set 每周只能拿到很少的预购转化，系统很难在每个 ad set 里学会“谁会下单”', correct: true, feedback: '你抓住了关键。粗算一下：3,500 ÷ 35 ≈ 100 个预购/周，分给 20 个 ad set，每个只有约 5 个。而 Meta 的学习期是**按 ad set** 算的，通常需要一周约 50 个结果才能稳定 [[L02-S24]]。后面你会用模拟器亲自验证。' },
            { id: 'c', text: '应该把 Feed 和 Reels 合在一起，其他都没问题', feedback: '版位确实不该单独拆（官方建议用 Advantage+ placements）[[L02-S28]]，但这只是问题之一。就算只拆兴趣 × 国家，也还有 10 个 ad set 在分 100 个转化。' },
            { id: 'd', text: '没什么问题，越细的结构越容易优化', feedback: '这是最常见的直觉，也是这节课要推翻的误区。Meta 官方的说法正好相反：ad set 太多时，每个获得的学习机会更少，花更多钱才能优化 [[L02-S27]]。' },
          ],
          explain: '这节课结束时，你要能给代理商一个有理有据的回复：**哪里拆错了、应该怎么合、合了之后怎么还能看清各人群的数据。**',
        },
        {
          type: 'md',
          md: `要回答这个问题，你需要三块拼图：

1. **层级**：Campaign、Ad Set、Ad 各自管什么？哪个设置放在哪一层？
2. **信号**：为什么“拆”会让系统学得更慢？Meta 官方对结构有什么建议？
3. **落地**：命名、追踪，以及 Nova Pal（ToC）和 Nova Arm（ToB）各自该怎么搭。

我们按这个顺序走。`,
        },
      ],
    },
    // ─────────────────────────────── 2
    {
      id: 'levels',
      title: '三层结构：每一层管什么',
      kind: 'learn',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'you', text: '我在 Ads Manager 里点了 Create，前后一共三页设置，看得眼花。为什么要分三层？' },
            { who: 'mentor', text: '我是 Maya。一个好记的比喻：**Campaign 定“为什么投”，Ad Set 定“优化什么、投给谁、投到哪、何时投”，Ad 定“让人看到什么”。** 每一层都在回答一个不同的问题。' },
            { who: 'mentor', text: '还有一个关键：一个 campaign 下可以有多个 ad set，一个 ad set 下可以有多个 ad。**同一个 ad set 里的广告共享同样的受众、版位、预算和排期** [[L02-S01]]。' },
          ],
        },
        {
          type: 'md',
          md: `### 三层各自控制什么（2026 年 12 月核实）

| 层级 | 回答的问题 | 主要设置 |
|---|---|---|
| **Campaign（广告系列）** | 为什么投？要什么结果？ | 购买类型（多数用 Auction）、**目标 objective**、名称、**预算方式**（Campaign budget 或 Ad set budget）、**A/B test** 开关、**Special Ad Category** [[L02-S01]] [[L02-S03]] |
| **Ad Set（广告组）** | 优化什么？投给谁？投在哪？何时投？ | **Conversion location**（转化位置）与转化事件、**Performance goal**（效果目标）、受众、版位、排期、出价（可选）；使用 ad set 预算时，预算也在这里 [[L02-S01]] [[L02-S02]] [[L02-S06]] [[L02-S08]] [[L02-S37]] |
| **Ad（广告）** | 让人看到什么？点了去哪？怎么追踪？ | **Identity**（Page 与 IG 账号）、格式（单图/视频、轮播、精品栏）、创意（主文案、标题、描述）、**CTA 按钮**、**目标网址**、**Tracking / URL 参数（UTM）** [[L02-S01]] [[L02-S02]] [[L02-S04]] [[L02-S35]] |

### 两个会“移动”的设置

- **预算**：选 **Advantage+ campaign budget**（界面中也叫 Campaign budget、Budget with Advantage+ on，旧称 CBO）时，预算在 **campaign 层**，系统实时把钱分给机会最好的 ad set；选 **ad set budget** 时，预算在每个 **ad set 层** [[L02-S09]] [[L02-S10]]。
- **出价策略**：随预算走。用 campaign 预算时，出价策略也在 campaign 层（改它可能让多个 ad set 重新学习）[[L02-S25]]；用 ad set 预算时，不同 ad set 可以用不同出价策略 [[L02-S12]]。

另外一个小细节：Identity（Page）属于 ad 层，但在某些情况下你会先在 ad set 层选 Page，ad 层会自动预选同一个 Page [[L02-S04]]。`,
        },
        {
          type: 'widget',
          id: 'level-drill',
          widget: 'ChoiceDrill',
          props: {
            kicker: '分类练习',
            title: '这个设置在哪一层？',
            sub: '把 Nova 的每个设置放到正确的层级。真实搭建时，“找不到某个设置”通常就是因为你在错误的层级里找。',
            layout: 'chips',
            items: [
              {
                id: 'lv-objective',
                prompt: 'Nova Pal 预购：选择 **Sales** 作为目标（而不是 Traffic）',
                options: [
                  { id: 'c', text: 'Campaign', correct: true, feedback: '目标是 campaign 层的第一个决定，决定了后面能选哪些优化选项 [[L02-S03]]。而且**发布后不能修改**，要改只能新建 campaign [[L02-S31]]。' },
                  { id: 's', text: 'Ad Set', feedback: 'Ad set 层选的是“具体优化什么”（转化位置、效果目标），但“整体想要什么结果”是 campaign 层的目标。' },
                  { id: 'a', text: 'Ad', feedback: 'Ad 层只管人们看到的内容。目标决定整个 campaign 的方向，在最上层。' },
                ],
              },
              {
                id: 'lv-location',
                prompt: '转化位置选 **Website**，转化事件选 **Purchase**（预购定金）',
                options: [
                  { id: 'c', text: 'Campaign', feedback: '常见误解。Campaign 层只选目标；转化位置和事件是在 **ad set 层**选的 [[L02-S06]]。' },
                  { id: 's', text: 'Ad Set', correct: true, feedback: '正确。先在 campaign 选目标，再到 ad set 选转化位置和事件 [[L02-S06]] [[L02-S07]]。注意：ad set 发布后**转化位置不能改** [[L02-S31]]。' },
                  { id: 'a', text: 'Ad', feedback: 'Ad 层设置的是落地页网址，但“系统为哪个事件优化”是 ad set 层的决定。' },
                ],
              },
              {
                id: 'lv-goal',
                prompt: '效果目标选 **Maximize number of conversions**',
                options: [
                  { id: 'c', text: 'Campaign', feedback: 'Performance goal 是 ad set 的设置 [[L02-S08]]。' },
                  { id: 's', text: 'Ad Set', correct: true, feedback: '正确。效果目标就是系统在竞价中替你争取的结果 [[L02-S08]]，所以“学习”也是按 ad set 发生的——这是后面讲信号量的关键。' },
                  { id: 'a', text: 'Ad', feedback: '广告不能各自选优化目标，它们共享所在 ad set 的设置 [[L02-S01]]。' },
                ],
              },
              {
                id: 'lv-audience',
                prompt: '受众：美国 + 加拿大，开启 Advantage+ audience',
                options: [
                  { id: 'c', text: 'Campaign', feedback: '受众在 ad set 层。所以“按人群拆”就意味着“拆 ad set”。' },
                  { id: 's', text: 'Ad Set', correct: true, feedback: '正确 [[L02-S01]]。这也解释了代理商方案：按兴趣 × 国家拆人群，就只能拆出一堆 ad set。' },
                  { id: 'a', text: 'Ad', feedback: '同一 ad set 内所有广告共享同一受众 [[L02-S01]]。' },
                ],
              },
              {
                id: 'lv-placement',
                prompt: '版位：使用 **Advantage+ placements**（不单独拆 Feed 和 Reels）',
                options: [
                  { id: 'c', text: 'Campaign', feedback: '版位在 ad set 层。不过要注意：任何一个 ad set 排除版位，campaign 的 Placements 都会显示 Advantage+ off [[L02-S14]]。' },
                  { id: 's', text: 'Ad Set', correct: true, feedback: '正确 [[L02-S01]]。官方明确建议不要为不同版位建不同 ad set，而是用 Advantage+ placements + 素材定制 [[L02-S28]]。' },
                  { id: 'a', text: 'Ad', feedback: 'Ad 层可以为不同版位**定制素材**（比如竖版视频给 Reels），但“投到哪些版位”是 ad set 的设置。' },
                ],
              },
              {
                id: 'lv-schedule',
                prompt: '排期：预购开启日 0 点开始投放',
                options: [
                  { id: 'c', text: 'Campaign', feedback: '排期在 ad set 创建时设置 [[L02-S37]]。' },
                  { id: 's', text: 'Ad Set', correct: true, feedback: '正确 [[L02-S37]]。另外记住：广告要先通过审核（通常 24 小时内）才会开始投放，发布日的广告要提前提交。' },
                  { id: 'a', text: 'Ad', feedback: '广告本身没有单独的排期，跟随所在 ad set。' },
                ],
              },
              {
                id: 'lv-cbo',
                prompt: '使用 **Advantage+ campaign budget**，每天 500 美元',
                options: [
                  { id: 'c', text: 'Campaign', correct: true, feedback: '正确。选择 campaign 预算时，预算在 campaign 层，由系统分配给各 ad set [[L02-S09]] [[L02-S10]]。' },
                  { id: 's', text: 'Ad Set', feedback: '如果选的是 ad set budget，预算才在 ad set 层。这里明确是 campaign 预算。' },
                  { id: 'a', text: 'Ad', feedback: '广告层没有预算。' },
                ],
              },
              {
                id: 'lv-identity',
                prompt: '广告以 **Nova Robotics** 的 Facebook Page 和 Instagram 账号身份出现',
                options: [
                  { id: 'c', text: 'Campaign', feedback: '身份不在 campaign 层。' },
                  { id: 's', text: 'Ad Set', feedback: '某些情况下会先在 ad set 层选 Page 并预选到 ad [[L02-S04]]，但 Identity 正式属于 ad 层的设置 [[L02-S01]]。' },
                  { id: 'a', text: 'Ad', correct: true, feedback: '正确 [[L02-S01]] [[L02-S04]]。上一课给代理商的 Page Ads 任务权限，就是为了这里能选到 Page。' },
                ],
              },
              {
                id: 'lv-cta',
                prompt: 'CTA 按钮用 **Pre-order**，落地页是 novapal.com/preorder',
                options: [
                  { id: 'c', text: 'Campaign', feedback: 'CTA 和网址是人们“看到和点击”的内容，在 ad 层。' },
                  { id: 's', text: 'Ad Set', feedback: 'Ad set 决定“为哪个事件优化”；“点了去哪个网址”是 ad 的创意内容。' },
                  { id: 'a', text: 'Ad', correct: true, feedback: '正确 [[L02-S02]] [[L02-S04]]。' },
                ],
              },
              {
                id: 'lv-utm',
                prompt: '添加 UTM：`utm_campaign={{campaign.name}}&utm_content={{ad.name}}`',
                options: [
                  { id: 'c', text: 'Campaign', feedback: 'URL 参数是每条广告各自的追踪设置。' },
                  { id: 's', text: 'Ad Set', feedback: '不对。URL 参数在 ad 层的 Tracking 区块中添加 [[L02-S35]]。' },
                  { id: 'a', text: 'Ad', correct: true, feedback: '正确 [[L02-S35]]。第 6 步会讲为什么命名必须在发布前定好。' },
                ],
              },
              {
                id: 'lv-sac',
                prompt: '另一个 campaign：Nova Arm 在美国招聘现场工程师，声明 **Special Ad Category: Employment**',
                options: [
                  { id: 'c', text: 'Campaign', correct: true, feedback: '正确。创建 campaign 时必须声明是否属于特殊广告类别；选择后会限制受众选项（年龄、性别、邮编、相似受众等）[[L02-S20]]。' },
                  { id: 's', text: 'Ad Set', feedback: '特殊类别会**影响** ad set 层的受众选项，但声明本身在 campaign 层 [[L02-S03]]。' },
                  { id: 'a', text: 'Ad', feedback: '特殊类别是对整个 campaign 的声明，不是单条广告的属性。' },
                ],
              },
            ],
          },
        },
        {
          type: 'callout',
          tone: 'warn',
          title: '旧教程正在误导你：新旧名称对照',
          md: `| 你在旧教程里看到的 | 现在官方叫法 |
|---|---|
| CBO（Campaign Budget Optimization） | **Advantage+ campaign budget**（界面中也叫 Campaign budget / Budget with Advantage+ on）[[L02-S09]] |
| （没有对应） | **Ad set budget sharing**：不用 campaign 预算时，最多把 20% 日预算与其他 ad set 共享 [[L02-S09]] |
| Advantage+ shopping campaign（ASC，单独结构、只能一个 ad set） | **Advantage+ sales campaign**：普通 Sales campaign 同时打开 Advantage+ budget / audience / placements 即是，**可以有多个 ad set** [[L02-S18]] [[L02-S19]] |
| Conversions 目标 | 按转化位置拆入 Engagement / Leads / Sales [[L02-S05]] |

搜索教程时，看到 “CBO” “ASC 只能一个 ad set” 这类说法，就要意识到它可能是 2024 年以前的内容。`,
        },
      ],
    },
    // ─────────────────────────────── 3
    {
      id: 'locked',
      title: '三个“先想清楚”的决定',
      kind: 'learn',
      blocks: [
        {
          type: 'md',
          md: `在 Ads Manager 里，“想要什么结果”被拆成了三个设置，分别在两层 [[L02-S05]] [[L02-S06]]：

| 设置 | 层级 | 回答的问题 | Nova Pal 预购期 | Nova Arm 线索 |
|---|---|---|---|---|
| **Objective** 目标 | Campaign | 整体想要什么结果？ | Sales | Leads |
| **Conversion location** 转化位置 | Ad Set | 人们在哪里行动？ | Website（事件：Purchase）| Website（事件：Lead）或 Instant forms |
| **Performance goal** 效果目标 | Ad Set | 系统具体为哪个结果去竞价？ | Maximize number of conversions | Maximize number of conversions / leads；或 **Maximize number of qualified leads** |

几个要记住的规则：

- **Performance goal 可以和目标不同**（例如 Sales 目标下优化链接点击）[[L02-S08]]——能这样做，不代表应该这样做。系统会尽力帮你拿到你“告诉它”的结果，而不是你“心里想”的结果。
- **发布后，campaign 目标不能改；ad set 的转化位置也不能改**。要改只能新建 [[L02-S31]]。新建意味着新的 ad set 要重新学习 [[L02-S24]]。
- 选择 Sales、App promotion、Leads 目标时，默认进入 **Advantage+** 设置；如果你把预算、受众、版位收得太窄，对应区块会显示 Advantage+ off [[L02-S15]] [[L02-S14]]。

目标与优化事件怎么选，是 Lesson 03 的主题。这一课只需要记住：**这三个决定放在哪一层、哪些发布后就锁定。**`,
        },
        {
          type: 'check',
          id: 'locked-check',
          mode: 'check',
          prompt: 'Nova Arm 的 ad set 已经上线一周，转化位置是 **Instant forms**。销售反馈表单线索质量差，团队想改成 **Website**（官网“预约演示”表单）。正确的做法是？',
          options: [
            { id: 'a', text: '直接在原 ad set 里把转化位置改成 Website', feedback: '做不到。ad set 发布后转化位置不能修改 [[L02-S31]]。' },
            { id: 'b', text: '新建一个 ad set（或新 campaign），转化位置选 Website，并接受它要重新经历学习期', correct: true, feedback: '正确。转化位置发布后锁定 [[L02-S31]]；新 ad set 从学习期开始 [[L02-S24]]。这也是为什么搭建前要先把“在哪里转化”想清楚。（是否真的该换，要先看 CRM 里两种线索的成交率——Chapter 04 会讲。）' },
            { id: 'c', text: '把 campaign 目标从 Leads 改成 Sales，这样就能选 Website 了', feedback: '两个问题：campaign 目标发布后也不能改 [[L02-S31]]；而且 Leads 目标本来就支持 Website 转化位置 [[L02-S07]]。' },
            { id: 'd', text: '在 ad 层把 CTA 的链接改成官网', feedback: '改链接只改变“点了去哪”，不改变“系统为哪个结果优化”。表单广告的线索仍然会在 Instant form 里产生。' },
          ],
          explain: '记住结构里的“锁定项”：**campaign 的目标、ad set 的转化位置**。其他大多数设置可以改，但很多修改会让 ad set 重新进入学习期——下一步就讲这个“学习”到底是什么。',
        },
      ],
    },
    // ─────────────────────────────── 4
    {
      id: 'signal',
      title: '信号量：为什么“拆”会让系统学得更慢',
      kind: 'explore',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'you', text: '代理商说拆得细是为了“看清楚”。可是数据多看几眼，难道还会变差？' },
            { who: 'mentor', text: '问题不在“看”，在“学”。系统是**按 ad set 学习**的：每个 ad set 都要靠自己的转化结果，去学“什么样的人会下单”。你把 100 个转化分给 20 个 ad set，就等于让 20 个学生各自只做 5 道题。' },
          ],
        },
        {
          type: 'md',
          md: `### 官方机制：学习期按 ad set 计算

- 新建 ad / ad set，或做了**重大修改**后，ad set 进入**学习期（Learning）**：系统还在探索怎么投放最好，表现不稳定、成本通常更高 [[L02-S24]]。
- ad set 通常在**最后一次重大修改后的一周内拿到约 50 个结果**后退出学习期 [[L02-S24]]。
- 如果一周内**不太可能**拿到约 50 个优化事件，状态会显示 **Learning limited**。官方的意思是：这不是惩罚，而是“在当前设置下，你的预算没有被有效地花掉” [[L02-S26]]。
- Learning limited 的常见原因包括：受众小、预算低、出价/成本控制低、**拍卖重叠**、优化事件太少见、**同时跑太多广告** [[L02-S26]]。

注意“约 50”是官方给的**约数**，不是精确的开关。从业者也观察到实际表现并不总是严格按这条线变化 [[L02-S41]]。把它当作**判断信号量够不够的标尺**，而不是魔法数字。

下面用模拟器亲手推演：同样的预算和成本，ad set 数量怎样改变每个 ad set 的信号量。目标不是“必须够 50”，而是**找出在当前预算下现实可行的杠杆**：减少 ad set、提高预算、还是换更常发生的事件？`,
        },
        {
          type: 'check',
          id: 'signal-predict',
          mode: 'predict',
          prompt: '先预测：Nova Pal 每周预算 3,500 美元、每个预购约 35 美元。**假设**预算在 ad set 之间平均分配、每个 ad set 的 CPA 相同且不随结构变化。把 20 个 ad set **合并成 2 个**，每个 ad set 一周大约能拿到多少个预购？',
          options: [
            { id: 'a', text: '约 5 个', feedback: '这是 20 个 ad set 时每个的数量（100 ÷ 20）。合并后每份会大得多。' },
            { id: 'b', text: '约 50 个', correct: true, feedback: '对。3,500 ÷ 35 = 100 个/周，分给 2 个 ad set，每个约 50 个——刚好到官方“约 50 个/周”的量级 [[L02-S24]]。在模拟器里验证一下，然后试试改成 1 个。（前提假设：合并后 CPA 不变、预算平均分配，这是简化。）' },
            { id: 'c', text: '约 100 个', feedback: '100 是整个 campaign 一周的总量。分到 2 个 ad set，每个约 50。' },
            { id: 'd', text: '取决于兴趣选得好不好，没法估算', feedback: '兴趣会影响 CPA，但给定预算和 CPA，信号量就是一道除法。这正是结构决策可以提前估算的地方。' },
          ],
          explain: '核心公式（简化）：**每个 ad set 每周优化事件 ≈ 每周预算 ÷ CPA ÷ ad set 数量**。预算和 CPA 你短期内很难改，但 **ad set 数量完全由你决定**。',
        },
        {
          type: 'widget',
          id: 'signal-sim',
          widget: 'SignalSim',
          props: { mode: 'structure', threshold: 50, windowDays: 7, defaultBudget: 3500, defaultCpa: 35, defaultAdSets: 20 },
        },
        {
          type: 'reveal',
          id: 'signal-arm',
          prompt: '在模拟器里换成 **Nova Arm** 的数字：每周预算 1,400 美元，每个“预约演示”线索约 120 美元。即使只用 **1 个 ad set**，结果如何？这对 ToB 结构意味着什么？先写下你的判断。',
          placeholder: '例如：1,400 ÷ 120 ≈ …… 个/周，所以……',
          answerMd: `1,400 ÷ 120 ≈ **12 个线索/周**——**就算只有 1 个 ad set，也远低于约 50 个**。

这说明三件事：

1. **对高客单价 ToB，通常应优先集中**。拆成 3 个国家，每个就只剩约 4 个/周。但如果有独立的业务要求（例如某市场必须单独核算预算），可能仍然必须拆——那就接受更慢、更不稳定的学习。这是用官方的约数标尺 [[L02-S24]] 加我们的假设 CPA 做的**合理推断**，“约 50”是诊断标尺，不是开关。
2. **光靠合并还不够**。官方给出的其他办法：提高预算、扩大受众，或者**换一个更常发生的优化事件** [[L02-S26]]。在 Leads 目标下，还可以考虑 **Maximize number of qualified leads**，让系统优化“更可能转化”的线索 [[L02-S08]]。具体怎么选是 Lesson 03 和 Chapter 04 的内容。
3. **判断要用更长的时间窗口，并以业务结果为准**：每周 12 个线索时，周与周之间的波动会很大。不要因为一周的数据或 “Learning limited” 标签就推翻结构；最终看 CRM 里的**有效线索、商机和成交**。`,
        },
      ],
    },
    // ─────────────────────────────── 5
    {
      id: 'consolidate',
      title: '官方怎么说：合并，而不是碎片化',
      kind: 'learn',
      blocks: [
        {
          type: 'md',
          md: `Meta 帮助中心有一篇专门的文章，标题就是**“合并 ad set 和 campaign，减少受众碎片化”**。官方用的例子和代理商方案几乎一样 [[L02-S27]]：

> 同样的目标、同样的创意，3 个 ad set 分别定向“对狗感兴趣”“对狗玩具感兴趣”“对狗项圈感兴趣”。这样拆会把总受众分散到多个 ad set，**可能降低效果**；把它们合并成一个更宽的 ad set，可以改善表现。（意译）

### 官方给出的结构原则

| 做法 | 官方建议 | 来源 |
|---|---|---|
| 按兴趣拆多个相似 ad set | 合并成一个更宽的 ad set | [[L02-S27]] |
| 为了“看各人群的数据”而拆 | 用报表 **Breakdowns**（年龄、性别、国家、地区等）看细分，不要为报表拆 ad set | [[L02-S27]] [[L02-S28]] |
| 按版位拆 ad set | 合并，用 **Advantage+ placements** + 素材定制 | [[L02-S28]] |
| 按语言拆 ad set | 合并，在一个 ad set 里设置多种语言 | [[L02-S28]] |
| 按很小的地理区域拆 | 合并成更大的地理范围，汇总转化与学习 | [[L02-S28]] |
| 每个 ad set 放很多条广告 | **少放几条，但保持素材多样**：一条广告最多可包含 10 个创意素材；用 multiple text optimization 或 dynamic creative 在一条广告里测试变体 | [[L02-S28]] |
| 用手动开关 ad set 来“测试” | 用正式的 **A/B test**（保证两组人不重叠）| [[L02-S21]] |

### 为什么广告太多也不好？

和 ad set 一样的逻辑，只是发生在 ad set 内部：广告每展示一次，系统就多学一点；**同时跑太多广告，每条广告投放得更少，退出学习期的更少，效果可能更差** [[L02-S28]]。此外还有硬上限：**每个 ad set 最多 50 条广告** [[L02-S30]]；每个 Page 同时投放/审核中的广告也有上限（最低档 250 条）[[L02-S29]]。

注意：50 是**系统上限**，不是推荐数量。官方没有给出“每个 ad set 放几条最好”的固定数字；网上常见的“最多 6 条”在我们核实的官方页面里没有找到。`,
        },
        {
          type: 'callout',
          tone: 'myth',
          title: '误区：“复制一个新的 ad set，就能重置学习”',
          md: `学习期卡住时，很多人会复制 ad set 重新上线，或者复制一份加大预算“扩量”。

- **官方机制**：复制会创建新的 campaign / ad set / ad，并重新审核 [[L02-S32]]；新 ad set 本来就从学习期开始 [[L02-S24]]。
- **行业经验**：定向和优化都相同的复制品会和原 ad set 在拍卖中重叠竞争 [[L02-S40]]，而拍卖重叠本身就是 Learning limited 的原因之一 [[L02-S26]]。Jon Loomer 认为这可能是过时做法 [[L02-S40]]。
- **合理推断**：如果原 ad set 学习受限的原因是“信号量不够”，复制只是又多了一个信号不够的 ad set。先找原因，再对症处理。`,
        },
        {
          type: 'check',
          id: 'consolidate-check',
          mode: 'check',
          multiple: true,
          prompt: '代理商坚持说：“不拆开，我们就不知道哪个国家、哪个年龄段的人效果好。”以下哪些回应是**有依据**的？（多选）',
          options: [
            { id: 'a', text: '合并成一个 ad set 后，可以在报表中用 Breakdowns 按国家、年龄等查看细分数据', correct: true, feedback: '这正是官方给出的替代方案 [[L02-S27]]。合并不等于“看不见”。' },
            { id: 'b', text: '拆成多个 ad set 后，每组数据量更小，各组之间的 CPA 差异很可能只是随机波动', correct: true, feedback: '每组只有几个转化时，差异很难说明问题。这是统计常识；Jon Loomer 也指出按兴趣拆出的 ad set 之间的差异多半来自随机分布（行业经验）[[L02-S38]]。' },
            { id: 'c', text: '如果真要比较两种人群策略，应该用 A/B test，而不是靠多个 ad set 自然跑出来的数据', correct: true, feedback: '官方不推荐非正式测试，因为受众可能重叠、结果不可靠 [[L02-S21]]。' },
            { id: 'd', text: '拆开的 ad set 越多，Meta 会给越多的免费曝光', feedback: '没有这种机制。ad set 多只会让每个 ad set 的学习机会变少 [[L02-S27]]。' },
          ],
          explain: '一句话记忆：**结构为“学习”服务，报表为“看清楚”服务。** 不要用结构去完成报表的工作。',
        },
        {
          type: 'callout',
          tone: 'info',
          title: '什么时候“拆”是合理的？',
          md: `合并是默认，但不是教条。官方和从业者认可的拆分理由包括：

- **确实需要不同预算或出价策略**：ad set 价值差异很大、受众规模差异很大、混用不同优化目标/出价策略时，适合用 ad set 预算 [[L02-S09]]。
- **业务上必须分开控制花费**：例如“现有客户”和“新客户”。Meta 自己就建议用两个 ad set（一个只投现有客户、一个排除现有客户）+ 花费限制，来替代已取消的 Existing customer budget cap [[L02-S16]] [[L02-S19]]。
- **不同目标/不同转化事件**：例如“邮箱订阅”和“预购”是两件事，应该是两个 campaign 或两个阶段（**合理推断**）。
- **按地区、产品线有独立的业务 KPI**，并且预算足以让每个 ad set 都拿到足够信号（行业经验）[[L02-S38]] [[L02-S39]]。

判断标准：**拆分要有明确的业务理由，并且拆完后每个 ad set 仍然有足够的信号。**`,
        },
      ],
    },
    // ─────────────────────────────── 6
    {
      id: 'naming',
      title: '命名与追踪：结构的“说明书”',
      kind: 'learn',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'sales', text: 'CRM 里显示这个线索来自 “New Leads Campaign 2 – Copy”，广告名叫 “Ad 3”。这到底是哪条广告？' },
            { who: 'mentor', text: '这就是没有命名规范的代价。名字不是给自己看的，是给**报表、GA4、CRM 和下一个接手的人**看的。' },
          ],
        },
        {
          type: 'md',
          md: `### 命名：一层只放这一层的信息

官方示例本身就体现了这个思路：campaign 名 “Summer Sale - Website Traffic - June 2026”，ad 名 “Summer Sale - Blue Hero Image - Shop Now CTA” [[L02-S03]] [[L02-S04]]。下面是一个可以直接用的规范（**行业经验，不是官方要求**）：

| 层级 | 放什么 | Nova 示例 |
|---|---|---|
| Campaign | 产品线 · 目标 · 阶段/市场 · 启动月份 | \`PAL_Sales_Preorder_NA_2027-01\` |
| Ad Set | 受众策略 · 地区 · 转化事件 | \`Broad-AdvAud_US-CA_Purchase\` |
| Ad | 创意概念 · 格式 · 钩子 · 版本 | \`DeskDemo_Video15s_HookPetLike_v1\` |

原则：**固定字段顺序、固定分隔符、只用英文和数字、不要空格**（空格在 URL 里会变成 %20 [[L02-S36]]）。

### 用官方工具把规范固化：Name templates

Ads Manager 提供**名称模板**：每个广告账户每一层（campaign / ad set / ad）可以有**一个**模板，由三类字段组成——**Campaign fields**（如目标、格式，随设置自动填充）、**Open text**（手填）、**Custom field**（自建下拉菜单）[[L02-S33]]。新建时打开 Template 开关就会自动生成名称 [[L02-S34]]。修改模板只影响之后新建的对象 [[L02-S33]]。和代理商合作时，这比一份“命名规范文档”可靠得多。

### 追踪：UTM 在 ad 层，名字要在发布前定好

- URL 参数在 **ad 层的 Tracking** 中添加；Ads Manager 中设置的参数会覆盖同名参数 [[L02-S35]]。
- 可以用**动态参数**自动填充：\`{{campaign.name}}\`、\`{{adset.name}}\`、\`{{ad.name}}\`、\`{{placement}}\` 等 [[L02-S36]]。
- 关键细节：**基于名称的动态参数取的是首次发布时的名字**。之后改名，URL 里还是旧名字 [[L02-S36]]。而发布后修改 URL 参数**可能让 ad set 重新进入学习期** [[L02-S36]]。

所以，命名规范不是“整理癖”，而是**数据能不能对上的前提**——尤其是 Nova Arm 这种要把线索一路追到 CRM 成交的业务（Lesson 20 会讲完整的归因与对账）。`,
        },
        {
          type: 'check',
          id: 'naming-check',
          mode: 'check',
          prompt: '这些广告的 URL parameters 使用的是 `utm_content={{ad.name}}`。代理商上线后才发现 ad 名起得很乱，于是把所有 ad 重命名成规范格式。一周后，GA4 里 `utm_content` 仍然显示旧名字。最可能的原因是？',
          options: [
            { id: 'a', text: 'GA4 有缓存，过几天就会更新', feedback: '不是缓存问题。原因在 Meta 一侧的参数规则。' },
            { id: 'b', text: '`{{ad.name}}` 取的是广告**首次发布时**的名字，改名不会更新 URL 参数', correct: true, feedback: '正确：改名不会刷新 {{ad.name}} 这个动态值 [[L02-S36]]。（如果当初写的是静态 UTM，比如 utm_content=ad3，改名同样不会改变它。）结论是：名字要在发布前定好；已上线的广告不必为了改 UTM 去动它。' },
            { id: 'c', text: '重命名触发了学习期，学习期内 UTM 不生效', feedback: '学习期和 UTM 是否生效无关。而且官方的重大修改清单里没有“改名” [[L02-S25]]。' },
            { id: 'd', text: 'Meta 不支持在 URL 参数里使用广告名', feedback: 'Meta 支持 `{{ad.name}}` 动态参数，官方示例就是 utm_content={{ad.name}} [[L02-S36]]。' },
          ],
          explain: '实践建议：**先建名称模板和 UTM 模板，再搭第一个 campaign。** 已上线的广告，与其改名，不如在下一批新广告上统一规范。',
        },
        {
          type: 'reveal',
          id: 'naming-own',
          prompt: '为 **Nova Arm** 写一套命名规范（campaign / ad set / ad 各一行，给出字段和一个示例）。想一想：销售在 CRM 里看到这个名字时，需要读出什么信息？',
          placeholder: 'Campaign：……  例：……\nAd Set：……  例：……\nAd：……  例：……',
          answerMd: `参考写法（不是唯一答案）：

- **Campaign**：产品线_目标_市场_启动月份 → \`ARM_Leads_US-EU_2027-01\`
- **Ad Set**：受众策略_转化位置_效果目标 → \`Broad-AdvAud_Website_QualifiedLead\`
- **Ad**：内容主题_格式_角度_版本 → \`CaseStudy-AutoParts_Video30s_ROI_v2\`

检查要点：

1. 销售/CRM 能读出**来自哪条产品线、哪个市场、哪个内容主题**（便于跟进话术）。
2. 每一层只放这一层的信息（受众信息不要写进 ad 名）。
3. 固定顺序、固定分隔符、没有空格，用名称模板固化 [[L02-S33]]。
4. UTM 用 \`utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}\`，并在发布前定名 [[L02-S36]]。`,
        },
      ],
    },
    // ─────────────────────────────── 7
    {
      id: 'cases',
      title: '案例：Nova Pal 与 Nova Arm 怎么搭',
      kind: 'case',
      blocks: [
        {
          type: 'md',
          md: `把前面的规则组合起来。下面的结构是**起点**，不是唯一答案；数字（CPA、预算）是本课的教学假设。

### Nova Pal（ToC · 预购期）

\`\`\`
Campaign  PAL_Sales_Preorder_NA_2027-01
│  目标 Sales · Advantage+ campaign budget $500/天（≈ $3,500/周）
│  （Advantage+ budget + audience + placements 全开 = Advantage+ sales campaign）
├─ Ad Set  Broad-AdvAud_US-CA_Purchase
│     转化位置 Website · 事件 Purchase（预购定金）· Advantage+ audience · Advantage+ placements
│     ├─ Ad  DeskDemo_Video15s_v1        （一条广告内放多个素材/文案变体）
│     ├─ Ad  UnboxingCreator_Video30s_v1
│     ├─ Ad  FeatureCarousel_Carousel_v1
│     └─ Ad  EarlyBirdPrice_Image_v1
└─ （可选）Ad Set  Subscribers_US-CA_Purchase
      受众严格限定为“订阅者/高意向网站访客”自定义受众（不作为 suggestion）· 主力 ad set 排除这批人
\`\`\`

为什么这样搭：

- 一个主力 ad set 集中约 100 个预购/周的信号（**按假设 CPA $35 估算**），远高于约 50 的标尺 [[L02-S24]]。
- 不拆兴趣、版位、国家：用 Advantage+ audience / placements，用 Breakdowns 看细分 [[L02-S27]] [[L02-S28]]。
- Advantage+ sales campaign 现在允许多个 ad set [[L02-S19]]。“订阅者”这个可选 ad set 有明确的业务理由：预热期积累的高意向人群需要单独控制花费，做法参考 Meta 对 Existing customer budget cap 的替代建议 [[L02-S16]] [[L02-S19]]。但要注意，官方建议花费限制**尽量少用** [[L02-S13]]。
- 怎样才算“只投订阅者”：在 Advantage+ audience 下，你加入的自定义受众默认可能只是**建议（suggestion）**，系统仍可触达之外的人；要严格限定，需要在受众控制中取消 “Use as a suggestion”，这会让该区块显示 Advantage+ off [[L02-S14]]。同时在主力 ad set 中**排除**这批自定义受众——排除自定义受众不会关闭 Advantage+ [[L02-S14]]。Meta 开发者文档对“现有客户 / 新客户”两个 ad set 的做法也是这样：一组把自定义受众设为不放宽（严格包含），另一组排除 [[L02-S19]]。
- 预热期的“邮箱订阅”应当是**另一个 campaign 或另一个阶段**，因为优化的事件不同（**合理推断**）。
- 用 campaign 预算后，不要因为某个 ad set 花得少就暂停它；在 campaign 层看结果 [[L02-S10]] [[L02-S11]]。

### Nova Arm（ToB · 线索）

\`\`\`
Campaign  ARM_Leads_US-EU_2027-01
│  目标 Leads ·（如账户已开放）Advantage+ leads campaign
├─ Ad Set  Broad-AdvAud_Website_QualifiedLead
│     转化位置 Website（预约演示表单）· 效果目标见 Lesson 03 · 目标国家合并在一个 ad set
│     ├─ Ad  CaseStudy-AutoParts_Video30s_v1
│     ├─ Ad  ROI-Calculator_Image_v1
│     └─ Ad  Demo-Cobot-Welding_Video15s_v1
\`\`\`

为什么这样搭：

- 每周约 12 个线索（**按假设 CPA $120、每周 $1,400 估算**），**一个 ad set 都不够 50**——所以通常应优先集中；只有独立业务要求（如某市场必须单独核算）时才拆，并接受更慢的学习（**合理推断**，基于 [[L02-S24]] [[L02-S26]]；“约 50”是诊断标尺，不是开关）。评估时以 CRM 中的有效线索、商机为准，而不是只看平台的线索数和学习状态。
- 官方的 Advantage+ leads campaign 默认 campaign 预算 + Advantage+ audience + placements；Meta 自报早期测试中单线索成本平均低 14%、单合格线索成本平均低 10%（Meta 自报数据；该功能可能尚未对所有账户开放）[[L02-S17]]。
- 代理商常提议“按行业 × 职位 × 国家拆”。对 ToB 来说，这是最容易把信号拆没的结构。
- 测试周期要更长：B2B 决策周期长，A/B 测试应超过 7 天 [[L02-S23]]。`,
        },
        {
          type: 'check',
          id: 'cases-check',
          mode: 'check',
          prompt: 'Nova Pal 预购上线后，团队想在日本市场同步开卖：日文素材、日元定价、老板希望给日本**单独配置**约 800 美元/周的预算，并单独看日本的结果。哪种结构最合理？（注意：任何设置都只能“配置”或“争取”花费，不能保证实际花满——实际消耗还取决于投放机会。）',
          options: [
            { id: 'a', text: '把日本直接加进现有 ad set 的国家列表', feedback: '如果没有独立的预算要求，合并是默认选项。但这里老板要求给日本单独配置预算，而且语言和定价都不同；合并后日本能分到多少钱完全由系统决定，你无法为它单独配置预算。' },
            { id: 'b', text: '为日本单独建一个 ad set 或 campaign，用 ad set 预算（或独立 campaign）为它单独配置预算，并估算它的信号量是否够', correct: true, feedback: '这是“有业务理由的拆分”：独立的预算要求、语言和定价 [[L02-S09]]。区分三件事：**独立配置预算**（ad set 预算 / 独立 campaign，最直接）≠ **争取最低花费**（campaign 预算下的最低花费限制只是目标范围，不是保证 [[L02-S13]]）≠ **保证实际消耗**（没有任何设置能保证花满，受众太小或出价受限时都可能花不出去）。同时用信号量公式检查：$800 ÷ 预估 CPA，看能否接近约 50/周；如果远远不够，要提前告诉老板“日本前几周的数据波动会很大”。' },
            { id: 'c', text: '按日本的 5 个兴趣再拆 5 个 ad set，看哪个最好', feedback: '刚学过的碎片化反例。$800 拆 5 份，每份的信号量会少得可怜 [[L02-S27]]。' },
            { id: 'd', text: '复制美国的 ad set，把国家改成日本，其他什么都不改', feedback: '复制可以节省搭建时间，但“其他什么都不改”意味着英文素材、美元价格的落地页——问题不在结构，而在内容。' },
          ],
          explain: '拆分的两个检查：**有没有明确的业务理由？拆完后每个 ad set 的信号够不够？** 两个都满足才拆。',
        },
        {
          type: 'reveal',
          id: 'cases-transfer',
          prompt: '迁移思考：Nova Robotics 还想用 Meta 广告**招聘海外销售工程师**。这个 campaign 在结构上和 Nova Arm 线索 campaign 有什么必须不同的地方？',
          answerMd: `关键差异：

1. **必须声明 Special Ad Category：Employment**（在 campaign 层）[[L02-S20]] [[L02-S03]]。不声明可能被拒登。
2. 声明后，**受众选项会受限**（对美国相关、加拿大和欧洲部分地区：年龄、性别、邮编、排除定向、相似受众、saved audience 受限或不可用）[[L02-S20]]。所以“按年龄/职位拆 ad set”本来就不可行。
3. 它是**另一个 campaign**：一个 campaign 只能有一个目标和一套特殊广告类别声明，这两项都和线索 campaign 不同。受众仍然在 ad set 层设置，只是要受 Employment 类别的规则约束 [[L02-S20]]。
4. 部分 Advantage+ 功能可能对特殊类别不可用或体验不同 [[L02-S14]]。`,
        },
      ],
    },
    // ─────────────────────────────── 8
    {
      id: 'diagnose',
      title: '诊断台：结构问题怎么查',
      kind: 'explore',
      blocks: [
        {
          type: 'md',
          md: '结构问题的排查顺序：**先数“每个 ad set 每周有多少优化事件” → 再看结构是否碎片化（ad set / 广告数量、受众重叠）→ 再看是否频繁做了重大修改 → 最后才考虑预算、出价和创意。**',
        },
        {
          type: 'widget',
          id: 'structure-troubleshooter',
          widget: 'Troubleshooter',
          props: {
            cases: [
              {
                id: 'c-fragmented',
                title: '案例 1 · 20 个 ad set 全部 Learning limited',
                symptom: 'Nova Pal 按代理商的原方案上线了一周：20 个 ad set 都显示 “Learning limited”，整体 CPA 比预期高 40%。代理商建议：“把表现最差的 10 个关掉，再把剩下的复制一份加预算。”',
                stages: [
                  {
                    q: '你先看什么？',
                    options: [
                      { id: 'a', text: '在 Ads Manager 中加上 “Results” 和 “Last significant edit” 列，看每个 ad set 自最后一次重大修改以来的结果数', correct: true, feedback: '官方就是这样建议检查学习进度的 [[L02-S24]]。你会看到每个 ad set 一周只有几个结果——问题根源一目了然。' },
                      { id: 'b', text: '先按代理商说的，把最差的 10 个关掉', feedback: '每组只有几个转化时，“最差”很可能只是随机波动。先确认根因。' },
                      { id: 'c', text: '换一批新的兴趣', feedback: '人群不是根因。再多兴趣也是同样的碎片化。' },
                    ],
                  },
                  {
                    q: '确认每个 ad set 每周只有约 5 个结果。最好的处理是？',
                    options: [
                      { id: 'a', text: '复制每个 ad set，让它们“重新学习”', feedback: '复制品从零开始学习 [[L02-S24]]，还会和原 ad set 拍卖重叠 [[L02-S40]]——只会多出 20 个信号不足的 ad set。' },
                      { id: 'b', text: '合并成 1–2 个更宽的 ad set（Advantage+ audience + placements），广告精简为几条多素材广告；用 Breakdowns 看细分数据', correct: true, feedback: '合并 ad set 和 campaign 是官方给 Learning limited 的第一条解决办法 [[L02-S26]] [[L02-S27]]，也能减少广告量问题 [[L02-S28]]。新的 ad set 会经历学习期，这是值得付出的代价。' },
                      { id: 'c', text: '保持结构，把每个 ad set 的预算各提高 10%', feedback: '每个从 5 个/周变成约 5.5 个/周，离约 50 还很远。在碎片化结构上加预算，效率很低。' },
                    ],
                  },
                ],
                lesson: '学习受限先数信号：每个 ad set 每周多少个结果？不够就合并，而不是复制或微调。',
              },
              {
                id: 'c-cbo',
                title: '案例 2 · “预算分配不公平”',
                symptom: 'Nova Pal 用 Advantage+ campaign budget，下面有 3 个 ad set。一周后，“Broad” ad set 花了 82% 的预算，“Subscribers” 只花了 3%。老板问：“系统是不是出 bug 了？要不要把 Broad 暂停几天，让另外两个也花点钱？”',
                stages: [
                  {
                    q: '你怎么解读这个现象？',
                    options: [
                      { id: 'a', text: 'Campaign 预算本来就不平均分配，会流向机会最好的 ad set；应该在 campaign 层看总结果和平均成本', correct: true, feedback: '官方明确说明 campaign 预算可能把大部分钱花在一个 ad set 上，并建议在 campaign 层分析 [[L02-S10]] [[L02-S11]]。另外，受众规模差异大时，大受众的 ad set 通常拿到更多预算 [[L02-S11]]——“Subscribers” 受众本来就小。' },
                      { id: 'b', text: '系统 bug，应该联系 Meta 客服', feedback: '这是 campaign 预算的设计行为，不是 bug [[L02-S10]]。' },
                      { id: 'c', text: 'Broad 表现太好了，其他两个 ad set 都没用，删掉', feedback: '花得少不等于没用。官方建议不要暂停低投放的 ad set，因为今天的暂停会让系统错过明天的机会 [[L02-S11]]。' },
                    ],
                  },
                  {
                    q: '但老板希望：订阅者人群每周能分到约 300 美元的预算（他们是最有可能预购的人）。怎么做最合理？（没有任何设置能保证实际花满。）',
                    options: [
                      { id: 'a', text: '把 Broad 暂停几天，等 Subscribers 花够了再开', feedback: '官方明确建议不要手动暂停/开启 ad set [[L02-S11]]；暂停还会打乱整个 campaign 的预算分配。' },
                      { id: 'b', text: '给 Subscribers 设置一个最低花费限制（少量使用），或改为用 ad set 预算单独控制', correct: true, feedback: '最低花费限制可以让系统**争取**给这个 ad set 至少这么多，但它只是目标范围、不是保证，官方也建议尽量少用 [[L02-S13]]；如果需要**独立配置**预算，改用 ad set 预算更直接 [[L02-S09]]。即便如此，受众很小时实际也可能花不满——要把这一点提前告诉老板。' },
                      { id: 'c', text: '把 Subscribers 复制 5 份，增加它被分配预算的机会', feedback: '重复的 ad set 会彼此重叠竞争，还违背了“合并”的原则 [[L02-S26]]。' },
                    ],
                  },
                ],
                lesson: '用 campaign 预算，就在 campaign 层评估；确有业务要求时，用花费限制或 ad set 预算表达，而不是手动开关。',
              },
              {
                id: 'c-edits',
                title: '案例 3 · 永远在“学习中”',
                symptom: 'Nova Arm 的 ad set 上线三周，状态几乎一直是 “Learning”。查看活动历史发现：代理商每两三天就上新 1 条广告，还经常改受众，预算也频繁大幅调整。',
                stages: [
                  {
                    q: '最可能的原因是？',
                    options: [
                      { id: 'a', text: '频繁的重大修改：新增广告、修改定向都会让 ad set 重新进入学习期', correct: true, feedback: '官方的重大修改清单包括：任何定向修改、创意修改、**新增广告**、优化事件修改、出价策略修改等；预算修改视幅度而定 [[L02-S25]]。每两三天一次，学习期永远走不完。' },
                      { id: 'b', text: 'Nova Arm 的广告质量太差', feedback: '可能有关系，但“一直在 Learning”首先指向频繁的修改。' },
                      { id: 'c', text: 'Meta 对 ToB 广告有限制', feedback: '没有这样的规则。' },
                    ],
                  },
                  {
                    q: '你和代理商约定的新工作方式是？',
                    options: [
                      { id: 'a', text: '什么都不许改', feedback: '官方也说不应该完全回避学习期，测试新创意对长期表现很重要 [[L02-S24]]。问题是节奏。' },
                      { id: 'b', text: '批量上新（例如每两周一批），把多个变体放进同一条广告的多个素材里；修改集中做；避免预算大幅跳变', correct: true, feedback: '官方建议批量修改以减少学习时间 [[L02-S11]]，用一条广告承载多个素材 [[L02-S28]]，避免不必要的修改 [[L02-S24]]。预算怎么调、调多少算“大幅”，后续课程会展开。' },
                      { id: 'c', text: '每次上新都复制一个新的 ad set，这样原来的 ad set 就不会被打扰', feedback: '这会让 ad set 越来越多、信号越来越碎 [[L02-S27]]——对每周只有十几个线索的 Nova Arm 尤其致命。' },
                    ],
                  },
                ],
                lesson: '学习期是按 ad set、按“最后一次重大修改”计算的。改得越频繁，系统就越难学完。',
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
            { who: 'boss', text: '所以，代理商那个 20 个 ad set、120 条广告的方案，到底行不行？' },
            { who: 'mentor', text: '现在你已经有足够的知识回答了。写一段给代理商的回复：哪里要改、改成什么、为什么，以及怎么照顾他们“想看清各人群数据”的需求。' },
          ],
        },
        {
          type: 'reveal',
          id: 'reply-agency',
          prompt: '写给代理商的回复（4–6 句话）：结论、原因（用数字）、新结构、如何满足“看清数据”、什么情况下才拆。',
          placeholder: '例如：我们建议把 20 个 ad set 合并为……，因为按每周预算 3,500 美元、CPA 35 美元计算……',
          answerMd: `一个好的回复大致是这样：

> 感谢方案。我们建议把 20 个 ad set 合并为 **1 个主力 ad set**（Advantage+ audience + Advantage+ placements，美国和加拿大合并），广告精简为 4–5 条、每条带多个素材变体。原因：按每周 3,500 美元、预购 CPA 约 35 美元，一周约 100 个预购；拆成 20 份每个 ad set 只有约 5 个，而学习期按 ad set 计算，通常需要一周约 50 个结果，Meta 官方也建议合并相似 ad set、减少碎片化。
> 各人群的表现我们用报表 Breakdowns（国家、年龄、版位）来看；如果要正式比较两种人群策略，用 A/B test，而不是多个 ad set 自然跑。只有在有独立预算要求时（例如订阅者人群需要单独配置预算、日本市场单独定价）才单独拆出 ad set。请在上线前按我们的名称模板和 UTM 模板命名。

检查你的回复是否包含：**结论**（合并）、**数字**（每个 ad set 的信号量）、**官方依据**（学习期按 ad set、合并建议）、**对“看清数据”的替代方案**（Breakdowns / A/B test）、**拆分的条件**、**命名与追踪**。`,
        },
        {
          type: 'callout',
          tone: 'info',
          title: '接下来',
          md: '完成学习后，去做**实操练习**（在真实后台只读地画出一个现有 campaign 的结构树，并估算信号量），然后参加**课后考核**。在笔记里写下：你所在公司（或 Nova）的结构里，最可能被拆碎的是哪一层？下一课（Lesson 03）会讲六大目标与优化事件——也就是“每个 ad set 到底在学什么”。',
        },
      ],
    },
  ],

  practice: {
    title: '画出一个真实 campaign 的结构树，并估算信号量（只读）',
    intro: `用真实后台把这节课的概念“对号入座”。你会得到一份 **结构审计表**：每个 campaign 下有几个 ad set、每个 ad set 有几条广告、每周拿到多少优化事件——这是诊断投放问题的第一步。

全部任务都是**只读观察**或**不发布的草稿**：不修改任何正在投放的内容。`,
    safety: [
      '**只看不改**：不要编辑、暂停、开启、复制或删除任何正在投放的 campaign / ad set / ad。',
      '**不要修改任何预算、出价或花费限制**，也不要点击 Ads Manager 中“应用建议（Apply）”一类的按钮。',
      '草稿任务中**绝对不要点击 Publish**；完成后放弃（Discard）该草稿，避免被同事误发布。',
      '不要创建或修改账户的**名称模板**（每个账户每层只有一个模板，会影响所有同事）；只查看。',
      '调整报表列（Columns）和细分（Breakdown）只改变你的视图，是安全的；不要把自定义视图“设为默认”或分享给他人。',
      '如果没有 Ads Manager 访问权限，直接做下方的替代练习。',
    ],
    tasks: [
      {
        id: 'structure-tree',
        title: '画出一个 campaign 的结构树',
        where: 'Ads Manager → **Campaigns**（在 Campaigns / Ad sets / Ads 三个标签之间切换）',
        steps: [
          '选择一个最近 30 天内有花费的 campaign，勾选后切换到 Ad sets 标签，再切到 Ads 标签（只勾选、不编辑）。',
          '记录：campaign 的目标、预算方式（campaign 预算还是 ad set 预算）、ad set 数量、每个 ad set 下的广告数量。',
          '把鼠标悬停在 ad set 名称上，使用查看/预览类入口（不要点 Edit），记录每个 ad set 的转化位置、效果目标、受众概况、版位是否为 Advantage+。',
        ],
        record: '结构树：Campaign（目标/预算方式）→ Ad set（转化位置/效果目标/受众/版位）→ Ads 数量',
      },
      {
        id: 'signal-audit',
        title: '估算每个 ad set 的信号量',
        where: 'Ads Manager → Ad sets 标签 → **Columns → Customize columns**',
        steps: [
          '在列中加入 **Results**、**Cost per result**、**Last significant edit**（也可加 **Optimization events**），日期范围选“最近 7 天”。',
          '查看 **Delivery** 列：哪些 ad set 显示 Active、Learning 或 Learning limited？',
          '对每个 ad set 计算：最近 7 天结果数 vs 约 50。再估算“如果把相似 ad set 合并，合并后约有多少”。',
        ],
        record: '每个 ad set：7 天结果数 / 投放状态 / 是否低于约 50 / 如果合并会怎样',
      },
      {
        id: 'breakdown',
        title: '不拆 ad set 也能看细分数据',
        where: 'Ads Manager → 任意 ad set 或 campaign → **Breakdown**（细分）',
        steps: [
          '选择 Breakdown → By delivery → Age，再试 Country 和 Placement。',
          '观察：同一个 ad set 内，不同年龄 / 国家 / 版位的花费和结果分布。',
        ],
        record: '一个你注意到的细分规律（例如某个版位花费占比很高但结果很少）',
      },
      {
        id: 'draft-levels',
        title: '用一个“不发布的草稿”找到每个设置的位置',
        where: 'Ads Manager → **+ Create**（只创建草稿，绝不发布）',
        steps: [
          '选择 Leads 或 Sales 目标进入草稿：在 campaign 层找到预算方式（Budget strategy）、A/B test、Special Ad Categories。',
          '进入 ad set 层：找到 Conversion location、Performance goal、Audience、Placements、Schedule；注意各区块的 Advantage+ on/off 状态。',
          '进入 ad 层：找到 Identity、Ad setup / format、CTA、Website URL、**Tracking → URL parameters**。',
          '完成后**不要点 Publish**；放弃（Discard）这个草稿。',
        ],
        record: '每个设置的实际位置（与本课第 2 步的表格对照，有差异的地方写下来）',
      },
      {
        id: 'naming-audit',
        title: '审计命名与 UTM',
        where: 'Ads Manager 主表的名称列；任意一条广告的预览 / Tracking（只看）；Ads Manager 菜单中的 **Name templates**（只看）',
        steps: [
          '随机挑 10 个 campaign / ad set / ad 名称：能否从名字读出产品线、目标、受众策略、创意概念？',
          '查看一条广告的 URL parameters：是否使用了 UTM？是否用了 {{campaign.name}} 等动态参数？',
          '查看账户是否已有名称模板（只看，不创建、不编辑）。',
        ],
        record: '命名问题清单 + 你建议的命名规范草稿',
      },
    ],
    fallback: `**没有后台权限？做这份“纸面结构审计”。** 下面是 Nova Pal 预热期（邮箱订阅）的现状，找出至少 5 个问题并写出修正方案（写在笔记中）：

> 每周预算 1,000 美元，邮箱订阅（Lead）约 4 美元/个。代理商建了 3 个 campaign：“Campaign 1”（Leads 目标，8 个 ad set，按兴趣拆分，ad set 预算各约 60 美元/周）、“Campaign 1 – Copy”（复制版，同样 8 个 ad set，用来“重置学习”）、“Test IG Only”（只投 Instagram Stories 的 ad set）。每个 ad set 有 8–10 条广告，名字都是 “Ad 1 / Ad 2…”，都没有 UTM。代理商每周一上新 3 条广告，并且每次都会改受众。

<details><summary>参考答案要点</summary>

① 预算拆成 17 个 ad set：1,000 ÷ 4 = 250 个/周，每个仅约 15 个，远低于约 50；合并为一个 ad set 约 250 个。② 复制的 campaign 与原 campaign 定向相同，造成拍卖重叠，并没有“重置”任何东西。③ 按版位单独建 ad set，应改用 Advantage+ placements。④ 广告太多，应精简为少量多素材广告。⑤ 命名无意义、没有 UTM，GA4 和 Discord 引流都无法追踪。⑥ 每周上新并修改受众 = 每周都触发重大修改，学习期走不完。⑦ campaign 名没有体现产品线和目标。
</details>`,
  },

  quiz: [
    {
      id: 'q01',
      type: 'single',
      dimension: '概念',
      prompt: '以下哪个设置是在 **Ad Set** 层完成的？',
      options: [
        { id: 'a', text: '选择 Leads 目标', feedback: '目标在 campaign 层 [[L02-S03]]。' },
        { id: 'b', text: '选择转化位置（如 Website 或 Instant forms）', correct: true, feedback: '正确。先在 campaign 选目标，再到 ad set 选转化位置和效果目标 [[L02-S06]]。' },
        { id: 'c', text: '选择 CTA 按钮（如 Book now）', feedback: 'CTA 属于 ad 层的创意内容 [[L02-S02]]。' },
        { id: 'd', text: '声明 Special Ad Category', feedback: '特殊广告类别在 campaign 层声明 [[L02-S03]] [[L02-S20]]。' },
      ],
      explanation: '口诀：**Campaign 定为什么，Ad Set 定优化什么、给谁、在哪、何时，Ad 定看到什么、点去哪、怎么追踪。**',
      reviewStepId: 'levels',
    },
    {
      id: 'q02',
      type: 'single',
      dimension: '机制',
      prompt: '假设总预算不变、预算在 ad set 之间平均分配、每个 ad set 的 CPA 相同且不随结构变化。把一个 campaign 从 2 个 ad set 拆成 10 个相似的 ad set，**最直接**的机制性后果是什么？',
      options: [
        { id: 'a', text: '每个 ad set 能拿到的优化事件变少；由于学习期按 ad set 计算，更多 ad set 会更长时间停留在学习期或变成 Learning limited', correct: true, feedback: '学习期按 ad set 计算，通常需要一周约 50 个结果 [[L02-S24]]；ad set 太多时每个的学习机会更少 [[L02-S27]]。' },
        { id: 'b', text: '系统会把 10 个 ad set 的学习合并计算，所以没有影响', feedback: '学习期是按 ad set 计算的 [[L02-S24]]。官方正是因为“各自学习”才建议合并 [[L02-S27]]。' },
        { id: 'c', text: '总花费会自动增加到原来的 5 倍', feedback: '预算是你设定的，不会因为 ad set 增加而自动增加。' },
        { id: 'd', text: 'Meta 会因为结构复杂而降低广告的审核优先级', feedback: '没有这样的机制。' },
      ],
      explanation: '**每个 ad set 每周优化事件 ≈ 预算 ÷ CPA ÷ ad set 数量。** 拆分不会创造信号，只会稀释信号。',
      reviewStepId: 'signal',
    },
    {
      id: 'q03',
      type: 'single',
      dimension: '机制',
      prompt: 'Nova Pal 的 campaign 使用 Advantage+ campaign budget，下面 3 个 ad set。一周后，其中一个 ad set 花掉了 75% 的预算。以下哪种理解**正确**？',
      options: [
        { id: 'a', text: '这说明预算分配出错，应该手动调成每个 ad set 三分之一', feedback: 'Campaign 预算不会平均分配，这是设计行为 [[L02-S10]]。' },
        { id: 'b', text: 'Campaign 预算会实时流向机会最好的 ad set，不保证平均；应以 campaign 层的总结果和平均成本来评估', correct: true, feedback: '官方明确建议在 campaign 层分析结果 [[L02-S10]] [[L02-S11]]。' },
        { id: 'c', text: '另外两个 ad set 已经失效，应立即暂停', feedback: '官方建议不要暂停低投放的 ad set [[L02-S11]]。' },
        { id: 'd', text: '预算在 ad set 之间流动会让它们反复进入学习期', feedback: '官方说明预算在 ad set 间流动**不会**触发重新学习 [[L02-S25]]。' },
      ],
      explanation: '选择 campaign 预算，就是把“钱怎么分”交给系统；评估的单位也随之变成 campaign。如果某个 ad set 需要独立配置预算，用 ad set 预算；campaign 预算下的最低花费限制只能“争取”，是目标范围而不是保证 [[L02-S13]] [[L02-S09]]。',
      reviewStepId: 'diagnose',
    },
    {
      id: 'q04',
      type: 'multiple',
      dimension: '机制',
      prompt: '以下哪些操作在 Meta 官方文档中被列为会让 ad set **重新进入学习期**的重大修改？（多选）',
      options: [
        { id: 'a', text: '在 ad set 中新增一条广告', correct: true, feedback: '官方的重大修改清单包含“新增广告” [[L02-S25]]。' },
        { id: 'b', text: '修改 ad set 的定向', correct: true, feedback: '“任何定向修改”都是重大修改 [[L02-S25]]。' },
        { id: 'c', text: '暂停 ad set 7 天以上后重新开启', correct: true, feedback: '暂停 7 天及以上，重新开启后会进入学习期 [[L02-S25]]。' },
        { id: 'd', text: '把日预算从 100 美元改成 101 美元', feedback: '官方举例说明，这么小的预算变化不太可能触发重新学习；预算修改是否重大取决于幅度 [[L02-S25]]。' },
        { id: 'e', text: '在 campaign 预算下，系统把预算从一个 ad set 移到另一个', feedback: '官方明确说明不会 [[L02-S25]]。' },
      ],
      explanation: '记住两类：**一定重大**（定向、创意、优化事件、新增广告、暂停 ≥7 天、出价策略）与**视幅度而定**（预算、出价/成本目标金额、花费限制）[[L02-S25]]。',
      reviewStepId: 'diagnose',
    },
    {
      id: 'q05',
      type: 'single',
      dimension: '应用',
      prompt: 'Nova Pal 想知道“美国 vs 加拿大”“25–34 岁 vs 35–44 岁”的预购表现差异。在不牺牲学习效率的前提下，最好的做法是？',
      options: [
        { id: 'a', text: '按国家 × 年龄建 4 个 ad set，各给 ad set 预算', feedback: '这正是官方反对的“为报表而拆”，会把信号拆成 4 份 [[L02-S27]]。' },
        { id: 'b', text: '保持一个覆盖两国、宽年龄的 ad set，在报表中用 Breakdowns 按国家和年龄查看', correct: true, feedback: '官方建议用 breakdowns 获得细分报表，而不是拆分受众 [[L02-S27]] [[L02-S28]]。' },
        { id: 'c', text: '每周轮流只投一个国家，比较两周的数据', feedback: '时间不同，季节、竞争、学习状态都不同；这是官方不推荐的非正式测试 [[L02-S21]]。' },
        { id: 'd', text: '新建 4 个 campaign，每个只投一个组合', feedback: '比拆 ad set 更碎。' },
      ],
      explanation: '**结构为学习服务，报表为看清楚服务。** 需要因果结论时用 A/B test；只是想看分布，用 Breakdowns。',
      reviewStepId: 'consolidate',
    },
    {
      id: 'q06',
      type: 'order',
      dimension: '应用',
      prompt: '按 Ads Manager 的搭建顺序，把 Nova Arm 线索 campaign 的设置排序（从先到后）：',
      items: [
        { id: 'o1', text: '选择目标 Leads，决定用 campaign 预算还是 ad set 预算，确认是否属于 Special Ad Category' },
        { id: 'o2', text: '选择转化位置 Website 与转化事件 Lead，并选择效果目标' },
        { id: 'o3', text: '设置受众（目标国家）、版位（Advantage+ placements）和排期' },
        { id: 'o4', text: '选择 Page / IG 身份、广告格式与素材、CTA、落地页网址，并在 Tracking 中添加 UTM' },
      ],
      explanation: 'Campaign（为什么）→ Ad set（优化什么 → 给谁、在哪、何时）→ Ad（看到什么、点去哪、怎么追踪）[[L02-S03]] [[L02-S06]] [[L02-S04]]。官方的映射文章中，ad set 层先选转化位置和效果目标，再完成受众、预算等其余设置 [[L02-S06]]。',
      reviewStepId: 'levels',
    },
    {
      id: 'q07',
      type: 'single',
      dimension: '应用',
      prompt: 'Nova Arm 的 campaign 已发布，目标是 Traffic。团队现在希望系统直接优化“预约演示”线索。最合适的做法是？',
      options: [
        { id: 'a', text: '在原 campaign 中把目标从 Traffic 改成 Leads', feedback: '已发布 campaign 的目标不能修改 [[L02-S31]]。' },
        { id: 'b', text: '新建一个 Leads campaign（转化位置 Website，事件 Lead），并接受新 ad set 要重新学习', correct: true, feedback: '目标发布后锁定，只能新建 [[L02-S31]]；Leads 目标支持 Website + Lead 事件 [[L02-S07]]。' },
        { id: 'c', text: '保留 Traffic 目标，只把落地页换成预约表单页', feedback: '换落地页不改变系统优化的结果——系统仍然在找“会点击的人”，而不是“会留资的人”[[L02-S08]]。' },
        { id: 'd', text: '复制原 campaign，在复制品里把目标改掉', feedback: '复制品继承原设置，本质上仍是新建一个对象 [[L02-S32]]；既然都要新建，直接按正确目标新建更清晰，也不会带入 Traffic 时期的其他设置。' },
      ],
      explanation: '结构里的两个锁定项：**campaign 目标、ad set 转化位置**。搭建前先想清楚，后面就少走弯路。',
      reviewStepId: 'locked',
    },
    {
      id: 'q08',
      type: 'single',
      dimension: '数据分析',
      prompt: '根据下面的数据，哪个结论**最有依据**？',
      context: `Nova Pal 预热期（邮箱订阅）campaign，最近 7 天，ad set 预算：

| Ad set | 花费 | 订阅数（Results） | 每次成本 | Delivery |
|---|---|---|---|---|
| Interest_Robotics | $560 | 19 | $29.5 | Learning limited |
| Interest_AIgadgets | $560 | 16 | $35.0 | Learning limited |
| Interest_SmartHome | $560 | 14 | $40.0 | Learning limited |
| Interest_Kickstarter | $560 | 21 | $26.7 | Learning limited |
| **合计** | **$2,240** | **70** | **$32.0** | |`,
      options: [
        { id: 'a', text: 'Kickstarter 兴趣最好，应把全部预算转给它', feedback: '每组只有 14–21 个结果，$26.7 vs $40 的差距可能只是随机波动；从业者还指出，兴趣输入多被当作“建议”，各 ad set 很可能触达同一批人（行业经验）[[L02-S38]]。' },
        { id: 'b', text: '4 个 ad set 各自都远低于一周约 50 个结果；合并为一个 ad set 后，按当前平均成本估算约 70 个/周，更有可能稳定学习', correct: true, feedback: '2,240 ÷ 32 ≈ 70。合并是官方给 Learning limited 的首选解决办法 [[L02-S26]]。（假设：合并后 CPA 大致不变，这是简化。）' },
        { id: 'c', text: 'Learning limited 是惩罚，说明账户被降权了', feedback: '官方明确说明 Learning limited 不是惩罚 [[L02-S26]]。' },
        { id: 'd', text: 'SmartHome 成本最高，说明这个兴趣的人不会买机器人', feedback: '14 个结果的样本，不足以对一个人群下这样的结论。' },
      ],
      explanation: '读结构数据的顺序：**先看每个 ad set 的结果数（信号够不够），再看成本差异（差异可不可信）。** 小样本下的成本排名，最容易误导决策。',
      reviewStepId: 'signal',
    },
    {
      id: 'q09',
      type: 'single',
      dimension: '数据分析',
      prompt: 'Nova Pal 的广告账户导出如下。哪一项是该账户**最突出的结构风险**？',
      context: `| 层级 | 数量 | 备注 |
|---|---|---|
| 活跃 campaign | 6 | 都是 Sales 目标、同一个 Purchase 事件、同为美国+加拿大 |
| 活跃 ad set | 18 | 定向大多是 Advantage+ audience，只是“兴趣建议”不同 |
| 活跃 ad | 164 | 平均每个 ad set 约 9 条 |
| 每周预购 | 约 120 个 | 总预算 $4,200/周 |`,
      options: [
        { id: 'a', text: '多个 campaign / ad set 针对同一事件、同一地区、几乎相同的受众，会在拍卖中重叠，并把每周约 120 个预购拆到 18 个 ad set（每个约 7 个）', correct: true, feedback: '拍卖重叠和碎片化都是 Learning limited 的官方原因 [[L02-S26]]；合并相似 ad set 和 campaign 是官方建议 [[L02-S27]]。' },
        { id: 'b', text: '活跃广告 164 条超过了每个 ad set 50 条的上限', feedback: '50 条是**每个 ad set** 的上限 [[L02-S30]]，这里平均每个 ad set 约 9 条，没有超过。' },
        { id: 'c', text: '6 个 campaign 太少，应该按每个创意概念再多建几个 campaign', feedback: '方向相反。更多 campaign 只会让重叠和碎片化更严重（行业经验）[[L02-S39]]。' },
        { id: 'd', text: '用 Advantage+ audience 会让所有 ad set 失去学习能力', feedback: 'Advantage+ audience 本身不是问题。问题是 18 个几乎相同的 ad set 在抢同一批人、分同一份信号。' },
      ],
      explanation: '数据分析时，用“每 ad set 每周事件数”这一把尺子：约 120 个/周 ÷ 18 ≈ 7 个。数字一算，问题就清楚了。',
      reviewStepId: 'consolidate',
    },
    {
      id: 'q10',
      type: 'single',
      dimension: '诊断',
      prompt: 'Nova Arm 唯一的 ad set 显示 Learning limited。代理商建议：“复制一份 ad set，复制品会重新开始学习，效果可能更好。”最好的回应是？',
      options: [
        { id: 'a', text: '同意，复制是重置学习期的标准做法', feedback: '官方没有推荐这种做法。复制品从学习期开始，也没有解决信号不足的根因 [[L02-S24]] [[L02-S32]]。' },
        { id: 'b', text: '不同意：先看每周优化事件数。复制品同样信号不足，还会和原 ad set 拍卖重叠；应考虑扩大受众、提高预算，或换一个更常发生的优化事件', correct: true, feedback: '这正是官方列出的 Learning limited 解决思路 [[L02-S26]]；复制的拍卖重叠问题见 [[L02-S40]]。' },
        { id: 'c', text: '不同意：应该把 ad set 拆成按国家的 3 个，让每个市场单独学习', feedback: '每周只有十几个线索时，拆分只会让每个 ad set 的信号更少 [[L02-S27]]。' },
        { id: 'd', text: '同意，但复制 5 份以提高成功概率', feedback: '更多重复的 ad set = 更多拍卖重叠 + 更碎的信号 [[L02-S26]]。' },
      ],
      explanation: '诊断 Learning limited 的思路：**根因是信号量不足 → 用增加信号的办法解决**（合并、扩大受众、提高预算、更高频的优化事件），而不是制造更多新对象。',
      reviewStepId: 'consolidate',
    },
    {
      id: 'q11',
      type: 'single',
      dimension: '诊断',
      prompt: '广告的 URL parameters 为 `utm_content={{ad.name}}`。代理商在广告上线后把所有广告改成了规范名称，但 GA4 中 `utm_content` 仍是旧名字。原因是？',
      options: [
        { id: 'a', text: '`{{ad.name}}` 等基于名称的动态参数取的是广告首次发布时的名字', correct: true, feedback: '正确：基于名称的动态参数在首次发布时取值，改名不会刷新它 [[L02-S36]]。（静态写死的 UTM 同样不会随改名变化。）' },
        { id: 'b', text: 'UTM 只在 campaign 层生效，ad 层的改名不会传递', feedback: 'URL 参数本身就是在 ad 层设置的 [[L02-S35]]。' },
        { id: 'c', text: 'GA4 不支持 utm_content 参数', feedback: 'GA4 支持 utm_content；问题出在 Meta 动态参数的取值规则。' },
        { id: 'd', text: '改名触发了重新审核，审核期间参数失效', feedback: '官方没有这样的规则；动态参数取值规则才是原因 [[L02-S36]]。' },
      ],
      explanation: '命名与追踪要在**发布前**定好：建名称模板 [[L02-S33]]，UTM 用动态参数 [[L02-S36]]。',
      reviewStepId: 'naming',
    },
    {
      id: 'q12',
      type: 'single',
      dimension: '策略',
      prompt: 'Nova Arm 每周预算约 1,400 美元，“预约演示”线索 CPA 约 120 美元。以下哪个结构策略**最合理**？',
      options: [
        { id: 'a', text: '按 3 个国家 × 4 个行业拆 12 个 ad set，用 ad set 预算分别控制', feedback: '每周约 12 个线索拆成 12 份，每份约 1 个——系统几乎无法学习 [[L02-S24]] [[L02-S27]]。' },
        { id: 'b', text: '1 个 Leads campaign、1 个合并目标国家的宽受众 ad set、少量多素材广告；由于即使这样每周也只有约 12 个线索，同时评估提高预算或改为优化更常发生的线索相关事件，并用更长时间窗口判断', correct: true, feedback: '先把信号集中，再用官方列出的办法补足信号（提高预算、换更常发生的事件）[[L02-S26]]；Leads 目标下还有 Maximize number of qualified leads 可选 [[L02-S08]]。' },
        { id: 'c', text: '改用 Traffic 目标优化链接点击，点击量大就能退出学习期', feedback: '能退出学习期，但系统学会的是“谁爱点击”，不是“谁会预约演示”。对 ToB 线索来说，这是用错误的信号换来的“稳定”。' },
        { id: 'd', text: '同时开 Leads、Traffic、Awareness 三个 campaign，每个 1/3 预算，形成完整漏斗', feedback: '首要目标的信号本来就不够，再把预算分给次要目标，会让首要目标更难学习（行业经验）[[L02-S39]]。' },
      ],
      explanation: '高 CPA 的 ToB 业务，结构策略的第一原则是**集中信号**；其次是用正确的方式补充信号，而不是换成“容易拿到但不重要”的信号。',
      reviewStepId: 'cases',
    },
    {
      id: 'q13',
      type: 'single',
      dimension: '迁移',
      prompt: '新情境：一家出海咖啡机品牌在德国、法国、意大利三国销售，三国价格相同、共用一个预算目标，素材需要德、法、意三种语言。代理商提议按语言建 3 个 ad set。你的判断是？',
      options: [
        { id: 'a', text: '同意，不同语言必须拆 ad set', feedback: '官方明确建议：不要为不同语言建不同 ad set，而是在一个 ad set 中设置多种语言 [[L02-S28]]。' },
        { id: 'b', text: '优先合并：一个 ad set 覆盖三国并设置多语言；只有当三国有独立预算/KPI 要求、且每个 ad set 信号仍然足够时才拆', correct: true, feedback: '默认合并（语言、地区都可在一个 ad set 中处理）[[L02-S28]]；拆分需要明确的业务理由与足够的信号（行业经验）[[L02-S38]]。' },
        { id: 'c', text: '建 3 个 campaign，每个国家一个，这样最清晰', feedback: '“清晰”可以用 Breakdowns 按国家看 [[L02-S27]]；三国价格、预算目标都相同时，拆成 3 个 campaign 只会稀释信号。' },
        { id: 'd', text: '只投德国，等德国跑通了再开法国和意大利', feedback: '这是市场进入节奏的问题，不是结构问题；而且题目说明三国共用一个预算目标。' },
      ],
      explanation: '把这节课的规则迁移到新业务：**先问“有没有必须分开的业务理由”，再问“拆完信号够不够”。** 语言、版位、小地区都不是单独拆 ad set 的理由 [[L02-S28]]。',
      reviewStepId: 'consolidate',
    },
    {
      id: 'q14',
      type: 'single',
      dimension: '概念',
      prompt: '关于 2025–2026 年的 **Advantage+ sales campaign**，哪项说法正确？',
      options: [
        { id: 'a', text: '它是一种独立的 campaign 类型，只能有一个 ad set，和普通 Sales campaign 完全分开', feedback: '这是旧的 Advantage+ shopping campaign（ASC）的印象。新结构可以有多个 ad set [[L02-S19]]。' },
        { id: 'b', text: '它是 Sales 目标的 campaign 同时开启 Advantage+ campaign budget、Advantage+ audience、Advantage+ placements 后的状态；ASC 已并入这一结构，并且可以有多个 ad set', correct: true, feedback: '三个杠杆都开启时 advantage_state 才是 Advantage+ sales [[L02-S19]] [[L02-S18]]；“多个 ad set + 不用 campaign 预算”会让 Budget 显示 Advantage+ off [[L02-S14]]。' },
        { id: 'c', text: '只要选了 Sales 目标，不管怎么设置都算 Advantage+ sales campaign', feedback: '收窄预算、受众、版位都会让对应区块显示 Advantage+ off [[L02-S14]]。' },
        { id: 'd', text: '它要求每个 ad set 至少 50 条广告', feedback: '50 是每个 ad set 的广告数**上限** [[L02-S30]]，不是要求。' },
      ],
      explanation: 'Advantage+ 不是另一套账户结构，而是同一个三层结构上的“自动化状态”。旧教程里“ASC 单独搭、只能一个 ad set”的说法已经过时 [[L02-S19]]。',
      reviewStepId: 'levels',
    },
    {
      id: 'q15',
      type: 'open',
      dimension: '策略',
      prompt: `**综合方案题。** 为 **Nova Pal** 设计从“预热（邮箱订阅）”到“预购”的 Meta 账户结构，要求覆盖：

1. 几个 campaign、各自的目标与转化事件；
2. 每个 campaign 下几个 ad set、为什么（用信号量估算说明，CPA 可以自己假设）；
3. 广告数量与素材组织方式；
4. 命名规范与 UTM；
5. 你会在什么情况下拆分出额外的 ad set。

（要点式即可。）`,
      rubric: [
        '预热（订阅）和预购（Purchase）用不同的 campaign 或明确的阶段，而不是在同一个 ad set 里混合不同优化事件',
        '每个 campaign 以 1 个主力 ad set 为默认，并用“预算 ÷ CPA ÷ ad set 数”估算每个 ad set 每周信号量，与约 50 / 7 天比较',
        '不按兴趣、版位、语言、小地区拆 ad set；用 Advantage+ audience / placements 和 Breakdowns 看细分',
        '广告少而精：少量广告、每条包含多个素材/文案变体；上新批量进行，避免频繁重大修改',
        '有命名规范（各层放各层的信息）和名称模板，UTM 使用 {{campaign.name}} / {{adset.name}} / {{ad.name}}，并在发布前定名',
        '额外 ad set 的拆分理由是业务性的（如订阅者需要单独配置预算、新市场独立预算/定价），并检查拆分后的信号量',
        '提到 campaign 预算下在 campaign 层评估结果、不要手动暂停低投放 ad set，或提到目标/转化位置发布后不可修改',
      ],
      reference: `**参考思路**（可以和第 7 步的案例对照）：

- **Campaign 1 · 预热**：\`PAL_Leads_Waitlist_NA_2026-12\`，Leads 目标，Website + Lead（邮箱订阅）。假设 CPA $4、每周 $1,000 → 约 250 个/周；1 个 ad set 足够。
- **Campaign 2 · 预购**：\`PAL_Sales_Preorder_NA_2027-01\`，Sales 目标，Website + Purchase（定金），Advantage+ campaign budget + audience + placements。假设 CPA $35、每周 $3,500 → 约 100 个/周；1 个主力 ad set。
- **可选 ad set**：“订阅者 / 网站高意向访客”自定义受众，**严格包含**（取消 Use as a suggestion，该 ad set 的受众会显示 Advantage+ off），主力 ad set **排除**这批人；需要独立预算时用 ad set 预算，或在 campaign 预算下少量使用花费限制（只是目标范围，不保证）。
- **广告**：每个 ad set 4–5 条广告，每条包含多个素材/文案变体（一条广告最多 10 个素材）；每两周批量上新。
- **命名**：Campaign = 产品线_目标_阶段_市场_月份；Ad set = 受众策略_地区_事件；Ad = 概念_格式_钩子_版本；用名称模板固化；UTM 用动态参数，发布前定名。
- **何时拆**：新市场（如日本）有独立预算或定价；订阅者需要单独配置预算；拆之前先算信号量。
- **取舍**：合并的代价是“不能按 ad set 精确控制每个人群的花费”；如果业务确实需要这种控制，就接受信号变少，并用更长时间窗口评估。

没有唯一正确答案；评估重点是：**是否默认集中信号、拆分是否有业务理由并经过信号量检查、命名与追踪是否可落地**。`,
      explanation: '这道题没有自动评分。对照评估标准自评，未达成的项就是你要复习的地方。',
      reviewStepId: 'cases',
    },
  ],
  passScore: 80,

  summary: {
    mentalModel: '**结构为学习服务，报表为看清楚服务。** Campaign 定“为什么”，Ad Set 是系统“学习的单位”，Ad 是“被看到的内容”；拆分不会创造信号，只会稀释信号。',
    keyPoints: [
      '**Campaign**：目标、购买类型、预算方式（Advantage+ campaign budget 时预算和出价策略在此）、A/B test、Special Ad Category。',
      '**Ad Set**：转化位置与事件、效果目标、受众、版位、排期、出价；用 ad set 预算时预算也在这里。同一 ad set 内广告共享这些设置。',
      '**Ad**：身份（Page / IG）、格式、创意、CTA、目标网址、Tracking（UTM）。',
      '**锁定项**：campaign 目标、ad set 转化位置发布后不能修改，只能新建。',
      '学习期按 **ad set** 计算，通常一周约 50 个结果后退出；**每 ad set 每周事件 ≈ 预算 ÷ CPA ÷ ad set 数**。不够时显示 Learning limited（不是惩罚）。',
      '官方建议**合并相似 ad set 和 campaign**；不要按兴趣、版位、语言、小地区拆；看细分用 **Breakdowns**，比较策略用 **A/B test**。',
      '广告少而精：太多广告让每条拿不到足够展示；一条广告最多 10 个素材；每个 ad set 上限 50 条（上限不是建议）。',
      '复制不会“重置”学习：复制品从零开始，还会拍卖重叠。命名与 UTM 要在发布前定好，动态参数取首次发布时的名字。',
    ],
  },

  readings: [
    { sourceId: 'L02-S01', title: 'About advertising levels in Meta Ads Manager', url: 'https://www.facebook.com/business/help/621956575422138', publisher: 'Meta Business Help Center', kind: '官方', why: '三级结构各自控制什么的官方总览。', accessed: '2026-12-21' },
    { sourceId: 'L02-S27', title: 'Combine ad sets and campaigns to reduce audience fragmentation', url: 'https://www.facebook.com/business/help/2419480091640105', publisher: 'Meta Business Help Center', kind: '官方', why: '官方的“合并 vs 碎片化”立场与狗兴趣示例，可直接拿去说服代理商。', accessed: '2026-12-21' },
    { sourceId: 'L02-S24', title: 'About the learning phase for ad sets in Meta Ads Manager', url: 'https://www.facebook.com/business/help/112167992830700', publisher: 'Meta Business Help Center', kind: '官方', why: '“约 50 个结果 / 7 天”的出处，以及学习期最佳实践。', accessed: '2026-12-21' },
    { sourceId: 'L02-S28', title: 'About managing ad volume', url: 'https://www.facebook.com/business/help/2720085414702598', publisher: 'Meta Business Help Center', kind: '官方', why: '广告数量、版位/语言/地区不要拆分的具体指导。', accessed: '2026-12-21' },
    { sourceId: 'L02-S19', title: 'Advantage+ Campaign Experience for Sales, App, and Leads', url: 'https://developers.facebook.com/documentation/ads-commerce/marketing-api/advantage-campaigns', publisher: 'Meta for Developers', kind: '官方', why: '理解 ASC 如何并入 Advantage+ sales，以及 Advantage+ 状态由哪三个杠杆决定。', accessed: '2026-12-21' },
    { sourceId: 'L02-S38', title: 'How Many Active Ad Sets Should You Have in a Meta Ads Campaign?', url: 'https://www.jonloomer.com/active-ad-sets-meta-ads-campaign/', publisher: 'Jon Loomer Digital', kind: '行业经验', why: '从“预算 → 效果目标 → CPA”推导 ad set 数量的实用框架。', accessed: '2026-12-21' },
  ],

  caveats: [
    '“约 50 个结果 / 7 天”是官方给出的**约数**；从业者观察到实际表现并不总是严格按这条线变化（L02-S41 仅读到搜索摘要）。本课把它当作诊断标尺，而不是精确开关。',
    '信号量公式“预算 ÷ CPA ÷ ad set 数”和模拟器都是**简化模型**：假设 CPA 不随结构变化、预算平均分配；真实情况中，合并后 CPA 可能变化，campaign 预算也不会平均分配。',
    'Nova Pal / Nova Arm 的预算与 CPA 都是**教学假设**，用于演示计算，不代表真实行业基准。',
    'Nova Arm “即使 1 个 ad set 也不够 50”的结构建议，是基于官方阈值与假设 CPA 的**合理推断**；优化事件的具体选择留到 Lesson 03 与 Chapter 04。',
    '“复制 ad set 不能重置学习、反而造成拍卖重叠”结合了官方机制（复制 = 新对象，新对象从学习期开始）与行业经验（Jon Loomer），Meta 没有专门针对“复制来重置”的官方说明。',
    '官方没有给出“每个 ad set 放几条广告最好”的数字；常见的“最多 6 条”在本次核实的官方页面中未找到，因此本课不使用。50 条是系统上限。',
    '命名规范的具体字段是**行业经验**，不是 Meta 要求；官方只提供名称模板工具与命名示例。',
    'Advantage+ leads campaign 可能尚未对所有账户开放；Meta 自报的 14% / 10% / 9% 改善数字来自 Meta 自己的测试，不代表你的账户结果。',
    '“How do I set up an ad set”官方页面（L02-S42）抓取到的是错误正文，ad set 层控制项改由其他官方页面交叉核实。界面位置以你在 Ads Manager 中实际看到的为准（Meta 自 2026-10 起正在调整 Ad creative 区块）。',
  ],
};

export default lesson;
