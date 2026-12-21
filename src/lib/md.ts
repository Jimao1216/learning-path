import { marked } from 'marked';

marked.setOptions({ gfm: true, breaks: false });

/**
 * Markdown renderer for trusted course content.
 * Extra syntax: [[L01-S03]] → citation chip linking to the resource library.
 * ==text== → highlighted key term.
 */
export function renderMd(md: string, inline = false): string {
  const withCites = md
    .replace(/\[\[([A-Z0-9-]+)\]\]/g, (_m, id) => `<a class="cite" href="/library#${id}" title="来源 ${id}">${id}</a>`)
    .replace(/==([^=]+)==/g, '<mark>$1</mark>')
    // CommonMark flanking rules break bold that ends in CJK punctuation followed by CJK text
    // (e.g. "**结论：**正文"), so convert bold spans outside code blocks explicitly.
    .split(/(```[\s\S]*?```|`[^`\n]*`)/g)
    .map((part, i) => (i % 2 === 1 ? part : part.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')))
    .join('');
  const html = inline ? (marked.parseInline(withCites) as string) : (marked.parse(withCites) as string);
  return html.replace(/<a href="http/g, '<a target="_blank" rel="noreferrer" href="http');
}
