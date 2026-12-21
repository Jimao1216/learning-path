import { useNavigate } from 'react-router-dom';
import { renderMd } from '../lib/md';
import type { MouseEvent } from 'react';

export function Markdown({ md, inline, className }: { md: string; inline?: boolean; className?: string }) {
  const navigate = useNavigate();
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a');
    const href = a?.getAttribute('href');
    if (href && href.startsWith('/')) {
      e.preventDefault();
      navigate(href);
    }
  };
  const html = renderMd(md, inline);
  return inline ? (
    <span className={className} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    <div className={`md ${className ?? ''}`} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
