// Regenerates content/sources.generated.json from the markdown catalogs in resources/sources/.
// The markdown files are the single source of truth; run `npm run sync:sources` after editing them.
// Supported: files named lesson-XX-sources.md with a catalog table
// | ID | 标题 | 发布方 | URL | 状态 | 可靠性 |  and per-source sections "### L01-S01 ..." with bullet points.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'resources/sources');
const out = [];

for (const f of fs.readdirSync(dir).filter((f) => /^lesson-\d+-sources\.md$/.test(f)).sort()) {
  const lessonId = 'l' + f.match(/lesson-(\d+)/)[1];
  const text = fs.readFileSync(path.join(dir, f), 'utf8');
  const accessed = text.match(/访问日期[：:]\s*[^\d]*(\d{4}-\d{2}-\d{2})/)?.[1] ?? 'unknown';
  const sections = {};
  for (const sec of text.split(/\n### /).slice(1)) {
    const head = sec.split('\n')[0];
    const first = head.match(/^([A-Z0-9]+)-S(\d+)/);
    if (!first) continue;
    // Headings may group sources: "### L01-S10 / S11 / S12 ..."
    const ids = [`${first[1]}-S${first[2]}`, ...[...head.matchAll(/\/\s*S(\d+)/g)].map((m) => `${first[1]}-S${m[1]}`)];
    let bullets = [...sec.matchAll(/^\s+-\s+(.+)$/gm)].map((m) => m[1]);
    if (!bullets.length) bullets = [...sec.matchAll(/^-\s+(?!状态|支持结论)(.+)$/gm)].map((m) => m[1]);
    const summary = bullets.slice(0, 3).map((b) => b.replace(/\*\*/g, '').trim()).join(' ');
    for (const id of ids) sections[id] ??= summary;
  }
  for (const line of text.split('\n')) {
    const cells = line.split('|').map((c) => c.trim());
    if (!/^[A-Z0-9]+-S\d+$/.test(cells[1] ?? '')) continue;
    const [, id, title, publisher, urlCell, statusCell, kindCell] = cells;
    const url = (urlCell.match(/https?:\/\/[^\s;]+/) ?? [''])[0];
    if (!url) continue; // no locatable URL – kept only in the markdown research log
    const status = statusCell.includes('✅') ? 'accessed' : statusCell.includes('🟡') ? 'search-only' : 'inaccessible';
    const kind = kindCell.includes('官方') ? '官方' : kindCell.includes('研究') ? '研究' : '行业经验';
    out.push({ id, title, url, publisher, kind, status, accessed, summary: sections[id] ?? '', lessons: [lessonId] });
  }
}

fs.writeFileSync(path.join(root, 'content/sources.generated.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`Wrote ${out.length} sources to content/sources.generated.json`);
