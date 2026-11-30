import { describe, expect, it } from 'vitest';
import { lessonsAfter } from './PathNext';
import { paths } from '../../data/paths';

describe('lessonsAfter', () => {
  it('keeps only the lesson that follows the current one in a path', () => {
    const steps = paths.newcomer.steps;
    const cur = steps[0].kind === 'lesson' ? steps[0].key : '';
    const nxt = steps[1].kind === 'lesson' ? steps[1].key : '';
    const index = { [cur]: { title: 'A', href: '/a/' }, [nxt]: { title: 'B', href: '/b/' }, 'x/other': { title: 'C', href: '/c/' } };
    expect(lessonsAfter(cur, index)).toEqual({ [nxt]: { title: 'B', href: '/b/' } });
    expect(lessonsAfter('x/not-on-a-path', index)).toEqual({});
  });
});
