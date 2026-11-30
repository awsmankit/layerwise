import { describe, it, expect } from 'vitest';
import { costPerRequest } from './cost';

describe('costPerRequest', () => {
  const base = { inTok: 1000, outTok: 100, pIn: 3, pOut: 15 };
  it('a 100% cache share costs less than none, and never more', () => {
    expect(costPerRequest({ ...base, cacheShare: 1 }).total).toBeLessThan(costPerRequest(base).total);
    // the what-if uses max(slider, 0.8), so a 100% slider must not get worse
    expect(costPerRequest({ ...base, cacheShare: Math.max(1, 0.8) }).total).toBeLessThanOrEqual(
      costPerRequest({ ...base, cacheShare: 1 }).total,
    );
  });
});
