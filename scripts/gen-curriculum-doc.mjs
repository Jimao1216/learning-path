// Generates docs/CURRICULUM.md from content/curriculum.ts (single source of truth).
// Node 24 strips TypeScript types natively.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { curriculum } = await import(path.join(root, 'content/curriculum.ts'));
const STATUS = { ready: '✅ 已上线', draft: '🛠 开发中', planned: '⏳ 待开发' };

let md = `# Curriculum · 固定课程架构与知识地图

> 由 \`npm run docs:curriculum\` 从 \`content/curriculum.ts\` 自动生成，请勿手动编辑。
> 6 个 Chapter、30 个 Lesson 的名称、顺序和核心主题固定不变（见 AGENTS.md）。待开发课程的知识点/目标/交互为**草案**，开发时需重新研究核实。

`;
for (const c of curriculum.chapters) {
  md += `## Chapter ${String(c.number).padStart(2, '0')}｜${c.title}\n\n**学习成果：** ${c.outcome}\n\n`;
  for (const l of c.lessons) {
    md += `### Lesson ${String(l.number).padStart(2, '0')}：${l.title}　${STATUS[l.status]}\n\n> ${l.tagline}\n\n`;
    md += `- **知识点：**\n${l.knowledge.map((k) => `  - ${k}`).join('\n')}\n`;
    md += `- **学习目标：**\n${l.objectives.map((k) => `  - ${k}`).join('\n')}\n`;
    md += `- **核心交互：** ${l.interaction}\n`;
    if (l.prerequisites?.length) md += `- **前置：** ${l.prerequisites.join(', ')}\n`;
    md += `- **预计时长：** ${l.estMinutes} 分钟\n\n`;
  }
}
fs.writeFileSync(path.join(root, 'docs/CURRICULUM.md'), md);
console.log('Wrote docs/CURRICULUM.md');
