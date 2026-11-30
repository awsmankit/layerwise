import { describe, expect, it } from 'vitest';
import { isLocalHref } from './ContinueCard';

describe('the continue link', () => {
  it('only links to a path on this site', () => {
    expect(isLocalHref('/learn/start/what-is-ai/')).toBe(true);
    for (const bad of ['//evil.example/', '/\\evil.example/', 'https://evil.example/', 'javascript:alert(1)', 'learn/x', 42, undefined]) expect(isLocalHref(bad)).toBe(false);
  });
});
