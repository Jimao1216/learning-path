import type { Lesson } from '../../schema';

/**
 * Lesson 05 · 算法、学习阶段与转化信号
 * Research log: resources/research/lesson-05-research.md · Sources: resources/sources/lesson-05-sources.md
 * Facts verified 2026-12-21. Citations use [[L05-Sxx]].
 */
const lesson: Lesson = {
  id: 'l05',
  version: 1,
  lastVerified: '2026-12-21',
  researchDoc: 'resources/research/lesson-05-research.md',
  objectives: [
    '用 Meta 公开披露的层面，说明一条广告从“候选”到“展示给某个人”的过程（检索 → 排序预测 → 竞价），并区分官方披露与外界猜测',
    '说明学习阶段是什么、为什么存在、退出条件（约 50 个优化事件 / 最后一次重大编辑后一周），并判断哪些编辑会让学习重来',
    '诊断 Learning limited 的原因，并在“合并、加预算、换更浅的事件、扩大受众”之间做出有取舍的选择',
    '为低转化量的 ToB 业务（Nova Arm）设计优化事件策略，权衡信号数量与信号质量',
    '用 Activity history、Last significant edit、Optimization events 等只读工具，排查“结果不稳定”的问题',
  ],
  scenario: {
    title: '“我们每天都在优化”',
    md: `Nova Robotics 的广告已经跑了三周。

- **Nova Arm**（ToB）：代理商负责投放，3 个 ad set 按行业拆分（汽车零部件 / 电子装配 / 食品包装），优化“官网预约演示”。每周预算约 $1,500，每条演示预约约 $120。销售说真正的合格线索（SQL）每周只有个位数。
- **Nova Pal**（ToC）：新品预购即将开始，官网有邮箱订阅、加购和预购三个事件。

代理商每天发来“优化日报”：今天改了受众、明天换了标题、后天又加了一条新素材……可结果像过山车，Ads Manager 的 Delivery 列总是写着 **Learning**。

这节课是 Chapter 01 的最后一课。学完后，你要能回答这一章的核心问题：**Meta 为什么把这条广告推给了这个人？**`,
  },
  steps: [
    // ─────────────────────────────── 1
    {
      id: 'hook',
      title: '越优化，越不稳定？',
      kind: 'hook',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'agency', text: '本周我们非常勤奋：周一把预算加了 40%，周二换了两条标题，周三收窄了受众，周四加了一条新视频，周五把优化事件从“预约演示”改成了“合格线索”。' },
            { who: 'boss', text: '那为什么 CPA 一天 $80、一天 $260？你们到底在优化什么？' },
            { who: 'agency', text: '算法还在学习，再给我们一点时间……下周我们会继续调整。' },
            { who: 'you', text: '（每天都在调整，系统每天都在“学习”……这两件事是不是有关系？）' },
          ],
        },
        {
          type: 'check',
          id: 'hook-predict',
          mode: 'predict',
          prompt: '先凭直觉判断：Nova Arm 的结果剧烈波动、Delivery 列一直显示 Learning，**最可能**的主要原因是什么？',
          options: [
            { id: 'a', text: 'Meta 的算法对 ToB 广告天生不友好', feedback: '算法确实更擅长从大量数据中学习，ToB 转化少会更难——但这不能解释“为什么一直在 Learning”。要先看我们自己做了什么。' },
            { id: 'b', text: '每天的修改不断让 ad set 重新开始学习，同时每个 ad set 的转化太少，系统一直拿不到足够的信号', correct: true, feedback: '你抓到了两条主线：**频繁的重大编辑**会让学习重新开始 [[L05-S03]]；而 3 个 ad set 分 $1,500 预算、每个事件 $120，每个 ad set 每周只有 4 个左右事件，离 Meta 给出的约 50 个相差很远 [[L05-S01]]。这节课会把两条线都讲透。' },
            { id: 'c', text: '代理商改得还不够多，应该每天改更多', feedback: '这是最常见的直觉陷阱。Meta 明确说：学习期内编辑会“重置学习，延迟系统的优化能力” [[L05-S01]]。' },
            { id: 'd', text: '竞争对手在抢量，所以 CPA 波动', feedback: '竞争会影响成本（L04 讲过竞价），但它无法解释“一直处于 Learning”这个状态。先排除自己能控制的原因。' },
          ],
          explain: '要回答这个问题，你需要三块拼图：**(1)** 系统怎么决定把广告给谁看；**(2)** 系统靠什么“学”，为什么会“重新学”；**(3)** 你喂给系统的信号够不够、准不准。',
        },
      ],
    },
    // ─────────────────────────────── 2
    {
      id: 'delivery-pipeline',
      title: '一次展示背后：检索 → 预测 → 竞价',
      kind: 'learn',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'you', text: '网上说 Meta 的算法是“黑盒”。那我们到底能知道多少？' },
            { who: 'mentor', text: '比你想的多，也比网上说的少。Meta 在帮助中心和工程博客里公开过整体流程。我们先把**公开说过的**拼起来，再谈哪些是猜测。' },
          ],
        },
        {
          type: 'md',
          md: `### 一次展示机会，按 Meta 公开的说法大致经过三步

| 步骤 | Meta 公开说了什么 | 对你意味着什么 |
|---|---|---|
| **① 检索（Retrieval）** | 多阶段推荐系统的第一步：从**数千万**候选广告中选出**几千条**与这个人相关的候选。2024 年起由 **Andromeda** 承担，Meta 自报模型容量提升约 10,000 倍 [[L05-S15]] [[L05-S19]] | 你的广告先要“进入候选池”。定向（受众）决定谁**有资格**看到你 [[L05-S05]] |
| **② 排序/预测（Ranking）** | 更大、更复杂的排序模型预测这条广告对这个人和广告主的价值 [[L05-S15]]。GEM、Lattice 等模型从广告与自然内容的互动中学习，并承认点击、转化信号**非常稀疏** [[L05-S16]] [[L05-S17]] [[L05-S18]] | 系统在预测：**这个人看到这条广告后，完成你选择的优化事件的概率是多少** |
| **③ 竞价（Auction）** | 胜出者是 **total value** 最高的广告：出价、预估行动率、广告质量三者的组合 [[L05-S05]] | 就是 L04 的公式。其中“预估行动率”就是第②步的预测结果 |

把三步连起来，就是 Meta 帮助中心的一句话：投放系统用**竞价 + 机器学习**决定在哪里、何时、给谁展示广告；机器学习的目标是**最小化你所选优化事件的成本** [[L05-S04]]。

### 那“学习”发生在哪里？

“这个人会不会完成你的优化事件”——这个预测需要数据。Meta 说：**广告每展示一次，相关性预测就更准确一点** [[L05-S04]]。系统从“展示了谁 → 谁完成了你的优化事件”中学习。所以：

- 你选的**优化事件**（L03）= 系统学习的“标准答案”；
- 你回传的**事件数量和质量** = 系统能用来学习的“习题量”。`,
        },
        {
          type: 'callout',
          tone: 'myth',
          title: '分清三种说法：官方披露 / 行业经验 / 猜测',
          md: `Meta **公开了**整体流程、模型名称、自报的提升数字（注意：都是 Meta 自己报告的），以及**部分特征类别**——例如 GEM 文章提到互动历史等序列特征，以及年龄、位置、广告格式、创意表示等非序列特征 [[L05-S16]]；**没有公开**完整的特征集、各特征权重、学习速度，也不会解释某一次展示的具体决策原因。

网上流行的“Andromeda 喜欢 X 个素材”“新账户前两周有流量扶持”“某个时间点发布更容易起量”之类说法，如果找不到官方原文，就只能算**行业经验**或**猜测**。本课程不会编造未公开的算法细节，也希望你养成习惯：**看到一个算法结论，先问“出处是哪里”。**`,
        },
        {
          type: 'widget',
          id: 'disclosed-drill',
          widget: 'ChoiceDrill',
          props: {
            kicker: '辨别练习',
            title: '这句话是 Meta 公开说过的，还是未公开的猜测？',
            sub: '每句选一个判断。判断依据是 2026-12-21 我们读到的 Meta 官方原文。',
            layout: 'chips',
            items: [
              {
                id: 'd1',
                prompt: '“检索阶段会从数千万条候选广告中筛出几千条，再交给排序模型。”',
                options: [
                  { id: 'off', text: '官方披露', correct: true, feedback: 'Engineering at Meta 关于 Andromeda 的文章原话就是这个流程 [[L05-S15]]。' },
                  { id: 'gue', text: '未公开 / 猜测', feedback: '这是 Meta 工程博客公开写过的流程，可以作为事实引用 [[L05-S15]]。' },
                ],
              },
              {
                id: 'd2',
                prompt: '“Andromeda 会优先推送每个 ad set 里素材数量超过 10 个的广告。”',
                options: [
                  { id: 'off', text: '官方披露', feedback: 'Meta 只说过 Andromeda 是为了应对素材数量增长而设计的 [[L05-S15]]，没有说过“素材多就加权”。把设计目标说成排序规则，是典型的过度解读。' },
                  { id: 'gue', text: '未公开 / 猜测', correct: true, feedback: '正确。官方没有披露任何“按素材数量加权”的规则。（“一条广告最多 10 个素材”是另一件事，是广告格式的上限 [[L05-S09]]。）' },
                ],
              },
              {
                id: 'd3',
                prompt: '“竞价的胜出者由出价、预估行动率和广告质量共同决定。”',
                options: [
                  { id: 'off', text: '官方披露', correct: true, feedback: '帮助中心 About ad auctions 原文 [[L05-S05]]，也是 L04 的核心。' },
                  { id: 'gue', text: '未公开 / 猜测', feedback: '这是帮助中心公开写明的 [[L05-S05]]。' },
                ],
              },
              {
                id: 'd4',
                prompt: '“新开的广告账户前两周，Meta 会给一段流量扶持期。”',
                options: [
                  { id: 'off', text: '官方披露', feedback: '我们没有在任何 Meta 官方资料中找到这种说法。' },
                  { id: 'gue', text: '未公开 / 猜测', correct: true, feedback: '正确。没有官方出处的“扶持期”“权重期”都应当视为猜测，不能据此做决策。' },
                ],
              },
              {
                id: 'd5',
                prompt: '“Meta 的排序模型会从用户在广告和自然内容中的互动里学习。”',
                options: [
                  { id: 'off', text: '官方披露', correct: true, feedback: 'GEM 的工程文章写明训练数据包括广告与自然内容中的互动 [[L05-S16]]。' },
                  { id: 'gue', text: '未公开 / 猜测', feedback: '这一点 Meta 工程博客明确写过 [[L05-S16]]。' },
                ],
              },
              {
                id: 'd6',
                prompt: '“退出学习阶段的门槛已经降到 10 个转化。”',
                options: [
                  { id: 'off', text: '官方披露', feedback: '截至 2026-12-21，帮助中心仍写“约 50 个结果 / 最后一次重大编辑后一周” [[L05-S01]]。“降到 25 / 10”只见于第三方文章，而且对方也承认没有官方确认 [[L05-S23]]。' },
                  { id: 'gue', text: '未公开 / 猜测', correct: true, feedback: '正确。这是本课研究中专门核查过的传言：找不到官方原文 [[L05-S23]]。遇到“门槛变了”的消息，先去看帮助中心原文。' },
                ],
              },
            ],
          },
        },
      ],
    },
    // ─────────────────────────────── 3
    {
      id: 'learning-phase',
      title: '学习阶段：系统在“做题”的那一周',
      kind: 'learn',
      blocks: [
        {
          type: 'md',
          md: `### 学习阶段是什么

当你**新建**一个广告或 ad set，或对现有 ad set 做了**重大编辑（significant edit）**，投放系统需要探索“怎样投放这个 ad set 最好”。这段时间叫**学习阶段（learning phase）**，Ads Manager 的 Delivery 列会显示 **Learning** [[L05-S01]]。

- 学习期间：表现**更不稳定**，CPA **通常更高**，这时的结果**不一定代表未来** [[L05-S01]]；成本甚至可能超过你设的 cost per result goal 或 bid cap [[L05-S11]]。
- 退出条件：当 ad set 能稳定投放时退出，Meta 原文是“**通常在最后一次重大编辑后的一周内，获得约 50 个结果**” [[L05-S01]]。这里的“结果”就是你的**优化事件**，而且只计算发生在**你所选归因设置内**的事件 [[L05-S10]]。
- 拿不到这么多时，Delivery 列显示 **Learning limited** [[L05-S02]]。

注意三个细节：
1. **“约” 50，不是精确开关**。Meta 在指标说明里写“我们建议约 50 个，但有些 ad set 会更早稳定” [[L05-S06]]。
2. **计时从“最后一次重大编辑”开始**，不是从开始投放算起。每次重大编辑，计数都会重来。
3. **系统永远在学习**。退出学习阶段只是“够稳定了”，不是“学完了” [[L05-S01]]；Meta 也明确说不要试图完全避开学习阶段——测试新素材本身就需要学习 [[L05-S01]]。`,
        },
        {
          type: 'callout',
          tone: 'info',
          title: '为什么是 ad set 层面？',
          md: '学习阶段是按 **ad set** 计算的：预算（或 Advantage+ campaign budget 分到的部分）、受众、优化事件、版位都在 ad set 这一层设定（L02）。所以“拆多少个 ad set”直接决定了信号被切成几份 [[L05-S08]]。',
        },
        {
          type: 'md',
          md: `### 哪些编辑会让学习重来？（Meta 官方清单 [[L05-S03]]）

| 类别 | 内容 |
|---|---|
| **一定会**重新进入学习 | 任何**定向**改动；任何**广告创意**改动；任何**优化事件**改动；往 ad set **新增广告**；ad set **暂停 7 天或以上**后恢复；**出价策略**改动；修改社会议题/政治广告的免责声明 |
| **视幅度而定** | **预算金额**；bid cap / cost per result goal / ROAS goal 的**数值**；ad set 花费限额。官方例子：预算 $100→$101 不太可能触发，$100→$1000 可能触发 |
| 官方明确说**不会** | Advantage+ campaign budget 在 ad set 之间分配预算；只在某个 ad set 层面做的重大编辑，不会影响同 campaign 的其他 ad set；往 campaign 里新增一个 ad set，不会让其他 ad set 重新学习 |

> 行业经验提醒：资深从业者观察到，标签的行为不总和文档一致（例如新增广告有时没有触发 Learning）[[L05-S21]]。所以**以官方清单为准，以 Last significant edit 列为证**。`,
        },
        {
          type: 'widget',
          id: 'edit-drill',
          widget: 'ChoiceDrill',
          props: {
            kicker: '判断练习',
            title: '这个编辑，会让 ad set 重新进入学习阶段吗？',
            sub: '依据 Meta 的重大编辑清单作答。这些都是代理商上周真实做过的操作。',
            items: [
              {
                id: 'e1',
                prompt: '把 Nova Arm 汽车零部件 ad set 的受众年龄从 25–65 改成 30–60',
                options: [
                  { id: 'yes', text: '一定会：官方列为重大编辑', correct: true, feedback: '“任何定向改动”都是重大编辑，哪怕只改了年龄 [[L05-S03]]。' },
                  { id: 'maybe', text: '视幅度而定', feedback: '“视幅度而定”只适用于预算、出价/成本目标数值、花费限额。定向是“任何改动”都算 [[L05-S03]]。' },
                  { id: 'no', text: '不会', feedback: '定向改动在官方清单上属于一定会触发的类别 [[L05-S03]]。' },
                ],
              },
              {
                id: 'e2',
                prompt: '只改了一条在投广告的标题文案（图片和视频都没动）',
                options: [
                  { id: 'yes', text: '一定会：官方列为重大编辑', correct: true, feedback: '“任何广告创意改动”都算 [[L05-S03]]。如果想测新标题，更好的做法是在测试计划里一次性准备好，而不是边跑边改。' },
                  { id: 'maybe', text: '视幅度而定', feedback: '创意改动没有“幅度”之分，官方写的是“any change to ad creative” [[L05-S03]]。' },
                  { id: 'no', text: '不会', feedback: '很多人以为“只是改个字”无所谓，但官方明确列入重大编辑 [[L05-S03]]。' },
                ],
              },
              {
                id: 'e3',
                prompt: '日预算从 $200 调到 $210',
                options: [
                  { id: 'yes', text: '一定会：官方列为重大编辑', feedback: '预算属于“视幅度而定”的类别，不是一改就触发 [[L05-S03]]。' },
                  { id: 'maybe', text: '视幅度而定（这么小的调整不太可能触发）', correct: true, feedback: '官方的例子：$100→$101 不太可能触发，$100→$1000 可能触发 [[L05-S03]]。Meta 没有公布具体的百分比界线，网上流传的“20%”属于行业经验。' },
                  { id: 'no', text: '不会', feedback: '不能说“不会”——预算改动在大到一定幅度时可能触发 [[L05-S03]]。' },
                ],
              },
              {
                id: 'e4',
                prompt: '往电子装配 ad set 里新增一条视频广告',
                options: [
                  { id: 'yes', text: '一定会：官方列为重大编辑', correct: true, feedback: '“A new ad added to your ad set”在官方清单上 [[L05-S03]]。（有从业者观察到不一定触发 [[L05-S21]]，但规划时应按官方清单预期。）' },
                  { id: 'maybe', text: '视幅度而定', feedback: '新增广告不在“视幅度”类别中 [[L05-S03]]。' },
                  { id: 'no', text: '不会', feedback: '新增广告需要系统重新学习如何在广告之间分配展示，官方列为重大编辑 [[L05-S03]]。' },
                ],
              },
              {
                id: 'e5',
                prompt: '使用 Advantage+ campaign budget 的 campaign 里，系统把更多预算分给了食品包装 ad set',
                options: [
                  { id: 'yes', text: '一定会：官方列为重大编辑', feedback: '这是系统自动分配预算，不是你的编辑。官方 FAQ 明确说不会因此重新学习 [[L05-S03]]。' },
                  { id: 'maybe', text: '视幅度而定', feedback: '官方 FAQ 的答案很明确：不会 [[L05-S03]]。' },
                  { id: 'no', text: '不会', correct: true, feedback: '“ad sets within the campaign won’t reenter the learning phase as budget is distributed” [[L05-S03]]。' },
                ],
              },
              {
                id: 'e6',
                prompt: '圣诞假期把 ad set 暂停了 10 天，然后恢复',
                options: [
                  { id: 'yes', text: '一定会：官方列为重大编辑', correct: true, feedback: '暂停 7 天或以上，恢复后会重新进入学习阶段 [[L05-S03]]。如果业务确实停摆，这是可以接受的代价——提前告诉老板“恢复后第一周会不稳定”。' },
                  { id: 'maybe', text: '视幅度而定', feedback: '官方给出了明确的界线：7 天或以上 [[L05-S03]]。' },
                  { id: 'no', text: '不会', feedback: '10 天超过了官方的 7 天界线 [[L05-S03]]。' },
                ],
              },
              {
                id: 'e7',
                prompt: '把优化事件从“预约演示”改成“合格线索（SQL）”',
                options: [
                  { id: 'yes', text: '一定会：官方列为重大编辑', correct: true, feedback: '改优化事件 = 换了“标准答案”，系统之前学到的东西不再直接适用 [[L05-S03]]。而且 SQL 更少见，可能直接导致 Learning limited（下一步模拟）。' },
                  { id: 'maybe', text: '视幅度而定', feedback: '“任何优化事件改动”都算 [[L05-S03]]。' },
                  { id: 'no', text: '不会', feedback: '这是最“重”的一种编辑：系统要学的目标都变了 [[L05-S03]]。' },
                ],
              },
            ],
          },
        },
        {
          type: 'check',
          id: 'lp-check',
          mode: 'check',
          prompt: '一个 ad set 3 天前做了最后一次重大编辑，此后已经拿到 22 个优化事件，Delivery 列显示 Learning。老板问：“现在是不是该改点什么？” 最合理的回答是？',
          options: [
            { id: 'a', text: '是，3 天还没出学习期，说明设置有问题', feedback: '3 天 22 个事件，按这个速度一周能到 50 左右——它正在正常学习。此时编辑反而会让计数重来 [[L05-S01]]。' },
            { id: 'b', text: '先不改。按目前的速度有望在一周内接近约 50 个；学习期表现本来就不稳定，改了会让学习重来', correct: true, feedback: '正确。官方建议“学习期内先别改”，并强调学习期结果不一定代表未来 [[L05-S01]]；评估至少看一个完整周 [[L05-S11]]。' },
            { id: 'c', text: '把预算翻 5 倍，让它更快出学习期', feedback: '大幅改预算本身就可能是重大编辑，反而可能让学习重来 [[L05-S03]]。' },
          ],
          explain: '学习阶段的核心纪律：**给系统一个完整的观察窗口**，把修改攒起来一次做完，而不是每天零敲碎打。',
        },
      ],
    },
    // ─────────────────────────────── 4
    {
      id: 'signal-sim',
      title: '模拟：Nova Arm 的信号够不够？',
      kind: 'explore',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'mentor', text: '先别管代理商改了什么。我们算一笔更基础的账：就算一个字都不改，Nova Arm 的每个 ad set 一周能拿到几个优化事件？' },
            { who: 'you', text: '$1,500 一周，$120 一个预约，分 3 个 ad set……我先拖一拖滑块看看。' },
          ],
        },
        {
          type: 'widget',
          id: 'signal-sim-learning',
          widget: 'SignalSim',
          props: { mode: 'learning', threshold: 50, windowDays: 7, defaultBudget: 1500, defaultCpa: 120, defaultAdSets: 3 },
        },
        {
          type: 'md',
          md: `### 你刚才发现的三个杠杆

在这个教学模型里，每个 ad set 每周的事件数 ≈ **预算 ÷ 单个事件成本 ÷ ad set 数量**。所以只有三个方向：

| 杠杆 | Nova Arm 需要做到 | 现实代价 |
|---|---|---|
| **加预算** | 3 个 ad set 都到 50：约 $18,000/周；合并成 1 个也要约 $6,000/周 | 预算是老板定的；加预算通常还会推高边际成本（Lesson 25） |
| **合并 ad set** | 即使只留 1 个，$1,500 ÷ $120 ≈ 12.5 个/周，仍然不够 | 失去按行业分开的投放数据。breakdowns 提供年龄、性别、国家/地区等人口与地理维度（以及版位）[[L05-S08]]，但**没有“行业”**——行业表现要改由表单字段 + CRM 统计 |
| **换更“浅”的事件** | 1 个 ad set 时，事件成本需 ≤ $30 | 事件越浅，越可能学到“会点但不会买”的人（下一步讨论） |

这正是 Meta 官方给出的 Learning limited 修复思路的数学原因：**合并、加预算、换更常发生的事件、扩大受众** [[L05-S02]]。`,
        },
        {
          type: 'callout',
          tone: 'assumption',
          title: '这个模拟器没告诉你的事',
          md: '模型假设预算平均分配、单个事件成本固定。现实中 Advantage+ campaign budget 会把预算偏向表现更好的 ad set（Lesson 06），单个事件成本会随预算和受众变化。模型只用于建立“信号被切成几份”的直觉，不用于预测真实数字。',
        },
        {
          type: 'reveal',
          id: 'sim-reflect',
          prompt: '用一句话写下：对 Nova Arm 来说，哪个杠杆**最现实**？为什么？',
          placeholder: '例如：我会先……，因为……，代价是……',
          answerMd: `参考思路（不是唯一答案）：

> **先合并，再看业务结果决定要不要换事件。** 3 个行业 ad set 合并成 1 个，在表单中加“行业”字段、由 CRM 统计行业差异（这是取舍：Ads Manager 里不再有按行业分开的投放数据）。合并后每周约 12 个预约，仍低于约 50 的参考量；如果每个 SQL 的成本已经达标，可以继续观察；如果不达标，再考虑一个更常发生、又和成交相关的事件（如“提交询价表单”），或者等预算提升。

单靠加预算到 $6,000+/周，对一个刚起步的 ToB 线索项目通常不现实；单靠合并也不够。**没有完美解，只有取舍**——下一步专门讨论 ToB 的取舍。`,
        },
      ],
    },
    // ─────────────────────────────── 5
    {
      id: 'learning-limited',
      title: 'Learning limited：诊断与修复',
      kind: 'learn',
      blocks: [
        {
          type: 'md',
          md: `### Learning limited 是什么

当一个 ad set **不太可能**在最后一次重大编辑后一周内拿到约 50 个优化事件时，Delivery 列显示 **Learning limited** [[L05-S02]]。

Meta 特别说明：**Learning limited 不是惩罚**。它是一个提示：在当前设置下，预算没有被有效使用，系统没法很好地优化 [[L05-S02]]。

### 官方列出的原因 → 对应修复 [[L05-S02]]

| 原因 | 修复方向 | 补充说明 |
|---|---|---|
| ad set / campaign 太多，相互重叠（auction overlap） | **合并 ad set 和 campaign** | 年龄、性别、国家/地区、版位等维度可以用 breakdowns 代替拆分 [[L05-S08]]；兴趣、行业等维度没有对应的 breakdowns，合并后这部分数据会丢失，这是要接受的取舍 |
| 受众太小 | **扩大受众** | 受众越大，完成优化事件的机会越多 |
| 预算太低 | **提高预算** | 使用“现实的预算”，并避免频繁改预算 [[L05-S01]] |
| 出价或成本控制太低 | **提高出价或成本控制** | 悬停 Learning limited 状态时会有提示 |
| 优化事件太少见 | **换一个更常发生的事件**（官方例子：purchase → add to cart） | 也可以先优化 landing page views 积累流量 [[L05-S10]] |
| 同时跑太多广告 | **减少广告数量**，在一条广告里放多个素材（最多 10 个） | [[L05-S09]] |

拿到足够的事件后，状态会从 Learning limited 变成 **Active** [[L05-S02]]。`,
        },
        {
          type: 'check',
          id: 'll-check',
          mode: 'check',
          prompt: 'Nova Pal 的预购 campaign：6 个 ad set 按兴趣拆分（科技爱好者 / 桌面玩具 / 智能家居 / AI / 游戏 / 极客礼物），优化 Purchase，全部显示 Learning limited。悬停提示没有提到出价问题。**第一步**最该做什么？',
          options: [
            { id: 'a', text: '把 6 个兴趣合并到 1–2 个 ad set，接受“按兴趣看数据”的能力会丢失（breakdowns 没有兴趣维度），改用年龄、版位等 breakdowns 和购买成本来评估', correct: true, feedback: '受众被切成 6 份是最明显、成本最低的问题。Meta 用几乎一样的例子（狗 / 狗玩具 / 狗项圈）说明合并能更快拿到结果 [[L05-S08]]。代价是不再能比较各兴趣的表现——要想清楚这份数据对决策有多重要。合并后再看购买成本，决定是否还需要换事件或加预算。' },
            { id: 'b', text: '每个 ad set 再多加 3 条新广告，给系统更多选择', feedback: '新增广告是重大编辑，会让学习重来 [[L05-S03]]；广告太多还会让每条广告的学习更少 [[L05-S09]]。' },
            { id: 'c', text: '把 6 个 ad set 都删掉重建，换个账户重新开始', feedback: '重建 = 所有学习从零开始，而结构问题（拆得太碎）依然存在。' },
            { id: 'd', text: '什么都不做，Learning limited 只是个标签', feedback: '它确实不是惩罚 [[L05-S02]]，但它在提示“预算没有被有效使用”。这里有一个明确、低成本的结构问题，值得处理。' },
          ],
          explain: '诊断顺序建议：**先看结构（是否拆得太碎）→ 再看事件（是否太少见）→ 再看预算和出价控制。** 前两项通常不花额外的钱。',
        },
      ],
    },
    // ─────────────────────────────── 6
    {
      id: 'tob-proxy',
      title: 'ToB 现实：Nova Arm 可能永远拿不到每周 50 个 SQL',
      kind: 'case',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'sales', text: '我只关心合格线索。官网预约里一半是学生和同行，你们优化“预约”有什么用？直接优化 SQL 不行吗？' },
            { who: 'mentor', text: '销售说得对一半：信号的**质量**很重要。但一个每周只有 5 个 SQL 的事件，离约 50 的参考量很远，ad set 大概率会长期显示 Learning limited——这不等于没效果，只是系统可用来校准的信号很少、结果波动更大。这是 ToB 投放最核心的取舍——**信号数量 vs 信号质量**，最终要用业务结果（每个 SQL 的成本与质量）来裁决。' },
          ],
        },
        {
          type: 'check',
          id: 'tob-predict',
          mode: 'predict',
          prompt: 'Nova Arm 现在每月约 60 条官网预约、每周约 5 个 SQL、预算 $1,500/周。先猜一猜：哪种做法**最可能**让系统既能学习、又不至于完全偏离“合格客户”？',
          options: [
            { id: 'a', text: '在没有任何对比数据的情况下，直接把优化事件设为 SQL', feedback: '方向（质量）对，也不是不能试——但每周约 5 个远低于约 50 的参考值，大概率长期 Learning limited [[L05-S02]]，波动会很大。更稳妥的是先用一个更常发生的事件跑起来，再用 SQL 成本对比决定是否换。' },
            { id: 'b', text: '优化“预约演示”这类较常发生的事件，同时把 CRM 的 SQL 结果回传、在报表中跟踪“每个 SQL 的成本”，用来判断质量', correct: true, feedback: '这是“代理事件（proxy event）”思路：用一个足够频繁、又和成交相关的事件喂给系统学习 [[L05-S10]]，同时用下游数据（CRM）监控质量。代价是系统学的仍然是“预约”，需要持续检查质量。' },
            { id: 'c', text: '优化 link clicks，量最大', feedback: '量够了，但点击和“合格的工厂采购负责人”关系太弱，系统会学会找“爱点击的人” [[L05-S07]]。' },
            { id: 'd', text: '马上切换到 Maximize number of qualified leads（旧称 Conversion Leads）优化官网预约', feedback: '方向对，但有一个**兼容条件**：它目前只兼容 Lead Ads（Instant Forms），而 Nova Arm 的线索来自官网表单；此外还需要先搭好 CRM 回传 [[L05-S14]]。（每月约 200 条线索等是 Meta 的“是否适合”建议，不是唯一判断标准。）' },
          ],
          explain: '对低转化量业务，问题不是“哪个事件最有价值”，而是“**在信号量足够的事件里，哪个离价值最近**”——最后再用每个 SQL 的成本来验证这个选择。',
        },
        {
          type: 'md',
          md: `### 优化事件阶梯：越往下越接近价值，也越少见

| 事件 | Nova Arm 每周大约 | 系统能学吗 | 风险 |
|---|---|---|---|
| Landing page views | 数百 | 容易 | 学到“会打开网页的人”，离采购很远 |
| 下载产品手册 / 提交询价表单 | 数十 | 有可能（需要合并 ad set） | 有学生、竞品混入，需要 CRM 监控质量 |
| 预约演示 | 约 12–15 | 偏少，可能 Learning limited | 质量较好，但数量不足、波动大 |
| SQL / 商机 | 约 5 | 远低于参考量，大概率长期 Learning limited | 最接近价值；能否用要看实际 SQL 成本，而不是看标签 |

### Learning limited ≠ 必须换事件

“约 50”是参考量，不是及格线 [[L05-S06]]；Learning limited 也“不是惩罚” [[L05-S02]]。所以决策分支是：

- ad set 虽显示 Learning limited，但**每个 SQL 的成本和线索质量稳定达标** → 可以**继续跑、继续观察**，不必为了摆脱标签而改动（改优化事件本身就是重大编辑 [[L05-S03]]）。
- 成本或质量不达标，且事件量明显不足 → 才考虑合并、加预算，或换一个更常发生的事件；换完要用同样的业务指标（每个 SQL 成本）验证，而不是只看“退出了学习阶段”。

### 官方的“质量升级路径”

如果用 Lead Ads（Instant Forms）获客，并把 CRM 中的下游阶段（如 SQL）通过 Conversions API 回传，可以使用 **Maximize number of qualified leads**（旧称 **Conversion Leads**，见 Lesson 03）优化，让系统学习“哪些线索更可能转化” [[L05-S14]]。分清三类条件：

| 类型 | 内容 |
|---|---|
| **兼容条件**（文档写明） | 目前只兼容 Lead Ads（Instant Forms）；需要 CRM 通过 Conversions API 回传线索阶段 |
| **适配建议**（“是否适合”的 guidelines） | 每月约 200 条以上线索、每天上传、目标阶段在线索生成后 28 天内发生、阶段转化率约 1%–40%；约 3–4 周见效 |
| **实际可用性** | 以你的 Ads Manager 中是否出现该选项、Events Manager 中 CRM 数据是否通过校验为准 |

不满足适配建议不代表“不能用”，而是效果可能不稳定，需要更谨慎地测试 [[L05-S14]]。

> **合理推断**：Meta 公开说过它的中心模型能把在数据丰富任务上学到的东西迁移到数据稀疏的转化任务 [[L05-S17]]，这可能让低量 ad set 的冷启动没那么糟。但 Meta **没有**说“单个 ad set 不需要自己的信号”——帮助中心依然建议约 50 个 [[L05-S01]]。不要用工程博客去推翻帮助中心的操作建议。`,
        },
        {
          type: 'reveal',
          id: 'tob-plan',
          prompt: '为 Nova Arm 写一个 3 个月的“信号升级计划”：现在优化什么事件？什么条件下升级到下一级？用什么数据检查质量？',
          placeholder: '第 1 个月：……；升级条件：……；质量检查：……',
          answerMd: `参考思路（不是唯一答案）：

- **第 1 个月**：把 3 个行业 ad set 合并为 1 个，在表单里加“所属行业”字段，行业表现改由 CRM 统计（标准 breakdowns 没有“行业”维度）；优化“提交询价/预约”这类较常发生的事件。用 CRM 跟踪每个 SQL 的成本、线索合格率。
- **第 2 个月**：在官网表单之外测试 **Instant Forms**，把 Meta Lead ID 存进 CRM，搭好 CRM → Conversions API 回传 [[L05-S14]]。
- **升级判断**：CRM 数据通过校验、Ads Manager 中出现 **Maximize number of qualified leads**（旧称 Conversion Leads）后，参考 Meta 的适配建议（每月约 200 条线索、28 天内、1%–40%）评估把握大小，再小规模测试。
- **换不换事件，看业务结果**：如果某个 ad set 显示 Learning limited，但每个 SQL 成本和质量稳定达标，就继续观察；只有业务指标不达标时，才调整事件或结构。
- **质量护栏**：每周看“每个 SQL 的成本”，而不仅是“每条线索的成本”；如果线索变便宜但 SQL 变少，说明系统在学“爱填表的人”。

关键取舍：**先让系统有足够信号，再逐步往价值方向拉；裁判始终是业务结果，而不是 Delivery 列的标签。**`,
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'Nova Pal（ToC）的同一道题',
          md: '预购（Purchase）早期量少时，可以先优化邮箱订阅或 Add to cart 这类更常发生的事件，积累信号与受众（官方的例子正是从 purchase 换到 add to cart [[L05-S02]]）。等预购量上来，再把优化事件换回 Purchase——记住：换优化事件是重大编辑，要提前安排在一个合适的时间点 [[L05-S03]]。',
        },
      ],
    },
    // ─────────────────────────────── 7
    {
      id: 'signal-quality',
      title: '信号质量：系统学的“标准答案”对不对',
      kind: 'learn',
      blocks: [
        {
          type: 'md',
          md: `信号够多还不够，还要**准**。系统最小化的是“你的优化事件”的成本 [[L05-S04]]——如果事件本身记录错了，系统会非常努力地优化一个错误的目标。

### 三类常见的“信号质量”问题

1. **事件定义错了**：例如“Lead”事件在表单**页面加载**时就触发，而不是**提交成功**时。系统会学会找“打开表单页的人”。
2. **事件匹配不上人**：Meta 需要把事件匹配到 Meta 账户，才能把转化归因到广告、并把广告投给更可能转化的人。这个匹配程度可以用 **Event Match Quality（EMQ）** 衡量：0–10 分，基于随事件发送的客户信息质量和匹配比例，使用最近 48 小时的数据；Email、Click ID 是高优先级参数 [[L05-S13]]。注意处理方式不同：邮箱需 SHA-256 哈希，Click ID（fbc）不得哈希 [[L05-S25]]。
3. **事件不在归因窗口内**：只有发生在你所选归因设置内的转化，才计入学习需要的“约 50” [[L05-S10]]。ToB 决策周期长，很多成交发生在窗口之外。

Chapter 04 会完整讲 Pixel、Conversions API 和 EMQ；这里你只需要记住：**信号 = 数量 × 质量，两者都会决定系统学到什么。**`,
        },
        {
          type: 'check',
          id: 'quality-check',
          mode: 'check',
          prompt: 'Nova Pal 的开发同事说：“我们的邮箱订阅事件现在 EMQ 只有 3.8。” 下面哪项**最有可能**直接改善 EMQ？',
          options: [
            { id: 'a', text: '在通过 Conversions API 发送的订阅事件中，附上 SHA-256 哈希后的邮箱（em），以及原样（不哈希）的 Click ID（fbc）——在合规、获得同意的前提下', correct: true, feedback: '正确。Email 和 Click ID 是官方列出的高优先级参数 [[L05-S13]]。注意两者处理方式不同：邮箱等联系信息必须先规范化再做 SHA-256 哈希；fbc（来自 _fbc cookie 或 fbclid）**不得哈希** [[L05-S25]]。同时要确保有合法权利与必要同意。' },
            { id: 'b', text: '把订阅 ad set 的预算翻倍', feedback: '预算影响事件数量，不影响每个事件能否匹配到人。EMQ 是关于“匹配质量”的 [[L05-S13]]。' },
            { id: 'c', text: '把订阅事件改名为 Purchase，让系统更重视它', feedback: '这会污染信号：系统会以为订阅就是购买。事件定义必须真实。' },
            { id: 'd', text: '多加几条广告素材', feedback: '素材影响预估行动率和广告质量（L04），但与事件匹配质量无关。' },
          ],
          explain: '数量问题用结构与事件选择解决；质量问题用正确的事件定义和更好的客户信息匹配解决。两者别混淆。',
        },
      ],
    },
    // ─────────────────────────────── 8
    {
      id: 'troubleshoot',
      title: '读编辑日志：找出不稳定的真正原因',
      kind: 'explore',
      blocks: [
        {
          type: 'md',
          md: `真实工作中，你不会只听代理商的口头汇报。Ads Manager 的 **Activity history** 会记录每个 campaign、ad set、ad 的所有更改：**谁、改了什么、什么时候改的**，并可按预算、出价、定向、广告、运行状态等筛选 [[L05-S12]]。配合 **Last significant edit**、**Optimization events**、**Results** 三列 [[L05-S01]] [[L05-S02]]，你就能做“只读诊断”。

下面三个案例都来自 Nova Robotics。`,
        },
        {
          type: 'widget',
          id: 'edit-log-troubleshooter',
          widget: 'Troubleshooter',
          props: {
            cases: [
              {
                id: 'c-tweaks',
                title: '案例 1 · Nova Arm：一周五次“优化”',
                symptom: 'Activity history（Nova Arm · 汽车零部件 ad set）：周一 Budget $70→$100/天（代理商）；周二 Ad 标题修改 ×2（代理商）；周三 Targeting 年龄 25–65→30–60（代理商）；周四 新增 Ad「工厂实拍视频」（代理商）；周五 Optimization event 预约演示→SQL（代理商）。Delivery：Learning。本周 Results：6。',
                stages: [
                  {
                    q: '对照重大编辑清单，这一周至少有几天发生了**一定会**重置学习的编辑？',
                    options: [
                      { id: 'a', text: '1 天（只有周五改优化事件）', feedback: '周二改创意、周三改定向、周四新增广告也都是“一定会”的类别 [[L05-S03]]。' },
                      { id: 'b', text: '至少 4 天（周二、三、四、五），周一的加预算视幅度可能也算', correct: true, feedback: '正确。创意、定向、新增广告、优化事件都是一定会触发的重大编辑；预算 +43% 属于“视幅度而定” [[L05-S03]]。所以“最后一次重大编辑后的一周”几乎每天都在重新计时。' },
                      { id: 'c', text: '0 天，这些都是正常优化', feedback: '“正常优化”和“重大编辑”不冲突——它们正是官方清单上的内容 [[L05-S03]]。' },
                    ],
                  },
                  {
                    q: '你要给代理商一条新的工作规则。哪条最合适？',
                    options: [
                      { id: 'a', text: '禁止任何修改，直到 ad set 退出学习阶段', feedback: '太绝对。Meta 也说测试新素材和策略是必要的，不应完全避开学习阶段 [[L05-S01]]。而且这个 ad set 的事件量可能永远到不了约 50。' },
                      { id: 'b', text: '修改集中在每周固定的一天一次性完成，每次写明假设；改之前先看是否已满一个完整观察周；同时先解决结构（合并）与事件选择的问题', correct: true, feedback: '把零碎修改变成“有假设、有节奏”的批量修改，既保留测试，又给系统完整的学习窗口 [[L05-S01]] [[L05-S11]]。结构与事件问题不解决，再好的纪律也出不了学习期。' },
                      { id: 'c', text: '每天改得更小一点，就不会触发学习', feedback: '定向、创意、新增广告、优化事件的改动“再小”也算重大编辑 [[L05-S03]]。' },
                    ],
                  },
                ],
                lesson: '先读 Activity history 和 Last significant edit，再评价结果。频繁的重大编辑 = 系统永远在做第一天的题。',
              },
              {
                id: 'c-fragmented',
                title: '案例 2 · Nova Pal：6 个 ad set 全部 Learning limited',
                symptom: 'Nova Pal 预购 campaign，优化 Purchase，每周预算 $3,000 平均分给 6 个兴趣 ad set；每次 Purchase 约 $90。Activity history 显示过去 3 周没有任何修改。6 个 ad set 都显示 Learning limited。',
                stages: [
                  {
                    q: '过去 3 周没人改动，为什么还是 Learning limited？',
                    options: [
                      { id: 'a', text: '事件量不够：$3,000 ÷ $90 ≈ 33 个/周，再分成 6 份，每个 ad set 只有 5–6 个', correct: true, feedback: '正确。Learning limited 不一定是“改太多”，也可能是“结构把信号切得太碎 + 事件太少见” [[L05-S02]] [[L05-S08]]。' },
                      { id: 'b', text: 'Meta 在限制新品牌的流量', feedback: '没有官方依据。Learning limited 的官方原因清单里没有这一条 [[L05-S02]]。' },
                      { id: 'c', text: '3 周没修改，系统“睡着了”，需要改点东西唤醒', feedback: '系统一直在学习 [[L05-S01]]；“唤醒”是没有依据的说法。' },
                    ],
                  },
                  {
                    q: '在不加预算的前提下，哪个组合最有可能让 ad set 获得足够的信号？',
                    options: [
                      { id: 'a', text: '合并成 1 个 ad set（约 33 个 Purchase/周），观察一周购买成本；如果仍不达标，再考虑先优化 Add to cart，并用购买成本验证', correct: true, feedback: '合并让信号集中；33 个仍低于约 50，但如果购买成本已达标就不必急着换事件。只有业务结果不达标时，再配合更常发生的事件 [[L05-S02]] [[L05-S10]]。换事件是重大编辑，安排在合适的时间点做 [[L05-S03]]。' },
                      { id: 'b', text: '再拆出 6 个按年龄分的 ad set，测得更细', feedback: '方向反了：信号会被切成 12 份 [[L05-S08]]。要细分数据，用 breakdowns。' },
                      { id: 'c', text: '把 cost per result goal 设得更低，逼系统找更便宜的购买', feedback: '出价/成本控制过低本身就是 Learning limited 的原因之一 [[L05-S02]]。' },
                    ],
                  },
                ],
                lesson: 'Learning limited 有两种来源：**改得太勤**和**信号太薄**。先看 Activity history 排除第一种，再用“预算 ÷ 事件成本 ÷ ad set 数”估算第二种。',
              },
              {
                id: 'c-early-panic',
                title: '案例 3 · 学习期第 2 天，老板要关掉',
                symptom: '新的 Nova Pal 邮箱订阅 ad set 上线第 2 天，CPA $4.80，比设定的 cost per result goal $3 高 60%；已获得 18 个订阅。Delivery：Learning。老板：“太贵了，今天就关掉。”',
                stages: [
                  {
                    q: '你怎么解读这个数据？',
                    options: [
                      { id: 'a', text: '学习期 CPA 通常更高，成本也可能超过 cost goal；第 2 天就有 18 个事件，节奏良好，需要至少看满一周再下结论', correct: true, feedback: '官方明确：学习期 CPA 通常更高、结果不代表未来 [[L05-S01]]；学习期成本可能超过 cost per result goal [[L05-S11]]。' },
                      { id: 'b', text: 'CPA 超过目标，说明广告不行，应该关掉', feedback: '用学习期第 2 天的数据下结论，等于在系统刚开始做题时就判卷 [[L05-S01]]。' },
                      { id: 'c', text: '马上把 cost goal 改成 $5，这样就“达标”了', feedback: '改 cost goal 数值可能触发重新学习 [[L05-S03]]，而且这只是改了尺子，没有改善结果。' },
                    ],
                  },
                ],
                lesson: '学习期的高成本是“学费”。先设定观察窗口（至少一周）和止损线，再和老板对齐预期——最好在上线前就讲清楚。',
              },
            ],
          },
        },
      ],
    },
    // ─────────────────────────────── 9
    {
      id: 'wrap',
      title: 'Chapter 01 收官：Meta 为什么把这条广告推给了这个人？',
      kind: 'wrap',
      blocks: [
        {
          type: 'dialogue',
          lines: [
            { who: 'boss', text: '我昨天刷 Instagram，刷到了我们自己的 Nova Pal 广告。Meta 为什么会推给我？是代理商选了我吗？' },
            { who: 'mentor', text: '这是检验整个 Chapter 01 的好问题。把 L01 到 L05 串起来，用你自己的话回答老板。' },
          ],
        },
        {
          type: 'reveal',
          id: 'chapter-answer',
          prompt: '用 4–6 句话回答：“Meta 为什么把这条广告推给了这个人？” 要用上：账户与资产、结构、优化事件、竞价、学习与信号。',
          placeholder: '首先，这条广告能投出来是因为……；你有资格看到它，是因为……；在那一刻，系统预测……；它赢了竞价是因为……；系统之所以会这样预测，是因为……',
          answerMd: `一个好的回答大致是：

> 1. **能投出来**：广告属于我们公司业务组合下的广告账户，用的是我们的 Page/IG 身份和 dataset（L01）。
> 2. **有资格看到**：你在这个 ad set 的受众范围内，版位包含 Instagram（L02 结构：受众、预算、版位都在 ad set 层设定）。
> 3. **系统在预测什么**：我们选的优化事件（例如“邮箱订阅”，L03）定义了系统要预测的行动。按 Meta 公开的流程，展示机会到来时，系统先从数千万广告里检索出几千条候选，再用排序模型估计每条广告的价值（包括完成该事件的可能性）[[L05-S15]]。
> 4. **为什么赢**：我们的广告在那次竞价中 total value 最高——出价、预估行动率和广告质量的组合（L04）[[L05-S05]]。
> 5. **预测从哪里来**：总体上，系统从过去“展示给谁 → 谁完成了事件”的信号中学习 [[L05-S04]]。信号越多、越准，预测通常越稳定；频繁的重大编辑会让 ad set 的学习重来 [[L05-S03]]。
>
> 所以更准确的说法是：**不是代理商“选了你”。你符合这条广告的投放资格；在那次展示机会里，系统综合了对你的行动预测、我们的出价和广告质量，选择了展示它。** 至于具体是哪些信号让系统这样预测，Meta 不会对单次展示给出解释——**仅凭一次展示，我们无法确定具体原因**，也不能推断“系统认定你会订阅”。

检查你的回答是否：① 区分了“资格”（定向）和“胜出”（竞价）；② 提到了优化事件是系统学习的目标；③ 没有把一次展示说成确定的个体因果结论，也没有声称知道 Meta 未公开的算法细节。`,
        },
        {
          type: 'reveal',
          id: 'reply-agency',
          prompt: '最后，给代理商写一条 3–4 句的新“优化规则”，回应本课开头的问题。',
          placeholder: '从下周起：……',
          answerMd: `参考：

> 从下周起：① 先把 Nova Arm 的 3 个行业 ad set 合并为 1 个，表单加“行业”字段，行业差异由 CRM 统计（Ads Manager 没有行业 breakdown）；② 优化较常发生的“询价/预约”类事件，以 CRM 的每个 SQL 成本作为最终评判——即使显示 Learning limited，只要 SQL 成本和质量达标就继续观察；③ 所有重大编辑（定向、创意、新增广告、优化事件、出价策略、大幅改预算）集中在每周固定一天，写明假设，改之前先看 Activity history 和 Last significant edit；④ 学习期内不以单日 CPA 做决策，至少观察一个完整周。`,
        },
        {
          type: 'callout',
          tone: 'info',
          title: '接下来',
          md: '去做**实操练习**（在 Ads Manager 中只读查看学习状态与编辑历史），然后参加**课后考核**。这是 Chapter 01 的最后一课——完成后，你已经能解释 Meta 投放的底层机制。Chapter 02 将开始动手搭建账户。',
        },
      ],
    },
  ],

  practice: {
    title: '只读诊断：你的 ad set 在学习吗？谁在改它？',
    intro: `用真实后台把本课概念“对号入座”。你会得到一份**学习状态诊断表**：每个 ad set 处于什么状态、最后一次重大编辑是什么时候、事件够不够、最近谁改过什么。

全部任务都是**只读观察**。添加报表列只改变你自己的视图，不会改动广告；除此之外，不要点击任何会改变广告的按钮。`,
    safety: [
      '**只看不改**：不要编辑、发布、暂停、恢复、复制或删除任何 campaign、ad set 或 ad。',
      '不要修改预算、出价、优化事件、受众或创意——哪怕只是“顺手改一下”，也可能让 ad set 重新进入学习阶段。',
      '不要接受 Ads Manager 或 opportunity score 中的任何“一键应用”建议（例如自动合并 ad set）。',
      '在 Events Manager 中只查看，不要修改事件设置、不要创建或删除 dataset。',
      '如果没有权限查看某些页面，记录“无权限”即可。',
    ],
    tasks: [
      {
        id: 'delivery-status',
        title: '读 Delivery 列：哪些 ad set 在学习？',
        where: 'Ads Manager → **Ad sets** 标签 → **Delivery** 列',
        steps: [
          '在 Ad sets 视图中，查看每个在投 ad set 的 Delivery 状态：Active / Learning / Learning limited / 其他。',
          '把鼠标悬停在 Learning limited 状态上，看是否有关于出价或成本控制过低的提示（只看）。',
        ],
        record: 'ad set 名称 | Delivery 状态 | 悬停提示（如有）',
      },
      {
        id: 'columns',
        title: '加上三列：Last significant edit / Optimization events / Results',
        where: 'Ads Manager → Columns → **Customize columns**',
        steps: [
          '在自定义列中勾选 **Last significant edit**、**Optimization events**、**Results**，点击 Apply（只影响你的视图）。',
          '**先核对日期口径**：把报表日期范围设为“最后一次重大编辑之后至今”（只改视图），否则 Optimization events 会把编辑前的事件也算进去。',
          '**再核对归因设置**：在 ad set 的 Attribution setting（或报表的归因比较列）确认当前口径，只有在该归因设置内的事件才计入学习所需的约 50 [[L05-S10]]。',
          '记录：最后一次重大编辑距今几天？此后获得了多少优化事件？',
          '如果已过 ≥ 2 个完整天，可用“事件数 ÷ 已过天数 × 7”做**粗估**并标注“粗估”；如果编辑发生在当天或昨天，**不做外推**，只记录现有数字。',
        ],
        record: 'ad set | 最后一次重大编辑日期 | 报表日期范围 | 归因设置 | 此后优化事件数 | 粗估一周事件数（注明“粗估”或“不外推”）| 是否接近约 50',
      },
      {
        id: 'activity-history',
        title: '读 Activity history：最近谁改了什么？',
        where: 'Ads Manager → 选中一个 ad set → 右侧 **Activity history**',
        steps: [
          '筛选最近 14 天，按 Activity types（Budget、Bid、Targeting、Ads、Run status 等）查看修改记录。',
          '对照重大编辑清单，标出哪些属于“一定会”、哪些属于“视幅度而定”。',
          '看 Changed by：是人、自动规则，还是 Meta？',
        ],
        record: '日期 | 修改内容 | 修改者 | 属于哪类编辑 | 我的判断（这次修改是否必要）',
      },
      {
        id: 'emq-peek',
        title: '（选做）看一眼事件匹配质量',
        where: 'Events Manager → Datasets → 选择 dataset → 事件概览',
        steps: [
          '找到你的主要优化事件，查看是否显示 Event Match Quality 分数（仅限通过 Conversions API 发送的网站事件）。',
          '只记录分数和 Meta 给出的建议，不做任何修改。',
        ],
        record: '事件名称 | EMQ 分数（或“未显示”）| Meta 的建议',
      },
    ],
    fallback: `**没有后台权限？做这份“纸面诊断”。** 下面是 Nova Arm 某 ad set 的状态与 Activity history，写出你的诊断和建议（写在笔记中）：

> Delivery：Learning limited。Last significant edit：2 天前。此后 Optimization events：2。每周预算 $1,200，优化“预约演示”，最近每次约 $110。同一 campaign 还有另外 3 个按国家拆分的 ad set，状态相同。
> Activity history（近 10 天）：D-10 新增广告；D-8 修改受众（加了 2 个兴趣）；D-6 预算 $150→$170/天；D-4 修改广告文案；D-2 把出价策略从最高数量改为 cost per result goal $90。

<details><summary>参考答案要点</summary>

① 重大编辑过于频繁（新增广告、改受众、改文案、改出价策略都是一定会触发的），计数不断重来；② 即使不改，$1,200 ÷ $110 ≈ 11 个/周，远低于约 50，且 4 个国家 ad set 把信号切碎；③ cost per result goal $90 低于实际成本，也可能限制投放；④ 建议：合并国家 ad set、用 breakdowns 看国家；考虑更常发生的事件；放宽或移除过低的成本目标；修改集中在每周固定一天。
</details>`,
  },

  quiz: [
    {
      id: 'q01',
      type: 'single',
      dimension: '概念',
      prompt: '关于学习阶段（learning phase），哪种说法与 Meta 官方描述**最一致**？',
      options: [
        { id: 'a', text: '它是对新广告主的惩罚期，期间广告会被限流', feedback: '官方没有“惩罚”或“限流”的说法；Learning limited 也明确“不是惩罚” [[L05-S02]]。' },
        { id: 'b', text: '它是新建或重大编辑后，系统探索如何投放该 ad set 的时期，通常在最后一次重大编辑后一周内获得约 50 个结果时退出', correct: true, feedback: '正确，这是帮助中心原文的意思 [[L05-S01]]。' },
        { id: 'c', text: '它固定持续 7 天，7 天后自动结束', feedback: '7 天是计数窗口，不是固定时长。事件来得快的 ad set 可以更早退出 [[L05-S01]] [[L05-S06]]。' },
        { id: 'd', text: '退出学习阶段后，系统就停止学习', feedback: '官方明确：系统永远不会停止学习 [[L05-S01]]。' },
      ],
      explanation: '学习阶段 = 系统在“新的或被改动过的 ad set”上积累足够信号、达到稳定投放之前的时期。“约 50 / 一周 / 自最后一次重大编辑起”是三个关键词。',
      reviewStepId: 'learning-phase',
    },
    {
      id: 'q02',
      type: 'single',
      dimension: '机制',
      prompt: '为什么在学习阶段频繁做重大编辑会让表现更难稳定？',
      options: [
        { id: 'a', text: '因为每次编辑都会被 Meta 人工审核，延误投放', feedback: '广告审核是另一回事。学习阶段的问题在于“学习被重置”。' },
        { id: 'b', text: '因为重大编辑会让 ad set 重新进入学习阶段，计数从头开始，系统要基于新的设置重新积累信号', correct: true, feedback: '正确。官方：在学习期编辑会“重置学习，延迟系统的优化能力” [[L05-S01]]，重大编辑会让 ad set 重新进入学习阶段 [[L05-S03]]。' },
        { id: 'c', text: '因为编辑次数多的账户会被系统降低广告质量分', feedback: '没有官方依据。广告质量来自用户反馈和低质量特征评估 [[L05-S05]]，与编辑次数无关。' },
        { id: 'd', text: '因为编辑会清空广告账户的所有历史数据', feedback: '编辑不会清空账户历史；受影响的是该 ad set 的学习状态。' },
      ],
      explanation: '系统在学“在这套设置下，谁会完成这个事件”。设置变了，学到的东西就不一定适用了，所以要重新学。',
      reviewStepId: 'learning-phase',
    },
    {
      id: 'q03',
      type: 'multiple',
      dimension: '机制',
      prompt: '根据 Meta 的重大编辑清单，以下哪些编辑**一定会**让 ad set 重新进入学习阶段？（多选）',
      options: [
        { id: 'a', text: '修改一条广告的主文案', correct: true, feedback: '任何创意改动都算 [[L05-S03]]。' },
        { id: 'b', text: '在 ad set 中新增一条广告', correct: true, feedback: '官方清单明确列出 [[L05-S03]]。' },
        { id: 'c', text: '日预算从 $100 调到 $101', feedback: '预算属于“视幅度而定”，这么小的调整官方说不太可能触发 [[L05-S03]]。' },
        { id: 'd', text: '把出价策略从“最高数量”改为“cost per result goal”', correct: true, feedback: '出价策略改动在清单上 [[L05-S03]]。' },
        { id: 'e', text: '在使用 Advantage+ campaign budget 的 campaign 里新增一个 ad set（对已有 ad set 的影响）', feedback: '官方 FAQ：新增 ad set 不会让其他 ad set 重新学习 [[L05-S03]]。' },
      ],
      explanation: '“一定会”：定向、创意、优化事件、新增广告、暂停 ≥7 天、出价策略。“视幅度”：预算、出价/成本目标数值、花费限额。',
      reviewStepId: 'learning-phase',
    },
    {
      id: 'q04',
      type: 'single',
      dimension: '机制',
      prompt: '把 L04 和 L05 连起来：竞价中的“预估行动率（estimated action rates）”和你选择的优化事件是什么关系？',
      options: [
        { id: 'a', text: '没有关系，预估行动率只看广告的点击率', feedback: '预估行动率是“此人看到广告后完成**广告主期望结果**的概率” [[L05-S05]]，期望结果就是你的优化事件。' },
        { id: 'b', text: '预估行动率预测的就是“这个人完成你所选优化事件的概率”，系统从历史优化事件中学习这个预测', correct: true, feedback: '正确。竞价考虑相关性预测 [[L05-S04]]；系统最小化的是优化事件的成本，展示越多预测越准 [[L05-S04]]。' },
        { id: 'c', text: '预估行动率由广告主手动填写', feedback: '广告主能设置的是出价（及控制），预估行动率由系统预测 [[L05-S05]]。' },
        { id: 'd', text: '只有在学习阶段结束后，竞价才会使用预估行动率', feedback: '每次竞价都会用到预估行动率；学习阶段只是这些预测还不够稳定的时期 [[L05-S04]]。' },
      ],
      explanation: '优化事件（L03）→ 系统学习的目标 → 预测“这个人完成它的概率” → 进入竞价公式（L04）。这条链就是“为什么推给这个人”的核心。',
      reviewStepId: 'delivery-pipeline',
    },
    {
      id: 'q05',
      type: 'single',
      dimension: '应用',
      prompt: 'Nova Pal 的预购 ad set 每周约 15 个 Purchase，已连续 3 周显示 Learning limited；只有 1 个 ad set，预算短期内无法增加。同期每次 Purchase 成本约 $55（目标 ≤ $60），退款率正常、每周波动不大。最合理的下一步是？',
      options: [
        { id: 'a', text: '继续投放、持续观察：业务结果稳定达标，Learning limited 只是提示信号量偏少，不是必须消除的错误', correct: true, feedback: 'Learning limited “不是惩罚” [[L05-S02]]，约 50 只是参考量 [[L05-S06]]。在成本和质量都达标时，为摆脱标签去改优化事件，反而是一次重大编辑，会让学习重来 [[L05-S03]]。如果之后成本恶化，再考虑换更常发生的事件（如 Add to cart）并用购买成本验证。' },
        { id: 'b', text: '立刻把优化事件换成 Add to cart，因为官方说 Learning limited 时要换更常发生的事件', feedback: '换事件是官方列出的**选项之一** [[L05-S02]]，不是必选项。是否换要看业务结果；这里购买成本已达标，贸然换事件可能让系统转而追求“只加购不购买”的人。' },
        { id: 'c', text: '拆成 3 个 ad set 分别测试', feedback: '拆分会让每个 ad set 的事件更少 [[L05-S08]]。' },
        { id: 'd', text: '把 cost per result goal 设到 $40，逼系统找更便宜的购买', feedback: '出价/成本控制过低本身就是 Learning limited 的原因之一 [[L05-S02]]，还可能让投放量下降。' },
      ],
      explanation: '判断要不要动 Learning limited 的 ad set，先看业务结果：达标 → 继续观察；不达标且信号明显不足 → 再在合并、加预算、换更常发生的事件、扩大受众之间选择，并用同一业务指标验证。',
      reviewStepId: 'learning-limited',
    },
    {
      id: 'q06',
      type: 'single',
      dimension: '应用',
      prompt: '代理商想按“美国东部 / 中部 / 西部”拆 3 个 ad set，理由是“老板要看分区域数据”。更好的做法是？',
      options: [
        { id: 'a', text: '照拆，数据需求优先', feedback: '拆分会切碎学习 [[L05-S08]]，而数据需求可以用其他方式满足。' },
        { id: 'b', text: '保留 1 个覆盖全美的 ad set，用报表的 breakdowns（如 region）看分区域表现', correct: true, feedback: '官方建议：与其为报表拆分受众，不如用 breakdowns [[L05-S08]]；针对小地理区域也建议合并 [[L05-S09]]。' },
        { id: 'c', text: '拆成 3 个 campaign，这样就不会互相影响', feedback: '拆成 campaign 同样会切碎信号，还可能增加竞价重叠 [[L05-S02]]。' },
        { id: 'd', text: '每周轮流只投一个区域', feedback: '每次切换区域都是定向改动（重大编辑）[[L05-S03]]。' },
      ],
      explanation: '“为了报表而拆 ad set”是最常见的结构错误之一。报表需求 → breakdowns；投放需求 → 结构。',
      reviewStepId: 'learning-limited',
    },
    {
      id: 'q07',
      type: 'single',
      dimension: '数据分析',
      prompt: '本题只考教学模型中的算术（预算平均分配、CPA 固定）：以下哪个改动能让**每个** ad set 每周的优化事件 **≥ 50**？',
      context: `Nova Pal 预购 campaign 现状：

| 项目 | 数值 |
|---|---|
| 每周总预算 | $4,800（平均分配） |
| ad set 数 | 4 |
| 每次 Purchase 成本 | $60 |
| 每次 Add to cart 成本（估计） | $40 |`,
      options: [
        { id: 'a', text: '合并成 1 个 ad set，仍优化 Purchase', correct: true, feedback: '$4,800 ÷ $60 = 80 个/周，1 个 ad set 就是 80 个，超过约 50。' },
        { id: 'b', text: '预算翻倍到 $9,600，保持 4 个 ad set', feedback: '$9,600 ÷ $60 = 160，÷ 4 = 40 个/ad set，仍不足 50。' },
        { id: 'c', text: '合并成 2 个 ad set，仍优化 Purchase', feedback: '80 ÷ 2 = 40 个/ad set，仍不足 50。' },
        { id: 'd', text: '保持 4 个 ad set，改为优化 Add to cart', feedback: '$4,800 ÷ $40 = 120，÷ 4 = 30 个/ad set，仍明显低于 50。事件更浅也不一定能弥补结构太碎。' },
      ],
      explanation: '每个 ad set 每周事件 ≈ 预算 ÷ 事件成本 ÷ ad set 数。本例中合并的效果比预算翻倍还大。真实世界里预算分配不均、CPA 会变化，但“信号被切成几份”的直觉是成立的。',
      reviewStepId: 'signal-sim',
    },
    {
      id: 'q08',
      type: 'single',
      dimension: '数据分析',
      prompt: '根据下表，哪个判断**最合理**？',
      context: `| ad set | Delivery | Last significant edit | 此后 Optimization events |
|---|---|---|---|
| A | Learning limited | 6 天前 | 9 |
| B | Learning | 2 天前 | 31 |
| C | Active | 20 天前 | 140 |`,
      options: [
        { id: 'a', text: 'B 的状态最差，因为它还在 Learning', feedback: 'B 2 天就有 31 个事件，按这个速度一周能远超约 50，正在正常学习。' },
        { id: 'b', text: 'A 最需要处理：6 天只有 9 个事件，结构/事件/预算存在问题；B 节奏良好，应避免编辑；C 已稳定', correct: true, feedback: '正确。A 是典型的 Learning limited [[L05-S02]]；B 此时编辑会让计数重来 [[L05-S01]]；C 已经积累了足够事件。' },
        { id: 'c', text: '应该立刻大幅提高 B 的预算，让它更快出学习期', feedback: '大幅改预算可能本身就是重大编辑 [[L05-S03]]，B 根本不需要“加速”。' },
        { id: 'd', text: 'C 已经 Active，说明系统已经停止学习，可以放心大改', feedback: '系统永远在学习 [[L05-S01]]，大改同样会让 C 重新进入学习阶段 [[L05-S03]]。' },
      ],
      explanation: '读学习状态时，三列一起看：Delivery（状态）、Last significant edit（计时起点）、Optimization events（进度）。',
      reviewStepId: 'troubleshoot',
    },
    {
      id: 'q09',
      type: 'single',
      dimension: '诊断',
      prompt: 'Nova Arm ad set 的 Activity history 显示：过去 10 天有 7 天出现了定向或创意修改，修改者都是代理商。Delivery 一直显示 Learning，CPA 剧烈波动。**最可能的主要原因**是？',
      options: [
        { id: 'a', text: '频繁的重大编辑使 ad set 一再重新进入学习阶段', correct: true, feedback: '定向和创意改动都是一定会触发的重大编辑 [[L05-S03]]，学习期表现本来就不稳定 [[L05-S01]]。' },
        { id: 'b', text: 'Meta 对代理商操作的账户降权', feedback: '没有官方依据。修改者是谁并不改变学习规则。' },
        { id: 'c', text: '广告质量太差，被竞价淘汰', feedback: '广告质量会影响竞价 [[L05-S05]]，但“一直显示 Learning”指向的是学习被反复重置。' },
        { id: 'd', text: '受众太大，系统找不到人', feedback: 'Meta 的建议恰恰相反：更大的受众给系统更多机会 [[L05-S02]] [[L05-S04]]。' },
      ],
      explanation: '诊断“一直在 Learning”时，第一站永远是 Activity history + Last significant edit [[L05-S12]]。',
      reviewStepId: 'troubleshoot',
    },
    {
      id: 'q10',
      type: 'single',
      dimension: '诊断',
      prompt: 'Nova Pal 有一个 ad set 过去 4 周**没有任何修改**，却一直显示 Learning limited。悬停提示没有提到出价。以下哪项排查最优先？',
      options: [
        { id: 'a', text: '计算每周优化事件量：预算 ÷ 事件成本，看是否远低于约 50；再看是否与其他 ad set 拆得太碎、受众太小', correct: true, feedback: '没人改动却仍 Learning limited，说明问题在“信号太薄”：预算低、事件少见、受众小或拆得太碎 [[L05-S02]]。' },
        { id: 'b', text: '让系统“刷新”一下：暂停 8 天再恢复', feedback: '暂停 ≥7 天恢复后会重新进入学习阶段 [[L05-S03]]，并不能解决事件量不足。' },
        { id: 'c', text: '联系 Meta 客服解除 Learning limited', feedback: 'Learning limited 不是需要“解除”的处罚 [[L05-S02]]，而是设置层面的问题。' },
        { id: 'd', text: '每天新增一条广告，增加系统的探索', feedback: '新增广告是重大编辑 [[L05-S03]]，而且会让每条广告的学习更少 [[L05-S09]]。' },
      ],
      explanation: 'Learning limited 的两大来源：改得太勤（看 Activity history），信号太薄（算事件量、看结构）。本题第一种已被排除。',
      reviewStepId: 'learning-limited',
    },
    {
      id: 'q11',
      type: 'single',
      dimension: '策略',
      prompt: 'Nova Arm 每月约 60 条官网线索、每周约 5 个 SQL。销售坚持“只优化 SQL”，代理商坚持“必须换成能退出学习阶段的事件”。作为增长负责人，哪种策略**最稳妥**？',
      options: [
        { id: 'a', text: '以“能否退出学习阶段”作为选择优化事件的唯一标准', feedback: '“约 50”只是参考量 [[L05-S06]]，Learning limited 也不是惩罚 [[L05-S02]]。只看标签会把你推向离价值最远的事件。' },
        { id: 'b', text: '以每个 SQL 的成本和线索质量为最终评判：可以并行对比“询价/预约”优化与 SQL 优化（即使后者显示 Learning limited）；同时搭建 Instant Forms + CRM 回传，为 Maximize number of qualified leads 做准备', correct: true, feedback: '既不迷信标签，也不忽视信号量：代理事件思路 [[L05-S10]] + 业务指标裁决；质量升级路径需要 Instant Forms 与 CRM 回传 [[L05-S14]]。' },
        { id: 'c', text: '改为优化 Link clicks，先把量做大', feedback: '量大但离“合格采购负责人”太远，系统会学到错误的人群 [[L05-S07]]。' },
        { id: 'd', text: '立刻用 Maximize number of qualified leads 优化官网表单线索', feedback: '兼容条件不满足：它目前只兼容 Lead Ads（Instant Forms），并需要 CRM 回传 [[L05-S14]]。' },
      ],
      explanation: 'ToB 的核心取舍：信号数量 vs 信号质量。信号量决定学习是否稳定，但裁判始终是业务结果（每个 SQL 的成本与质量）。',
      reviewStepId: 'tob-proxy',
    },
    {
      id: 'q12',
      type: 'open',
      dimension: '策略',
      prompt: `**综合方案题。** 为 Nova Arm 写一份“学习阶段与信号管理规范”，交给代理商执行。至少覆盖：

1. 结构：几个 ad set？为什么？
2. 优化事件：选什么？什么条件下升级？
3. 编辑纪律：什么时候改、怎么改、改之前看什么？
4. 质量监控：用什么数据判断系统学的“对不对”？`,
      rubric: [
        '结构上主张合并（减少 ad set 数），并说明哪些维度可用 breakdowns（年龄、国家等），哪些（如行业）要靠表单字段/CRM 统计或接受数据丢失',
        '优化事件选择考虑了“约 50 个”的参考量，同时以每个 SQL 的成本/质量作为是否更换事件的依据（Learning limited 但业务达标可继续观察）',
        '提出了事件升级路径，并区分 Maximize number of qualified leads（旧称 Conversion Leads）的兼容条件（Instant Forms + CRM 回传）与适配建议（如每月约 200 条线索）',
        '编辑纪律：批量、定期修改，并区分“一定会/视幅度”两类重大编辑',
        '改动前查看 Activity history 和 Last significant edit 等只读数据',
        '质量监控使用 CRM 下游指标（如每个 SQL 的成本、线索合格率），而不仅是平台 CPA',
        '没有引用无官方来源的“算法秘诀”或“门槛已降到 10”之类说法',
      ],
      reference: `**参考思路：**

- **结构**：1 个 campaign、1 个 ad set（全行业、宽泛受众）。国家差异用 breakdowns 看 [[L05-S08]]；行业没有对应的 breakdown，改为表单“行业”字段 + CRM 统计。
- **事件**：优先选较常发生、与成交相关的事件（询价表单/预约演示）。是否继续、是否退一级，看每个 SQL 的成本与质量：显示 Learning limited 但业务达标 → 继续观察；不达标且信号明显不足 → 再考虑更浅的事件，并接受“学到的人群离成交远一步”的代价 [[L05-S02]] [[L05-S06]] [[L05-S10]]。
- **升级**：搭建 Instant Forms + CRM → Conversions API 回传（兼容条件）；参考适配建议（每月约 200 条线索、SQL 在 28 天内出现、转化率 1%–40%）判断把握大小，在 Ads Manager 中实际可用后小规模测试 Maximize number of qualified leads（旧称 Conversion Leads）[[L05-S14]]。
- **编辑纪律**：每周固定一天批量修改；每次修改写明假设；定向、创意、新增广告、优化事件、出价策略属于一定会触发的重大编辑；预算与成本目标的大幅改动可能触发 [[L05-S03]]；修改前看 Activity history、Last significant edit、Optimization events [[L05-S12]]。学习期至少观察一个完整周 [[L05-S11]]。
- **质量**：每周对账 CRM：每条线索成本、合格率、每个 SQL 成本；如果“线索便宜了但 SQL 少了”，说明系统在学“爱填表的人”，需要调整事件或表单设计。

**取舍**：事件越浅越容易学，但越偏离价值；结构越合并越容易学，但失去“分开控制预算”的能力。没有唯一答案，关键是说清楚取舍。`,
      explanation: '这道题没有自动评分。对照评估标准自评，未达成的项就是你要复习的地方。',
      reviewStepId: 'tob-proxy',
    },
    {
      id: 'q13',
      type: 'single',
      dimension: '迁移',
      prompt: '**换个情境**：一家牙科连锁在 Meta 上投“预约到店”广告，有 8 家门店，代理商为每家门店建了一个 ad set，每家每周约 6 个预约，全部 Learning limited。最符合本课原理的建议是？',
      options: [
        { id: 'a', text: '在可行的前提下把门店 ad set 合并（例如按城市或全部合并），用 breakdowns 或门店信息查看各店表现，让信号集中', correct: true, feedback: '官方建议针对小地理区域合并 ad set，以聚合转化与学习 [[L05-S09]]；全部合并后约 48 个/周，接近参考值 [[L05-S08]]。' },
        { id: 'b', text: '再为每家门店按年龄拆成 2 个 ad set', feedback: '信号会被切成 16 份 [[L05-S08]]。' },
        { id: 'c', text: '每家店每天换一条新广告', feedback: '新增广告是重大编辑 [[L05-S03]]。' },
        { id: 'd', text: '把优化事件改为“预约完成并付款”，这样更精准', feedback: '更深的事件更少见，只会更难退出学习阶段 [[L05-S02]]。' },
      ],
      explanation: '本课原理不只适用于机器人：只要“每个 ad set 的事件太少”，第一反应就是检查结构是否把信号切碎了。',
      reviewStepId: 'learning-limited',
    },
    {
      id: 'q14',
      type: 'single',
      dimension: '迁移',
      prompt: '**换个情境**：一个 SaaS 公司的增长同事在行业群里看到“Meta 已经把学习门槛降到 10 个转化”，准备据此把 campaign 拆成 5 个 ad set，每个每周约 12 个试用注册。你最合理的回应是？',
      options: [
        { id: 'a', text: '先核实来源：Meta 帮助中心目前仍写“约 50 个结果 / 最后一次重大编辑后一周”；在没有官方原文前，不应以此做结构决策', correct: true, feedback: '截至 2026-12-21，帮助中心原文仍为约 50 [[L05-S01]] [[L05-S02]]；“降到 25/10”的说法只见于第三方文章，连作者也承认没有一致的官方确认 [[L05-S23]]。' },
        { id: 'b', text: '既然群里很多人都这么说，就照做', feedback: '“很多人说”不等于官方机制。本课程的原则：数字、阈值、默认值都要回到官方原文核对。' },
        { id: 'c', text: '门槛是多少无所谓，ad set 越多测试越充分', feedback: 'ad set 越多，每个 ad set 的学习机会越少 [[L05-S08]]，这一点与具体门槛无关。' },
        { id: 'd', text: '直接问代理商要一个数字', feedback: '代理商的经验可以参考，但判断依据应当是官方原文和你自己的数据。' },
      ],
      explanation: '辨别“官方机制 / 行业经验 / 传言”是这一课最可迁移的能力：Meta 的阈值和名称经常变化，每次都要回到原文核对。',
      reviewStepId: 'delivery-pipeline',
    },
    {
      id: 'q15',
      type: 'single',
      dimension: '诊断',
      prompt: 'Nova Pal 的订阅事件数量很稳定，但销售团队发现：广告带来的“订阅”里大量邮箱无效，而且平台记录的事件数比后台实际提交数多出一倍。最可能的问题与第一步排查是？',
      options: [
        { id: 'a', text: '信号质量问题：订阅事件可能在页面加载或按钮点击时就触发，而不是提交成功时；先在 Events Manager 核对事件触发方式', correct: true, feedback: '事件定义错误会让系统优化一个错误的目标——它最小化的是“你的优化事件”的成本 [[L05-S04]]。Chapter 04 会教如何系统检查事件。' },
        { id: 'b', text: '预算太高，应该降低预算', feedback: '预算影响数量，不解释“事件数比实际提交多一倍”。' },
        { id: 'c', text: 'ad set 还在学习阶段，等一周就好', feedback: '学习阶段不会让事件数凭空翻倍。这是事件记录的问题。' },
        { id: 'd', text: '受众太宽泛，应该大幅收窄', feedback: '收窄受众是重大编辑 [[L05-S03]]，而且不解决事件计数错误。' },
      ],
      explanation: '信号 = 数量 × 质量。数量看起来很好时，也要确认系统学的“标准答案”本身是对的。',
      reviewStepId: 'signal-quality',
    },
  ],
  passScore: 80,

  summary: {
    mentalModel: '**系统按你选的“标准答案”（优化事件）做题；你给它的题量（信号数量）和答案的准确度（信号质量）决定它学得多好；每次重大编辑都是把卷子换掉、重新开始。**',
    keyPoints: [
      '按 Meta 公开的说法，一次展示大致经过：检索（从数千万候选中选出几千条）→ 排序模型预测价值 → 竞价（出价、预估行动率、广告质量的组合）。Meta 公开过部分特征类别，但完整特征集、权重和单次决策解释未公开，不要相信没有出处的“算法秘诀”。',
      '系统用机器学习**最小化你所选优化事件的成本**，从“展示给谁 → 谁完成了事件”中学习；广告展示越多，预测越准。',
      '**学习阶段**：新建或重大编辑后进入；通常在**最后一次重大编辑后一周内获得约 50 个结果**时退出；“约 50”是参考，不是精确开关；系统永远在学习。',
      '**重大编辑**：一定会——定向、创意、优化事件、新增广告、暂停 ≥7 天、出价策略；视幅度——预算、出价/成本目标数值、花费限额。',
      '**Learning limited 不是惩罚**：原因是预算低、事件少见、受众小、拆得太碎/重叠、出价控制过低、广告太多；修复是合并、加预算、换更常发生的事件、扩大受众、放宽控制。',
      'ToB 低量高价值：Learning limited 不等于没效果，以每个 SQL 的成本与质量为裁判；需要时选更常发生的代理事件并用 CRM 验证；具备 Instant Forms + CRM 回传后，参考适配建议测试 Maximize number of qualified leads（旧称 Conversion Leads）。',
      '信号 = 数量 × 质量：事件定义要真实，匹配质量（EMQ）影响系统能否把事件匹配到人。',
      '诊断“结果不稳定”：Activity history（谁改了什么）+ Last significant edit（计时起点）+ Optimization events（进度），至少看一个完整周。',
    ],
  },

  readings: [
    { sourceId: 'L05-S01', title: 'About the learning phase for ad sets in Meta Ads Manager', url: 'https://www.facebook.com/business/help/112167992830700', publisher: 'Meta Business Help Center', kind: '官方', why: '学习阶段的定义、退出条件（约 50 / 一周）和最佳实践的权威原文。', accessed: '2026-12-21' },
    { sourceId: 'L05-S03', title: 'About significant edits and the learning phase for Meta ads', url: 'https://www.facebook.com/business/help/316478108955072', publisher: 'Meta Business Help Center', kind: '官方', why: '重大编辑的完整官方清单与 FAQ，建议收藏，每次修改前对照。', accessed: '2026-12-21' },
    { sourceId: 'L05-S02', title: 'About learning limited', url: 'https://www.facebook.com/business/help/269269737396981', publisher: 'Meta Business Help Center', kind: '官方', why: 'Learning limited 的原因清单与官方修复办法。', accessed: '2026-12-21' },
    { sourceId: 'L05-S15', title: 'Meta Andromeda: next-gen personalized ads retrieval engine', url: 'https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/', publisher: 'Engineering at Meta', kind: '官方', why: 'Meta 公开的多阶段推荐流程（检索 → 排序）。注意数字为 Meta 自报。', accessed: '2026-12-21' },
    { sourceId: 'L05-S14', title: 'Conversions API for CRM integration (Conversion Leads)', url: 'https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration.md/', publisher: 'Meta for Developers', kind: '官方', why: 'ToB 线索质量优化（Maximize number of qualified leads，旧称 Conversion Leads）的官方路径、兼容条件与适配建议。', accessed: '2026-12-21' },
    { sourceId: 'L05-S21', title: 'The Learning Phase Is Just a Label', url: 'https://pubcast.jonloomer.com/the-learning-phase-is-just-a-label/', publisher: 'The Pubcast with Jon Loomer', kind: '行业经验', why: '资深从业者对“别迷信学习阶段标签”的观察，可与官方原文对照阅读。', accessed: '2026-12-21' },
  ],

  caveats: [
    '学习阶段的阈值以 2026-12-21 读取的帮助中心原文为准（约 50 个结果 / 最后一次重大编辑后一周；Shops 广告为 17 + 5）。第三方关于“降到 25 / 15 / 10”的说法未获官方原文证实 [[L05-S23]]，本课不采用。',
    '“预算改动多大算重大编辑”Meta 只给了 $100→$101 与 $100→$1000 两个例子，未公布百分比界线；流传的“20% 规则”属于行业经验，未核实。',
    '资深从业者观察到 Learning 标签的行为不总与文档一致（如新增广告未触发）[[L05-S21]]，本课以官方清单为准。',
    'Andromeda、GEM、Lattice 的提升数字均为 Meta 自报；Meta 公开过部分特征类别（如年龄、位置、广告格式、创意表示、互动历史）[[L05-S16]]，但未公开完整特征集、权重、学习速度和单次决策解释，本课不做推测。“中心模型的跨任务迁移可能缓解低量冷启动”是**合理推断**。',
    'SignalSim 是简化模型：预算平均分配、事件成本固定；真实投放中预算分配与边际成本都会变化。',
    '“优化事件阶梯”中 Nova Arm 各事件的每周数量是虚构的教学数字；“事件越浅越可能学到不会成交的人”是**合理推断**，需用自己的 CRM 数据验证。',
    'Maximize number of qualified leads（旧称 Conversion Leads）：“仅兼容 Instant Forms”是文档写明的兼容条件；每月约 200 条线索、28 天、1%–40% 是“是否适合”的适配建议，不是硬门槛；以你账户中的实际可用性为准。',
    'Delivery 列的完整状态列表未单独核实，本课只使用 Learning / Learning limited / Active 三个在官方原文中出现的状态。',
  ],
};

export default lesson;
