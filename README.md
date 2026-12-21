# Meta Ads Academy

一个个人使用的**交互式 Meta 广告学习平台**：6 章 30 课，从 Meta 商业生态一路学到完整投放策略。通过情境、预测、模拟、决策、诊断和即时反馈来学习，而不是阅读长篇课件。

## 快速开始

需要 Node.js 20+（开发环境使用 Node 24）。

```bash
npm install
npm run dev        # 打开 http://localhost:5173
```

日常使用也可以用生产模式（更快）：

```bash
npm run build
npm start          # 打开 http://localhost:4173
```

打开网站即可从上次学到的步骤继续。

## 使用说明

- **课程**：首页是完整目录与掌握状态。每节课 = 分步学习 → 实操练习 → 课后考核 → 总结与延伸阅读。
- **笔记**：课程页右侧，Markdown，自动保存。“笔记”页可集中搜索、导出 Markdown。
- **复习**：错题本（答对后自动移出）+ 间隔复习提醒（通过考核后 1 天 / 1 周 / 3 周 / 2 个月）。
- **资料库**：每节课的来源，标明官方机制 / 行业经验 / 研究及访问状态；课程正文中的蓝色来源标签可直接跳转。
- **我的数据**：导出 / 导入完整备份。

## 学习数据与备份

- 所有学习数据保存在本机 `data/learner-data.json`（不纳入版本控制）。
- 每小时自动备份到 `data/backups/`（保留最近 40 份）；导入前也会自动备份；文件损坏时自动从最新备份恢复并保留损坏副本。
- 手动备份：`npm run backup`，或在“我的数据”页导出 JSON。
- 课程内容更新不会影响学习数据（数据按稳定 ID 存储）。

## 项目结构

```
content/      课程内容（纯数据）：curriculum.ts、lessons/<id>/index.ts、schema.ts
src/          学习平台（React）：pages、components、widgets（交互组件）、lib
server/       本地学习数据 API（JSON 文件存储）
resources/    研究记录与资料目录（课程内容依据）
docs/         课程知识地图、教学标准、产品与技术方案、开发进度
tests/        内容校验与逻辑测试
data/         你的学习数据（自动生成）
```

## 开发命令

| 命令 | 作用 |
|---|---|
| `npm test` | 运行所有测试（含课程内容质量校验） |
| `npm run typecheck` | 类型检查 |
| `npm run sync:sources` | 由 `resources/sources/lesson-XX-sources.md` 生成资料库 |
| `npm run docs:curriculum` | 由 `content/curriculum.ts` 生成 `docs/CURRICULUM.md` |

开发新课程请先读 [AGENTS.md](AGENTS.md) 和 [docs/LESSON_STANDARD.md](docs/LESSON_STANDARD.md)。当前进度见 [docs/PROGRESS.md](docs/PROGRESS.md)。
