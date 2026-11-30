import { useEffect } from 'react';
import { useStore, KEYS } from '../../lib/store';
import { withBase } from '../../lib/url';
import { syncContinueForWorker } from './DailyNotify';

export type LastLesson = { href: string; title: string };

/** A path on this site, never another site: "//x" and "/\x" both leave it. */
export const isLocalHref = (href: unknown): href is string => typeof href === 'string' && /^\/(?![/\\])/.test(href);

/** "Pick up where you left off", from the last lesson this browser opened. */
export default function ContinueCard() {
  const [last] = useStore<LastLesson | null>(KEYS.last, null);
  // only does something when the daily notification is on
  useEffect(() => void syncContinueForWorker(last), [last]);
  // An empty fragment, not null: the server render always has no saved lesson, and
  // Astro only recognises a React island by the element it returns. With null it
  // falls back to calling this as a plain function, and useStore logs "Invalid hook call".
  if (!last || !isLocalHref(last.href)) return <></>;
  return (
    <a className="continue" href={withBase(last.href)}>
      <span className="continue-dot" aria-hidden="true" />
      <span>
        <small>Continue where you left off</small>
        <b>{last.title}</b>
      </span>
    </a>
  );
}
