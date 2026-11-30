#!/usr/bin/env node
/**
 * Fetches the official feeds in feed-sources.mjs and writes src/data/headlines.json,
 * which the News page lists. Runs daily in the deploy workflow, and by hand with
 * `npm run headlines`. A source that fails keeps its previous entries from the committed
 * file (in CI that is the last commit, not the last run), and if more than half the sources
 * fail the existing file is left alone, so a bad day never thins out the page.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { sources } from './feed-sources.mjs';
import { mostFailed, parseFeed, pick, windowDays } from './feed-lib.mjs';

const OUT = new URL('../src/data/headlines.json', import.meta.url);
const UA = 'LayerwiseHeadlines/1.0 (+https://github.com/awsmankit/layerwise)';

async function load(source) {
  const res = await fetch(source.url, { headers: { 'user-agent': UA, accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml' }, signal: AbortSignal.timeout(45000), redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const items = parseFeed(xml);
  if (items.length === 0) throw new Error('no items found');
  return pick(source, items);
}

let previous = { items: [] };
try {
  previous = JSON.parse(await readFile(OUT, 'utf8'));
} catch {
  /* first run */
}

/** One retry, since a slow feed or a busy network is the usual reason a fetch fails. */
const attempt = async (s) => load(s).catch(() => load(s)).then((items) => ({ items }), (error) => ({ error }));

// a few at a time: dozens of simultaneous requests make the slower hosts time out
const results = [];
let next = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (next < sources.length) {
      const s = sources[next++];
      results.push([s, await attempt(s)]);
    }
  }),
);
const items = [];
const failed = [];
for (const [s, r] of results) {
  if (r.items) items.push(...r.items);
  else {
    failed.push(`${s.id}: ${r.error.message}`);
    // keep this source's last entries, but never past its window
    items.push(...previous.items.filter((i) => i.source === s.id && Date.now() - Date.parse(i.date) <= windowDays(s) * 864e5));
  }
}

if (mostFailed(failed.length, sources.length)) {
  console.error('Most feeds failed; keeping the existing headlines.\n' + failed.join('\n'));
  process.exit(0);
}

const unique = [...new Map(items.map((i) => [i.url, i])).values()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 120);
await writeFile(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), items: unique }, null, 2) + '\n');
console.log(`${unique.length} headlines from ${sources.length - failed.length} of ${sources.length} sources.`);
if (failed.length) console.warn('Failed:\n  ' + failed.join('\n  '));
