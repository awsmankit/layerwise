type Tip = { match: string[]; exact: boolean };

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Keeps only the glossary terms that can appear in this text. Same pattern as the tooltip script in GlossaryTips.astro. */
export function tipsIn<T extends Tip>(terms: T[], text: string): T[] {
  return terms.filter((t) => t.match.some((m) => new RegExp('(^|[^A-Za-z0-9-])(' + esc(m) + ')(?![A-Za-z0-9-])', t.exact ? '' : 'i').test(text)));
}
