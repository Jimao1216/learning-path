/**
 * Lesson highlights: the learner selects text inside rendered lesson markdown; we store the exact
 * selected string per step and re-apply it as <mark class="hl"> on every render.
 * Only text inside `.md` containers (markdown rendered via innerHTML) is touched — never React-managed controls.
 */
export interface Highlight {
  stepId: string;
  text: string;
  at: string;
}

const SKIP = 'button, textarea, input, .opt, .chip, .check-kind, .verdict';

function mdRoots(container: HTMLElement): HTMLElement[] {
  return [...container.querySelectorAll<HTMLElement>('.md')].filter((el) => !el.closest(SKIP) && !el.parentElement?.closest('.md'));
}

function textNodes(root: HTMLElement): Text[] {
  const out: Text[] = [];
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) out.push(n as Text);
  return out;
}

export function clearHighlights(container: HTMLElement) {
  for (const m of [...container.querySelectorAll('mark.hl')]) {
    const parent = m.parentNode!;
    while (m.firstChild) parent.insertBefore(m.firstChild, m);
    parent.removeChild(m);
    parent.normalize();
  }
}

/** Wraps every stored highlight (first occurrence) in a <mark class="hl" data-hl="id">. */
export function applyHighlights(container: HTMLElement, items: [string, Highlight][]) {
  clearHighlights(container);
  if (!items.length) return;
  const roots = mdRoots(container);
  for (const [id, h] of items) {
    for (const root of roots) {
      const nodes = textNodes(root);
      const full = nodes.map((n) => n.data).join('');
      const start = full.indexOf(h.text);
      if (start < 0) continue;
      const end = start + h.text.length;
      let pos = 0;
      for (const node of nodes) {
        const nStart = pos;
        const nEnd = pos + node.data.length;
        pos = nEnd;
        if (nEnd <= start || nStart >= end || node.parentElement?.closest('a.cite')) continue;
        const from = Math.max(start, nStart) - nStart;
        const to = Math.min(end, nEnd) - nStart;
        const target = from > 0 ? node.splitText(from) : node;
        if (to - from < target.data.length) target.splitText(to - from);
        const mark = document.createElement('mark');
        mark.className = 'hl';
        mark.dataset.hl = id;
        target.parentNode!.insertBefore(mark, target);
        mark.appendChild(target);
      }
      break;
    }
  }
}

/** Returns the selection if it lies within a single lesson markdown block. */
export function readSelection(container: HTMLElement): { text: string; rect: DOMRect; inMd: boolean } | null {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;
  const range = sel.getRangeAt(0);
  if (!container.contains(range.commonAncestorContainer)) return null;
  const anc = range.commonAncestorContainer instanceof Element ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement;
  if (!anc || anc.closest(SKIP)) return null;
  const text = range.toString();
  if (text.trim().length < 2) return null;
  const md = anc.closest('.md');
  return { text, rect: range.getBoundingClientRect(), inMd: !!md && mdRoots(container).includes(md.closest('.md') as HTMLElement) };
}

/** Builds the note entry: the quote plus where it came from. */
export function quoteMarkdown(text: string, where: { lessonLabel: string; stepLabel: string; href: string }) {
  const ids = [...new Set([...text.matchAll(/L\d{2}-S\d{2,3}/g)].map((m) => m[0]))];
  const clean = text.replace(/\s*L\d{2}-S\d{2,3}\s*/g, ' ').replace(/[ \t]+/g, ' ').trim();
  const body = clean.split(/\n+/).map((l) => `> ${l.trim()}`).join('\n');
  const src = ids.length ? ` · 来源：${ids.map((i) => `[${i}](/library#${i})`).join(' ')}` : '';
  return `${body}\n>\n> —— ${where.lessonLabel} · ${where.stepLabel} · [回到原文](${where.href})${src}`;
}
