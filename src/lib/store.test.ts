import { beforeEach, describe, expect, it, vi } from 'vitest';
import { readStore } from './store';

beforeEach(() => {
  const m = new Map<string, string>();
  vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) });
});

describe('readStore', () => {
  it('gives the fallback when the stored value has the wrong shape', () => {
    localStorage.setItem('a', '{}');
    expect(readStore<string[]>('a', [])).toEqual([]);
    localStorage.setItem('b', '7');
    expect(readStore('b', '')).toBe('');
    localStorage.setItem('c', 'null');
    expect(readStore('c', {})).toEqual({});
    localStorage.setItem('d', '[1]');
    expect(readStore('d', {})).toEqual({});
  });

  it('gives the stored value when the shape fits, and anything for a null fallback', () => {
    localStorage.setItem('a', '["x"]');
    expect(readStore<string[]>('a', [])).toEqual(['x']);
    localStorage.setItem('b', '"hi"');
    expect(readStore('b', '')).toBe('hi');
    localStorage.setItem('c', '{"k":1}');
    expect(readStore<unknown>('c', null)).toEqual({ k: 1 });
    expect(readStore('missing', 5)).toBe(5);
  });
});
