# Meta Ads Academy 学习体验研究报告

> 调研日期：2026-12-21 ｜ 方法：web_fetch 直接访问 + web_search 检索摘要
> 访问状态说明：
> - **✅ 可访问**：web_fetch 成功读取正文
> - **🔎 仅检索摘要**：直接抓取失败或未抓取，内容来自搜索引擎摘要（已标注，引用时需谨慎）
> - **⛔ INACCESSIBLE**：抓取被拦截/403/需 JS 渲染，未取得正文
>
> 本报告不会把未实际读到的内容当作一手证据；凡来自摘要或二手评测的说法都已注明。

---

## 第一部分：产品调研

### 1. 风变编程（pypypy.cn）

| 来源 | URL | 状态 |
|---|---|---|
| 官网 | https://www.pypypy.cn/ | ⛔ INACCESSIBLE（只拿到 SPA 外壳 HTML：meta 描述为“用有趣好玩的方式学编程，打造适合小白的编程学习方式，零基础也能轻松入门”；课程内容需登录 + JS，无法体验） |
| 36氪专访《寻找下一个Python小课，「风变编程」想做一所未来大学》 | https://m.36kr.com/p/806045062346241 | ⛔ 正文被“火山引擎安全检测”拦截；🔎 仅检索摘要 |
| 知乎问答《风变编程Python小课最近很火，大家学完感受如何？》 | https://www.zhihu.com/question/360371942 | ⛔ 403；🔎 仅检索摘要 |
| 知乎问答《风变编程怎么样？课程的实用性高不高？》 | https://www.zhihu.com/question/445652892 | 🔎 仅检索摘要 |
| CSDN（转载自搜狐）《花30天时间，学完了风变编程Python基础语法课》 | https://blog.csdn.net/weixin_39983563/article/details/111445026 | ✅ 可访问（用户亲历，带营销色彩） |
| 人人都是产品经理《4000字案例拆解：风变科技…》 | https://www.woshipm.com/evaluating/5675195.html | ✅ 可访问（偏增长/运营拆解） |
| 腾讯云开发者社区新闻稿 | https://cloud.tencent.com/developer/news/1094008 | 🔎 仅检索摘要（官方 PR 口径） |

**发现（区分证据强度）：**

- **对话式、逐步推进的课堂**：多个来源一致描述为“线上 AI 互动对话的形式”（36氪摘要）、“采用对话形式…沉浸式学习”（知乎摘要）。CSDN 亲历者：“输入网址就能进入学习界面，每按一次 enter 键就会出来接下来的课程内容，有一种一边互动一边学的感觉。” → 核心机制是**把讲授切成一句一句的“对话气泡”，由学习者控制节奏**（类似聊天，而非一页长文）。
- **浏览器内即写即跑、零环境配置**：“不需要下载安装软件”（CSDN）；知乎摘要“学习编程最大的问题在于看后啥都懂，动手啥不会，本课程学习过程中你可以边输入代码边学习知识”。→ **消除启动摩擦 + 学中做**。
- **多种题型穿插**：腾讯云稿称“图文、GIF、选择题和代码题等丰富表现形式”，“以真实工作流为蓝本设计教学内容”“剧情闯关”。（官方口径，仅摘要）
- **单元时长与完课率的数据驱动迭代**：36氪摘要中创始团队称“当提升课程时间到10分钟以上，完课率就下降，好在对话式的教学给了我们很大的数据基础来做改良”；woshipm 称其可“针对每一个用户在学习到某一环节选择跳出的数据进行建模，并以此作为交互内容的优化依据”。→ **对话式结构天然产生细粒度埋点：每一步的流失都能被看见**。（完课率 98%、次日留存 98% 等数字为公司/二手口径，无法核实，不应引用为事实。）
- **人设与陪伴**：“列车”关卡分段（0–9 关、10–14 关、15–19 关），每段进入助教 + 同进度学员小群（CSDN）。woshipm 指出助教 SOP 同时承担督学与**销售转化**职能（群内“水军剧本”“促单”）——这是需要警惕的部分：陪伴感有效，但不要把社群变成转化工具。
- **幽默/角色**：检索到的二手评测（metsweding.com，低可信度）描述“故事化+游戏化”“给游戏角色起名来理解变量”。我**未能直接验证**具体角色与幽默文案（官网 INACCESSIBLE），此点仅作“据评测描述”。
- **负面/局限**：知乎摘要提到“课程内容较为浅显”、价格高、套餐不适合所有人；“三分钟热度”。→ 对话式易“降低门槛”，但若后段缺少有难度的独立练习，深度不足。

