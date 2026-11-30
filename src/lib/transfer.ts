/**
 * Moving progress between browsers without a server. A snapshot of what this browser
 * stores is packed into a link's fragment (the part after #, which a browser never
 * sends to a server), and opening that link elsewhere offers to merge it in.
 */

import { mergeReview } from './review';
import { KEYS } from './store';

export type Snapshot = Record<string, unknown>;

type QuizBest = Record<string, { score: number; total: number }>;
type GameRecord = { best?: number; plays?: number; stars?: number };

const toB64 = (bytes: Uint8Array) => {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const fromB64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

/** A real restore link is a few kilobytes. These caps stop a crafted one from freezing the page. */
export const MAX_CODE = 200_000;
export const MAX_JSON = 2_000_000;

/** Runs bytes through a (de)compression stream, giving up once the output passes `limit` bytes. */
async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream, limit = Infinity): Promise<Uint8Array> {
  const reader = new Blob([bytes as BlobPart]).stream().pipeThrough(stream).getReader();
  const parts: Uint8Array[] = [];
  let size = 0;
  for (let r = await reader.read(); !r.done; r = await reader.read()) {
    size += r.value.length;
    if (size > limit) {
      void reader.cancel();
      throw new Error('too big');
    }
    parts.push(r.value);
  }
  return new Uint8Array(await new Blob(parts as BlobPart[]).arrayBuffer());
}

/** A compact code for a snapshot: gzip where the browser can, plain otherwise. */
export async function encodeSnapshot(data: Snapshot): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  if (typeof CompressionStream !== 'undefined') return 'g.' + toB64(await pipe(bytes, new CompressionStream('gzip')));
  return 'p.' + toB64(bytes);
}

/** Reads a code back. Throws if it is not one of ours. */
export async function decodeSnapshot(code: string): Promise<Snapshot> {
  if (code.length > MAX_CODE) throw new Error('too long');
  const [kind, body] = [code.slice(0, 2), code.slice(2)];
  if (kind !== 'g.' && kind !== 'p.') throw new Error('unknown code');
  let bytes: Uint8Array = fromB64(body);
  if (kind === 'g.') bytes = await pipe(bytes, new DecompressionStream('gzip'), MAX_JSON);
  const data = JSON.parse(new TextDecoder().decode(bytes));
  if (!data || typeof data !== 'object' || data.site !== 'Layerwise') throw new Error('not a Layerwise snapshot');
  return data as Snapshot;
}

const TRANSFER_KEYS = new Set<string>([...Object.values(KEYS), 'layerwise:interview']);
/** The keys a progress snapshot carries; anything else in a restore link is ignored. */
export const isTransferKey = (k: string) => TRANSFER_KEYS.has(k) || k.startsWith('layerwise:project:');

const ratio = (q?: { score: number; total: number }) => (q && q.total ? q.score / q.total : -1);

/**
 * Combine what another browser knows with what this one knows, never losing either:
 * lessons done and labs done are joined, review cards keep the later answer (and the higher box on a tie), the better quiz score and the higher game score win, and
 * a single setting (path, last lesson, theme) is taken from here unless it is unset.
 */
export function mergeSnapshots(local: Snapshot, incoming: Snapshot): Snapshot {
  const out: Snapshot = {};
  const keys = new Set([...Object.keys(local), ...Object.keys(incoming)].filter(isTransferKey));
  for (const k of keys) {
    const a = local[k] ?? null;
    const b = incoming[k] ?? null;
    if (a === null) out[k] = b;
    else if (b === null) out[k] = a;
    else if ((k === 'layerwise:done' || k === 'layerwise:labs') && Array.isArray(a) && Array.isArray(b)) out[k] = [...new Set([...a, ...b])];
    else if (k === 'layerwise:quiz') {
      const merged: QuizBest = { ...(a as QuizBest) };
      for (const [id, q] of Object.entries(b as QuizBest)) if (ratio(q) > ratio(merged[id])) merged[id] = q;
      out[k] = merged;
    } else if (k === 'layerwise:review') {
      out[k] = mergeReview(a, b);
    } else if (k === 'layerwise:games') {
      const merged: Record<string, GameRecord> = { ...(a as Record<string, GameRecord>) };
      for (const [id, g] of Object.entries(b as Record<string, GameRecord>)) {
        const m = merged[id] ?? {};
        merged[id] = { ...m, best: Math.max(m.best ?? 0, g.best ?? 0), plays: Math.max(m.plays ?? 0, g.plays ?? 0), ...(m.stars || g.stars ? { stars: Math.max(m.stars ?? 0, g.stars ?? 0) } : {}) };
      }
      out[k] = merged;
    } else out[k] = a;
  }
  return out;
}

/**
 * Keys a learner creates per lab or project: the code they wrote in a lab and the
 * ticks on a project checklist. They go in the downloaded file, but not in a restore
 * link, because the code of thirteen labs would make the link far too long.
 */
export function perItemKeys(storage: Pick<Storage, 'length' | 'key'>, withCode: boolean): string[] {
  const out: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i);
    if (!k) continue;
    if (k.startsWith('layerwise:project:') || (withCode && k.startsWith('layerwise:lab-code:'))) out.push(k);
  }
  return out;
}
