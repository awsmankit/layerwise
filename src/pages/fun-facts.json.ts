import type { APIRoute } from 'astro';
import { funFactFor } from '../data/fun-facts';
import { dayIndexOf, isoOf } from '../lib/daily-card';

/**
 * The fun fact for each day from yesterday (time zones behind UTC) to 400 days ahead, for the service worker's
 * daily notification. Dates are UTC from the build day; the site is rebuilt daily.
 */
export const GET: APIRoute = () => {
  const n = new Date();
  const today = dayIndexOf(n.getUTCFullYear(), n.getUTCMonth() + 1, n.getUTCDate());
  const out: Record<string, { text: string; label: string }> = {};
  for (let d = today - 1; d <= today + 400; d++) {
    const f = funFactFor(d);
    out[isoOf(d)] = { text: f.text, label: f.source.label };
  }
  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