**可借鉴给 Meta Ads Academy：**
1. 讲解以“短气泡 + 学习者点击继续”推进，每 3–6 个气泡必须出现一次需要学习者动手/作答的交互。
2. 零摩擦实操：在页面内提供模拟的 Ads Manager / 数据表，不要求真实账户。
3. 每一步埋点，按“步骤级流失率”迭代内容。
4. 单节 ≤10 分钟的微课结构；一个“关卡”只解决一个问题。
5. 角色可用，但服务于情境（例：一个 DTC 品牌的投手同事），避免为搞笑而搞笑。

---

### 2. Brilliant.org

| 来源 | URL | 状态 |
|---|---|---|
| How Brilliant teaches math and helps understanding stick | https://brilliant.org/resources/choosing-brilliant/how-brilliant-teaches-math/ | ✅ 可访问 |
| Game on: Solving for x-citement with interactive Algebra（官方博客） | https://blog.brilliant.org/solving-equations/ | ✅ 可访问 |
| Hand-crafted, machine-made: How we make learning games with AI（官方博客） | https://blog.brilliant.org/hand-crafted-machine-made/ | ✅ 可访问 |
| About / Our approach | https://brilliant.org/about/ | ✅ 可访问 |

**核心设计原则（均出自官方原文）：**

- **Action first. Theory later.**（先做后讲）：“Explaining everything you’re going to do before letting you do it is a bad way to start a game… We start each lesson with a problem that is right on the edge of your understanding… solving the problems should require just one small mental leap.” 先让学习者用直觉解题，**再告诉他“你刚才做的就叫 X”**。
- **先问后讲，但不是放任猜**：“Brilliant often asks a question before presenting a procedure… But guided discovery is not the same as leaving someone to guess. Questions, examples, feedback, and direct instruction are arranged to keep the learner moving.”
- **具象 → 形式化**：先用可拖动的图、动画、可操作对象，再连到符号。
- **一次一个想法，从最简单有用的情形开始，逐步加复杂度**。
- **错误是信息**：交互题在“推理还新鲜时”回应，给机会修改而不是只判错；反馈回答 Hattie 的三问（Where am I going? How am I doing? What next?）。
- **Mario 原则**：“In Super Mario Bros, you don’t get a text box saying ‘You pressed the jump button too early.’ You fall into the pit and die.” → **让后果本身成为反馈**；“We’re laser-focused on building a product where you learn by doing, not reading.” 他们刻意没有把 AI 聊天讲解当作核心。
- **大量变式**：一门课 50+ 概念，每概念 20+ 题，含难度坡度与边界情况；**每道题都经多轮人工审核正确性**（“A single wrong problem can shake a learner’s confidence or reinforce misconceptions.”）。
- **练习阶段撤掉脚手架**：独立练习时移除提示/可视化/辅导，结合检索、换表面情境、间隔、交错、反馈；每个概念末有 skill check，单元 check 混合前置知识；错题回溯前置概念。
- **“理解”的可观察定义**：能解释为什么、能多表征、能自选策略、能察觉方法失效并修正、能迁移到陌生问题。

---

### 3. 其他参考产品

#### 3.1 Duolingo
| 来源 | URL | 状态 |
|---|---|---|
| Dear Duolingo: Why is spaced repetition so important? | https://blog.duolingo.com/spaced-repetition-for-learning/ | ✅ 可访问 |
| Settles & Meeder 2016, A Trainable Spaced Repetition Model (HLR) | https://research.duolingo.com/papers/settles.acl16.pdf | ⛔ 只取到 PDF 二进制，未解析正文（论文本身为公认来源） |
| When Gamification Spoils Your Learning（arXiv 2203.16175） | https://ar5iv.labs.arxiv.org/html/2203.16175 | 🔎 仅检索摘要 |
| Algorithmic Addiction 案例：Duolingo’s Streak Machine | https://datafield.dev/algorithmic-addiction/part-03/chapter-16/case-study-01.html | 🔎 仅检索摘要（非学术） |

