import { beforeEach, describe, expect, it, vi } from 'vitest';
import { markDone } from './shared';
import { KEYS, readStore } from '../../lib/store';

beforeEach(() => {
  const m = new Map<string, string>();
  vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) });
  vi.stubGlobal('window', new EventTarget());
});

describe('markDone', () => {
  it('saves through the shared store, so every useStore reader of the done list hears it', () => {
    const heard: string[] = [];
    window.addEventListener('layerwise:store', (e) => heard.push((e as CustomEvent<string>).detail));
    markDone('start/a');
    markDone('start/a');
    expect(readStore(KEYS.done, [])).toEqual(['start/a']);
    expect(heard).toContain(KEYS.done);
  });
});
