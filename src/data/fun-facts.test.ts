import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { funFactFor, funFacts } from './fun-facts';

describe('fun facts', () => {
  it('each fact has text and a source that resolves', () => {
    for (const f of funFacts) {
      expect(f.text.length).toBeGreaterThan(20);
      expect(f.text).not.toMatch(/[–—]/);
      const m = f.source.url.match(/^\/learn\/(.+)\/$/);
      if (m) expect(existsSync(`src/content/lessons/${m[1]}.mdx`), f.source.url).toBe(true);
      else expect(f.source.url).toMatch(/^https?:\/\//);
    }
  });

  it('shows every fact once per round, in a different order each round', () => {
    const n = funFacts.length;
    for (const r of [-1, 0, 1, 7]) {
      const round = Array.from({ length: n }, (_, i) => funFactFor(r * n + i));
      expect(new Set(round).size).toBe(n);
    }
    const first = Array.from({ length: n }, (_, i) => funFactFor(i));
    const second = Array.from({ length: n }, (_, i) => funFactFor(n + i));
    expect(second).not.toEqual(first);
    expect(funFactFor(5)).toBe(funFactFor(5));
  });
});