- 可学：错题在**课末**再出现（利用短间隔）；个性化复习按“遗忘风险 + 正确率”挑选内容；官方坦承“间隔重复不一定带来更好的即时表现”。
- **陷阱**：arXiv 定性研究记录用户为排行榜/徽章/连胜而“刷题”、作弊、焦虑，“hearts”惩罚机制阻碍进阶；streak 诱发“最小可行课”——每天做最短最简单的课保连胜，**与间隔重复要求的“有难度复习”相冲突**。→ 我们不做连胜焦虑与惩罚式生命值。

#### 3.2 Khan Academy（掌握学习）
| 来源 | URL | 状态 |
|---|---|---|
| Khan for Educators: mastery learning | https://www.khanacademy.org/khan-for-educators/... | ⛔ INACCESSIBLE（需 JS） |
| Help Center: What is self-paced Mastery? / Course and Unit Mastery | https://support.khanacademy.org/hc/de/articles/360007253831 ；https://support.khanacademy.org/hc/uz/articles/115002552631 | 🔎 仅检索摘要 |

- 每技能四级：Attempted → Familiar(50) → Proficient(80) → Mastered(100)；**Mastered 必须在 Unit Test / Course Challenge（混合题）中再次答对**；成绩差会**降级**。→ 掌握是“可衰减的状态”，而不是“看过=完成”。

#### 3.3 Execute Program
| 来源 | URL | 状态 |
|---|---|---|
| 首页 / 博客 / spaced-repetition 页面 | https://www.executeprogram.com/ ；/spaced-repetition ；/why-ep | ⛔ SPA 外壳，正文不可直接抓取；🔎 仅检索摘要 |
| 博客 RSS | https://www.executeprogram.com/blog/feed.rss | ✅ 可访问（仅标题列表） |

- （摘要）课程由短解释段落 + 大量**必须先解出才能继续**的实时代码示例构成（平均每门课 289 个）；完成一课后次日自动出复习；复习间隔约 2 天 / 1 周 / 3 周 / 2 月；失败时等级减半而非归零；因编程知识相互强化，复习级数少于语言学习。→ **复习的单位是“示例/题”而不是“卡片定义”**。

#### 3.4 Explorable Explanations（Bret Victor / Nicky Case）
| 来源 | URL | 状态 |
|---|---|---|
| Bret Victor, Explorable Explanations (2011) | https://worrydream.com/ExplorableExplanations/ | ✅ 可访问 |
| Nicky Case, Explorable Explanations 设计模式笔记 | https://blog.ncase.me/explorable-explanations/ | ✅ 可访问 |
| explorabl.es 集合站 | https://explorabl.es/ | ✅ 可访问 |

- Victor：**Reactive document**——读者可调整作者的假设，结论文字随之更新（“like a spreadsheet without the spreadsheet”）；“spreadsheet is not an explanation… An explanation requires an author” → 模拟器必须**配作者的解读**。
- Case：**Do & Show & Tell**——不要什么都做成交互；交互最适合讲“过程、系统、模型”。**Interest curve**：钩子开头、由浅入深、结尾用到全部所学的沙盒。**Start small, build big**：A、B、C 机制先单独教，再 A+B、A+C…组合。**See, Model, Apply**：让学习者自己产生数据点、形成模型。**Cognitive gates**：适度扣住解释，先让人尝试；观察到用户会跳读，**内容门控反而提高学习**。

#### 3.5 Codecademy
| 来源 | URL | 状态 |
|---|---|---|
| New Features on Our Platform | https://www.codecademy.com/resources/blog/new-learning-environment-platform-features | 🔎 仅检索摘要 |
| Welcome to Codecademy | https://www.codecademy.com/learn/welcome-to-codecademy | 🔎 仅检索摘要 |

- 指令区 + 编辑器 + 即时自动判分；AI 助手在项目中“给线索而不给完整答案”；开放式面试题的 AI 反馈被明确标注为“AI-generated…how close your response is”。→ 自动判分适用于可判定任务；开放题需透明说明判定方式。

---

## 第二部分：学习科学原则（附来源）

