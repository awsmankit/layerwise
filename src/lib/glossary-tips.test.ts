import { describe, expect, it } from 'vitest';
import { tipsIn } from './glossary-tips';

const terms = [
  { id: 'llm', match: ['large language model', 'LLM'], exact: false },
  { id: 'gan', match: ['GAN'], exact: true },
  { id: 'token', match: ['token'], exact: false },
];
const ids = (text: string) => tipsIn(terms, text).map((t) => t.id);

describe('tipsIn', () => {
  it('keeps terms found by any match string, ignoring case unless exact', () => {
    expect(ids('A **Large Language Model** reads.')).toEqual(['llm']);
    expect(ids('an llm and a gan')).toEqual(['llm']);
    expect(ids('a GAN draws')).toEqual(['gan']);
  });
  it('needs whole words, like the tooltip script', () => {
    expect(ids('tokens and sub-token and token-ish')).toEqual([]);
    expect(ids('one token.')).toEqual(['token']);
  });
});
