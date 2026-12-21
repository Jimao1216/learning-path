import { describe, expect, it } from 'vitest';
import { renderMd } from '../src/lib/md';

describe('renderMd', () => {
  it('renders bold that ends with CJK punctuation before CJK text', () => {
    expect(renderMd('**这个案例的规律：**先查', true)).toBe('<strong>这个案例的规律：</strong>先查');
  });
  it('leaves code untouched and turns citations into library links', () => {
    expect(renderMd('`**x**`', true)).toContain('<code>**x**</code>');
    expect(renderMd('见 [[L01-S03]]', true)).toContain('href="/library#L01-S03"');
  });
});