| 原则 | 要点 | 来源（访问状态） | 对广告课的含义 |
|---|---|---|---|
| **检索练习 / 测试效应** | 把信息“取出来”比再读更能促进长期记忆；“Retrieval practice is a learning strategy, not an assessment strategy.” | retrievalpractice.org/why-it-works ✅；Bjork Lab research 页 ✅（引 Roediger & Karpicke 2006）；Dunlosky (2013) AFT 版 ✅ | 课首用“上节课 CBO 和 ABO 的区别是？”代替“回顾一下上节课” |
| **间隔练习** | 分散复习优于集中；Dunlosky 等评为“高效用” | Dunlosky et al. 2013, *PSPI* 14(1) https://journals.sagepub.com/doi/10.1177/1529100612453266 ⛔403；AFT 通俗版 https://www.aft.org/ae/fall2013/dunlosky ✅ | 第 2 天 / 1 周 / 3 周推送 2–3 道情境复习题 |
| **交错练习** | 混合题型迫使学习者先判断“用哪个策略”；7 年级数学 30 天后测 d=0.79 | Rohrer, Dedrick & Stershic 2015, *J. Educ. Psych.* 🔎（psycnet / ResearchGate 摘要） | 诊断题混合“创意疲劳/受众过窄/追踪断链/竞价过低”，不按章节分块出 |
| **精细化提问 / 自我解释** | 要求解释“为什么为真”；Dunlosky 评为中等效用 | Dunlosky 2013（AFT 版 ✅） | “为什么扩大受众后 CPM 反而下降？”作为讲解前追问 |
| **样例学习与渐退引导** | 新手先看完整样例，逐步“挖空”直至独立解题；专家逆转效应：对熟手样例反而冗余 | Renkl & Atkinson；Salden, Aleven, Renkl 等 *The expertise reversal effect and worked examples in tutored problem solving* 🔎；Kalyuga 2007 | 账户诊断：完整示范 → 填写 2 个关键步骤 → 独立诊断 |
| **认知负荷理论** | 工作记忆有限；去掉无关负荷、管理内在负荷 | Sweller（CLT）；同上 Renkl 文献 🔎 | 一屏一个概念；数据表只露出与本题相关的列 |
| **合意困难** | 变换条件、交错、间隔、以测代学“当下更难但长期更好”；若缺先备知识则变成“不合意困难” | Bjork & Bjork 2011 PDF https://sites.lifesci.ucla.edu/psych-bjorklab/wp-content/uploads/sites/13/2016/04/EBjork_RBjork_2011.pdf 🔎 | 难度要有前置支撑，不能为难而难 |
| **有成效的失败（PS-I）** | 先尝试解题再教学：概念理解与迁移 g=0.36，高保真 PF 0.37–0.58；**程序性知识无差异**（g≈-0.03） | Sinha & Kapur 2021, *RER* https://eric.ed.gov/?id=EJ1308129 🔎 | 机制/策略类先给难题再讲解；纯操作步骤（如在哪里建 CAPI）直接教 |
| **反馈设计** | 三问：Where am I going / How am I going / Where to next；四层级：任务、过程、自我调节、自我（“你真棒”最无效）；纠正性反馈本身效应大 | Hattie & Timperley 2007, *RER* 77(1) https://journals.sagepub.com/doi/10.3102/003465430298487 ⛔403；全文镜像 🔎 https://simvilledev.ku.edu/sites/default/files/PD%20Resources/Hattie%20power%20of%20feedback%5B1%5D.pdf | 反馈要说“为什么错 + 下一步怎么想”，不要只“答错了/太棒了” |
| **掌握学习** | 形成性测验 → 纠正 → 平行测验；掌握学习约 1σ，一对一辅导约 2σ | Bloom 1984 https://web.mit.edu/5.95/readings/bloom-two-sigma.pdf 🔎 | 单元考核未达标 → 针对性补救 → 换题再测 |
| **主动学习** | STEM 主动学习优于讲授 | Freeman et al. 2014 PNAS https://www.pnas.org/doi/10.1073/pnas.1319030111 ⛔403（Brilliant 官方页亦引用） | 每节交互占比 ≥50% |
| **情境学习 / 行动地图** | 从可衡量的业务目标倒推“人在工作中要做什么”，用逼真练习代替信息呈现；先确认培训是不是解决方案 | Cathy Moore, Action Mapping https://blog.cathy-moore.com/action-mapping-a-visual-approach-to-training-design/ ✅ | 课程目标写成行为：“能在 10 分钟内判断 ROAS 下滑的首要原因” |
| **情境设计结构** | 情境 = 场景 + 触发事件 + 决策 + 后果；**错误选项必须是“人们真实会犯的错”**，每个错项独立反馈；mini-scenario 就是写得更好的选择题 | Clark Quinn 在 Upside Learning 的文章 https://blog.upsidelearning.com/scenario-based-learning-design-core-structure-and-implementation/ 🔎 | 选项来自真实投手常见误区 |
| **布鲁姆修订版分类** | 知识维度（事实/概念/程序/元认知）× 认知过程（记忆/理解/应用/分析/评价/创造） | Krathwohl 2002, *Theory Into Practice* https://eric.ed.gov/?id=EJ667155 🔎 | 用二维表核对考核覆盖度 |
| **低效策略** | 重读、划线、总结被 Dunlosky 评为低效用 | AFT 版 ✅ | 不要把“读完一长段 + 高亮金句”当学习 |

