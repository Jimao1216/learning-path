# 教学标准 · 每节课的设计规范与交付检查清单

> 依据：`resources/research/learning-experience-research.md`（风变编程、Brilliant、学习科学研究）。Lesson 01 是该标准的样板实现。

## 1. 教学法（为什么这样设计）

| 原则 | 在课程中的做法 | 依据 |
|---|---|---|
| 从真实决策倒推（Action Mapping） | 每节课的目标是“投放者真实要做的判断”，不是要背的定义 | Cathy Moore |
| 先尝试，再讲解 | 每课以情境 + “先猜一猜”开场；预测错误会提升后续学习效果。流程类知识则直接讲 | Brilliant；Kapur 的 productive failure |
| 小步、对话式、频繁输入 | 对话气泡 + 短段落；每 1–2 屏必须出现一次真实输入（检查题、写下想法、交互） | 风变编程；Cognitive Load Theory |
| 先看后果，再解释 | 模拟器先展示结果，再总结规律；**必须附“模型假设与局限”** | Explorable Explanations |
| 主动回忆与写作 | `reveal` 块要求先写再看参考；课末要求用自己的话总结到笔记 | Retrieval practice；Elaborative interrogation |
| 有教学价值的反馈 | 每个选项都有自己的反馈（错在哪 / 为什么常见 / 正确思路）；正确选项也要解释原因 | Hattie & Timperley |
| 掌握学习 + 间隔复习 | 80% 掌握线；错题本 + 只练错题；通过后 1 天 / 1 周 / 3 周 / 2 月提示重测 | Bloom；Dunlosky 2013 |
| 迁移 | 考核中至少一道题换情境（新公司、新业务形态） | — |

**避免**：为交互而交互、长文本墙、把知识点做成卡片墙、连胜/排行榜/扣生命值、黑盒模拟器、考界面细节记忆、未经核实的“行业秘诀”。

## 2. 每节课的固定结构（对应 `content/schema.ts`）

1. `objectives`：3–5 个可检验的学习目标（动词：说明 / 判断 / 设计 / 诊断）。
2. `scenario`：贯穿本课的 Nova Robotics 情境（ToB 和/或 ToC）。
3. `steps`（7–10 步，30–45 分钟）：典型顺序 = hook（冲突+预测）→ learn（机制）→ explore（模拟/决策）→ case（ToB/ToC 迁移）→ 诊断 → wrap（回到开头的问题，写出自己的答案）。
4. `practice`：真实后台只读/草稿任务 + `safety` 规则 + `fallback` 替代练习。
5. `quiz`：12–15 题，必须覆盖 **机制、应用、数据分析、诊断、策略、迁移**（测试会校验），至少 1 道开放题（rubric + reference）；每题有 `explanation` 和 `reviewStepId`。
6. `summary`：一句话心智模型 + 5–8 条核心要点。
7. `readings`：3–6 条延伸阅读（必须在资料目录中）。
8. `caveats`：本课简化、推断、未核实之处。

## 3. 开发流程

1. **研究**：优先 Meta Business Help Center / Blueprint / Developers / Engineering 博客，其次 Jon Loomer 等可靠从业者。先看 `resources/sources/curriculum-source-index.md` 的初始索引和“关键待核实事实”。
2. 写 `resources/research/lesson-XX-research.md`（问题、已核实事实+来源、争议点、近期变化、无法核实、教学启示）。
3. 写 `resources/sources/lesson-XX-sources.md`（目录表 `| ID | 标题 | 发布方 | URL | 状态 | 可靠性 |` + 每条摘要），运行 `npm run sync:sources`。
4. 写 `content/lessons/lXX/index.ts`；需要新交互时在 `src/widgets/` 新建并注册（同时加入 `tests/content.test.ts` 的 WIDGETS 列表）。
5. 把 `curriculum.ts` 中该课 `status` 改为 `ready`，运行 `npm run docs:curriculum`。
6. `npm test && npm run typecheck`，然后在浏览器中**完整走一遍**（用临时数据目录）。
7. 多角色审查（广告专家 / 教学设计 / 产品 / 学习者），修复后更新 `docs/PROGRESS.md`。

## 4. 交付检查清单（每节课）

- [ ] 每个核心事实都有 `[[来源ID]]`，测试确认引用都存在
- [ ] 推断与经验已明确标注，`caveats` 完整
- [ ] 解释了“为什么”（机制），而不只是“是什么”
- [ ] 零基础能循序渐进跟上；没有未解释就使用的术语
- [ ] 每个交互都在帮助建立一个具体认知，且有假设说明
- [ ] 每个选项都有有价值的反馈
- [ ] 考核覆盖 6 个维度，干扰项没有“也说得通”的歧义
- [ ] ToB 与 ToC 都有迁移
- [ ] 真实后台练习安全、有替代方案
- [ ] 浏览器实测：渐进展开、保存、刷新恢复、考核、错题重练
