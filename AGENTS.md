# AGENTS.md · Meta Ads Academy 长期项目约束

> 给未来的 AI 会话 / 协作者。开始任何工作前先读：本文件 → `docs/PROGRESS.md` → `docs/LESSON_STANDARD.md` → `docs/PLAN.md`。

## 项目是什么

一个**个人使用**的交互式 Meta 广告学习产品（不是课程文档网站）。学习者：做市场增长、有数据与广告管理经验，但 Meta 广告零基础；目标是成为能理解机制、制定策略、诊断问题的 Growth Marketer。两个真实业务场景贯穿全课：

- **ToB**：高客单价机器人海外线索获取（代理商、CRM、有效线索、商机、订单）。
- **ToC**：消费级科技新品推广（官网、邮箱订阅、Discord、预购、购买）。

课程中的虚构公司 **Nova Robotics**（Nova Arm = ToB，Nova Pal = ToC）用来承载这两个场景，后续课程继续沿用。

## 沟通语言

**在本项目中，与用户的所有对话一律使用中文**（包括进度说明、提问、总结和工具操作过程中的说明）。专业术语可保留英文。

## 不可违反的约束

1. **固定课程架构**：6 个 Chapter × 5 个 Lesson，名称、顺序、核心主题不得删减/合并/替换（`content/curriculum.ts`，`tests/content.test.ts` 会校验 6×5 结构）。
2. **内容质量第一**：每节课的核心知识必须可追溯到 `resources/` 中的来源；区分 *官方机制* / *行业经验* / *合理推断*；不得编造 Meta 未公开的算法细节；把经验建议写成普遍规律是错误。
3. **诚实标注**：未完成、未核实、未测试的内容必须明确标记（课程状态 `planned/draft/ready`、每课 `caveats`、`docs/PROGRESS.md`）。无法访问的资料来源标记为 INACCESSIBLE，不得假装读过。
4. **真实账户实践安全**：默认只读或未发布草稿；不得引导发布广告、修改运行中广告、调整预算、更改权限或产生费用；权限不足时提供替代练习。
5. **学习者数据永不丢失**：数据以稳定 ID（lessonId / stepId / checkId / questionId / taskId）为键。**已发布的 ID 不得改名或复用**；内容更新只能新增/修改文本。删除题目时，历史作答仍保留（UI 会显示“该题已移除”）。修改数据结构必须在 `server/api.mjs` 的 `migrate()` 中做向后兼容。
6. **开放题不伪造评分**：没有唯一答案的业务题使用评估标准自评 + 参考思路与取舍，不做“AI 打分”。
7. **版权**：资料只保存链接、摘要与简短引用，不复制大段受版权保护的原文。
8. 课程主体用中文，重要专业术语保留英文；以 Meta 当前官方名称为主，并给出旧称对照。

## 工作方式

- 以项目 Owner 方式推进，普通设计/技术选择自主决定；只有真正需要用户决策的问题才询问。
- 课程开发顺序：Lesson 01 已作为样板 → 等用户确认教学标准 → 按 Chapter 顺序逐课开发；每章完成后编写章节综合考核 `content/exams/chXX.ts`；Lesson 30 为毕业项目。
- **每节课的开发流程**见 `docs/LESSON_STANDARD.md`（研究 → 研究记录 → 来源目录 → 内容 → 交互 → 考核 → 自测 → 多角色审查 → 更新 PROGRESS）。
- 完成工作后更新 `docs/PROGRESS.md`（真实状态，不夸大）。

## 代码地图

| 路径 | 作用 |
|---|---|
| `content/schema.ts` | 内容数据结构（课程作者的“契约”） |
| `content/curriculum.ts` | 固定课程架构 + 知识地图（生成 `docs/CURRICULUM.md`） |
| `content/lessons/<id>/index.ts` | 每节课的完整内容（纯数据） |
| `content/exams/<chapterId>.ts` | 章节综合考核（尚未编写；页面已支持） |
| `content/sources.generated.json` | 由 `resources/sources/lesson-XX-sources.md` 生成的资料库，勿手改 |
| `src/widgets/` | 交互组件，按名称注册在 `src/widgets/index.ts`；课程文件通过 `{ type: 'widget', widget: 'Name', props }` 使用 |
| `src/components/`、`src/pages/` | 通用学习体验（步骤播放器、检查题、笔记、考核、复习、资料库、数据） |
| `src/lib/` | 存储（乐观更新 + 离线队列）、评分、掌握度、Markdown 渲染 |
| `server/api.mjs` | 学习数据 API：单 JSON 文件、原子写入、自动备份、导入/导出 |
| `resources/` | 研究记录与资料目录（课程内容的依据） |
| `tests/` | 内容校验、评分、存储、Markdown 测试 |

## 常用命令

```bash
npm run dev              # 开发（含数据 API），http://localhost:5173
npm test                 # 全部测试（内容校验 + 逻辑）
npm run typecheck
npm run build && npm start   # 生产模式，http://localhost:4173
npm run sync:sources     # 修改 resources/sources/*.md 后重新生成资料库
npm run docs:curriculum  # 修改 curriculum.ts 后重新生成 docs/CURRICULUM.md
npm run backup           # 手动备份学习数据
```

注意：本机有文件加密软件，`node_modules/.bin/*` 的 shebang 在 bash 下无法执行，因此 npm scripts 一律用 `node node_modules/...` 显式调用。不要改回 `vite` / `tsc` 简写。测试时用 `MAA_DATA_DIR=/tmp/xxx` 指向临时数据目录，不要污染用户的 `data/`。

## 已知的技术约定

- Markdown 扩展：`[[L01-S03]]` → 资料库引用；`==重点==` → 高亮。粗体由渲染器预处理（修复 CJK 标点导致的 CommonMark 粗体失效）。
- 每个交互组件的状态保存在 `lessons.<id>.widgets.<blockId>`，`done: true` 表示该“关卡”完成；步骤内容按关卡渐进展开。
- 模拟器必须附带“模型假设与局限”说明。