---

## 第三部分：Meta Ads Academy 教学法

### 3.1 设计北极星
1. **从工作行为倒推**（Action Mapping）：每节课的目标是一个投手在 Ads Manager 里能做出的可观察决策。
2. **先做后讲**（Brilliant / PS-I）：用一个“刚好够不着”的问题开场，再讲机制。
3. **小步对话推进**（风变）：短气泡、学习者控节奏，频繁动手。
4. **后果即反馈**（Mario / reactive document）：让模拟数据的变化告诉学习者对错，再由“作者”解读。
5. **以测代学 + 间隔 + 交错**（Dunlosky / Rohrer / Execute Program）。
6. **诚实**：模拟器声明假设；开放题用量规与参考答案，不假装 AI 判分。

### 3.2 单节课流程模板（8–12 分钟）

| # | 环节 | 目的 | 时长 | 示例（主题：学习阶段 Learning Phase） |
|---|---|---|---|---|
| 0 | **检索热身** | 间隔检索上节/前几节 | 0.5′ | “上节说 CPA 受哪三个因素影响？”（拖拽排序/填空） |
| 1 | **情境引入** | 建立“为什么要学” | 0.5–1′ | 同事小林：“我昨天改了 3 次预算，今天 CPA 翻倍，怎么回事？” |
| 2 | **预测 / 提问** | 激活先备知识，制造认知冲突 | 0.5′ | “你觉得 CPA 翻倍最可能因为？”记录选择，不判对错 |
| 3 | **交互探索** | 动手形成直觉 | 2–3′ | 模拟器：每天转化数、编辑次数滑块 → 观察“学习阶段/学习受限”状态与 CPA 波动 |
| 4 | **讲解机制** | 把直觉命名、形式化 | 1–2′ | 揭示：大幅编辑会重置学习；约 50 次优化事件/周的经验线（注明来源是 Meta 帮助中心，以官方最新为准） |
| 5 | **理解检查** | 即时检索 + 纠错 | 1′ | 2–3 道题，含一道“为什么”题，错项带针对性反馈 |
| 6 | **案例迁移** | 换表面情境 | 1–2′ | 换成 App 安装广告 / 线索广告，同一机制是否成立？ |
| 7 | **实操** | 在模拟环境独立完成任务 | 2′ | 给出账户快照，决定“合并广告组 / 放宽优化事件 / 不动” |
| 8 | **考核（单元末）** | 交错混合，掌握判定 | — | 见 3.5 |
| 9 | **总结 / 笔记** | 学习者生成而非被动阅读 | 0.5–1′ | 先让学习者写“一句话规则”，再展示参考版，可存入个人笔记 |

**节奏规则：** 讲解连续气泡 ≤4–6 个即插入交互；每屏只承载一个新概念；单节 ≤10–12 分钟；纯操作性知识（如“像素事件在哪配置”）跳过 PS-I，直接示范 + 跟做。

### 3.3 交互模式目录（适配广告学习）

