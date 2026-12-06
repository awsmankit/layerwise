import { describe, expect, it } from 'vitest';
import { postText, stories } from './ai-stories';

describe('ready-to-post stories', () => {
  it('each has an https source, a date and at least one number', () => {
    for (const s of stories) {
      expect(s.url).toMatch(/^https:\/\//);
      expect(s.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(s.numbers.length).toBeGreaterThan(0);
    }
  });

  it('posts fit LinkedIn (3,000 characters) and end with the source link', () => {
    for (const s of stories) {
      const t = postText(s);
      expect(t.length).toBeLessThan(3000);
      expect(t.endsWith(s.url)).toBe(true);
      expect(t).toContain(s.press ? 'As reported by' : 'own announcement');
    }
  });
});