| 模式 | 适用知识 | 设计要点 | 广告示例 |
|---|---|---|---|
| **参数模拟器（声明假设）** | 系统/因果关系（竞价、预算、频次、漏斗） | 顶部固定“本模拟假设”卡片（如：CTR 与创意质量线性相关、忽略竞争变化、数字为教学示意非 Meta 真实算法）；先预测再拖动；输出旁附作者解读；提供“重置”和“挑战目标” | 调预算/出价/受众规模 → 看 CPM、频次、CPA 变化；拍卖总价值 = 出价 × 预估行动率 + 广告质量（概念示意） |
| **情境决策 + 分支反馈** | 策略判断、优先级 | 每个选项代表真实误区；选后先展示**后果**（模拟 3 天后数据），再解释；允许回到决策点重选；最多 2–3 层分支避免爆炸 | “大促前 3 天 ROAS 下降，你会：A 加预算 B 换创意 C 收窄受众 D 等待” |
| **数据表诊断演练** | 数据分析、诊断 | 只露出相关列；先问“先看哪一列”，再问结论；可点击单元格标注证据；参考答案展示专家“视线路径” | 5 个广告组的 CPM/CTR/CVR/频次表，找出“创意疲劳”的那一个并说出证据 |
| **拖拽排序** | 流程、漏斗、优先级 | 排序后逐项高亮错位并解释依赖关系 | 把“曝光→点击→落地页浏览→加购→购买”排序；或排列诊断检查顺序 |
| **搭结构（Build-a-structure）** | 账户结构、测试设计 | 拖拽组件组成 Campaign/Ad Set/Ad 树；实时校验冲突（受众重叠、预算过散） | 为新品搭建测试结构：几组受众 × 几个创意，预算如何分 |
| **找错（Spot-the-mistake）** | 规范、常见误区 | 给一个“看起来合理”的设置截图/配置，点击可疑处；错误应为高频真实错误 | 归因窗口不一致、同时测试变量过多、优化事件选“落地页浏览”却以购买评估 |
| **先预测后揭晓** | 反直觉机制 | 强制先提交预测（可带信心值），揭晓后对比，并解释差距 | “频次从 2 升到 5，CTR 会？”揭晓曲线 |
| **样例渐退** | 多步程序（诊断、复盘） | 完整样例 → 挖空 1 步 → 挖空 3 步 → 独立；依据表现自适应 | 账户周复盘五步法 |
| **对比案例** | 概念辨析 | 并排两个相似案例，问“关键差异是什么” | 同 ROAS 但利润不同的两个账户 |
| **计算微题** | 指标关系 | 允许计算器；反馈展示算式 | 已知 CPM、CTR、CVR，求 CPA |

### 3.4 反馈撰写准则

1. **回答三问**：目标是什么 → 你现在在哪 → 下一步怎么想（Hattie & Timperley）。
2. **针对“过程”而非“人”**：写“你看了 CTR 但没看频次”，不写“太棒了！/再加油哦”。
3. **每个错项独立反馈**，点名它对应的误区（“这是把相关当因果的常见错误”）。
4. **正确也要解释**：答对时一句话说明“为什么对”，防止蒙对。
5. **先后果、后解释**：情境题先展示模拟结果，再给机制说明。
6. **给提示阶梯而非直接答案**：提示 1 指方向（“看看哪一列在变”）→ 提示 2 缩范围 → 提示 3 示范；记录提示使用。
7. **短**：≤60 字核心 + 可展开“深入了解”。
8. **允许重试**：错后给修正机会；第二次错再给完整解释。
9. **语气**：像有经验的同事，可轻松但不油腻；幽默服务于记忆点，不嘲讽学习者。
10. **准确性第一**：每道题与反馈须经广告实操专家审核；涉及 Meta 平台规则处注明“以 Meta 官方帮助中心为准”及核对日期。

### 3.5 考核设计准则

**覆盖六类能力（与修订版布鲁姆对应）：**

| 能力 | 布鲁姆层级 | 题型 | 示例 |
|---|---|---|---|
| 机制理解 | 理解 | 解释型选择、预测题 | “为什么受众过窄会推高 CPM？” |
| 应用 | 应用 | 计算、配置任务 | 根据目标选择正确的优化事件与出价策略 |
| 数据分析 | 分析 | 数据表读数、找证据 | 从漏斗数据定位断点 |
| 诊断 | 分析/评价 | 交错诊断题、找错 | 给症状，选首要原因并说出证据 |
| 策略 | 评价 | 情境决策、权衡 | 有限预算下大促 vs 新品测试的取舍 |
| 迁移 | 评价/创造 | 新行业/新目标情境、开放方案 | 把电商经验迁移到线索收集或 App |

**规则：**
- **概念检查（每节）**：低风险、即时反馈、可重试。
- **单元考核**：交错混合本单元 + 前置单元题；换表面情境；按 80% 掌握线；未过 → 定位薄弱知识点 → 推送补救微课 → **换题**再测（Bloom 掌握学习）。
- **掌握状态可衰减**：间隔复习答错会降级（Khan）；复习单位是“情境题”而非“定义卡”（Execute Program）。复习节奏：次日、1 周、3 周、2 月。
- **干扰项来自真实误区**，不出“明显错”的凑数选项；避免考记忆 Meta 界面按钮位置这种易过时细节。
- **题干给足数据**，不考“背数字”；平台经验阈值以“约/通常”表述并标注来源。

### 3.6 开放题：用量规，不做假 AI 判分

- 开放题（如“写一份账户诊断与下周行动计划”）**不显示虚假的自动分数**。流程：
  1. 学习者提交作答；
  2. 展示**参考答案**（专家版）+ **评分量规**；
  3. 学习者按量规**自评**勾选（可选：同伴互评/导师点评）；
  4. 自评结果只用于个人反思，不计入自动掌握判定（或明确标注“自评”）。
- **量规示例（账户诊断题，每项 0–2 分）**：
  - 证据：是否引用具体指标与数值支撑判断；
  - 归因：是否区分症状与根因，考虑多个假设并排除；
  - 优先级：行动是否按影响/成本排序；
  - 可验证：是否给出观察指标和判断周期（如“3 天后看 CPA 是否回落至 X”）；
  - 风险意识：是否考虑学习阶段重置、预算波动等副作用。
- 若未来接入 LLM 辅助，只能作为“按量规给出的建议性评论”，须明示由 AI 生成、可能出错，并保留参考答案对照；不得伪装成确定分数。

### 3.7 反模式（避免）

| 反模式 | 为什么有害 | 替代做法 |
|---|---|---|
| **为游戏化而游戏化**（连胜焦虑、生命值惩罚、排行榜） | 诱导刷简单题、作弊、焦虑，与有难度复习相冲突（Duolingo 研究/案例） | 进度可视化 = 掌握地图；奖励“完成有难度的复习”和“修正错误”，不罚错 |
| **长文字墙** | 被动阅读低效（Dunlosky：重读/划线低效用），认知负荷高 | 气泡化 + 每 4–6 段必有交互 |
| **卡片化**（把知识切成孤立的定义卡、翻卡即“学完”） | 失去因果链和情境，无法迁移；复习也只练识记 | 以情境与系统为单位；复习用情境题；卡片仅作笔记索引 |
| **伪交互**（只是“点击继续”或点开折叠） | 无认知加工 | 交互必须要求预测、决策、操作或解释 |
| **无假设的“黑箱”模拟器** | 让学习者误以为是 Meta 真实算法 | 固定“假设与简化”卡片 + 作者解读 |
| **假 AI 判分** | 损害信任、误导学习 | 量规 + 参考答案 + 自评 |
| **为难而难** | 缺先备知识的困难是“不合意困难” | 难题前确保前置知识已检索激活；提供提示阶梯 |
| **一刀切 PS-I** | 程序性知识先试错无收益 | 机制/策略先探索；操作步骤直接示范 |
| **只考记忆和界面细节** | 不对应工作能力，易过时 | 考诊断、决策、迁移 |
| **社群/陪伴变成销售漏斗** | 破坏信任（风变社群的转化剧本被拆解报道） | 陪伴只服务学习目标 |
| **内容未审核** | 一道错题即可强化误解（Brilliant） | 专家审核 + 版本日期 + 来源标注 |

---

## 附：未能访问 / 证据缺口
- 风变编程课堂本体（需登录）未能亲身体验；对其“角色/幽默”的描述仅来自低可信二手评测。
- 36氪、知乎原文被拦截，仅用检索摘要。
- Dunlosky 2013、Hattie & Timperley 2007、Freeman 2014 原刊页 403；分别使用作者 AFT 通俗版、公开 PDF 镜像摘要、Brilliant 引用。
- Execute Program、Khan Academy 页面为 JS 渲染，内容来自检索摘要。
- Meta 平台具体阈值（如学习阶段约 50 次转化）需在制作课程时以 Meta 官方帮助中心当期内容核实。
