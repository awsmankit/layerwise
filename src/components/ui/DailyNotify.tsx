import { useEffect, useState } from 'react';
import { readStore, KEYS } from '../../lib/store';
import { withBase } from '../../lib/url';
import { NOTIFY_CACHE, NOTIFY_TAG } from '../../lib/sw-logic.js';
import type { LastLesson } from './ContinueCard';

const CHOICE = 'layerwise:notify';
const DAY = 24 * 60 * 60 * 1000;

type State = 'checking' | 'unsupported' | 'off' | 'on';
// periodicSync is not in the DOM types yet
type SyncReg = ServiceWorkerRegistration & {
  periodicSync: { register(tag: string, o: { minInterval: number }): Promise<void>; unregister(tag: string): Promise<void>; getTags(): Promise<string[]> };
};

const isOn = () => {
  try {
    return localStorage.getItem(CHOICE) === 'on';
  } catch {
    return false;
  }
};

/** When the notification is on, copy the continue lesson into Cache Storage, where the service worker can read it. */
export async function syncContinueForWorker(last: LastLesson | null = readStore<LastLesson | null>(KEYS.last, null)) {
  if (!isOn() || !('caches' in window)) return;
  try {
    const cache = await caches.open(NOTIFY_CACHE);
    const key = withBase('/__notify/continue');
    if (last?.href && last.title) await cache.put(key, new Response(JSON.stringify({ title: last.title, url: withBase(last.href) })));
    else await cache.delete(key);
  } catch {
    /* storage blocked: the notification just leaves out the lesson */
  }
}

/** Opt-in daily notification for the installed app: today’s fun fact, worked out on the device. */
export default function DailyNotify() {
  const [state, setState] = useState<State>('checking');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const ok = 'serviceWorker' in navigator && typeof ServiceWorkerRegistration !== 'undefined' && 'periodicSync' in ServiceWorkerRegistration.prototype && 'Notification' in window;
    if (!ok) return setState('unsupported');
    navigator.serviceWorker
      .getRegistration()
      .then(async (reg) => {
        const tags = reg ? await (reg as SyncReg).periodicSync.getTags() : [];
        setState(tags.includes(NOTIFY_TAG) && Notification.permission === 'granted' ? 'on' : 'off');
      })
      .catch(() => setState('off'));
    syncContinueForWorker();
  }, []);

  async function turnOn() {
    setBusy(true);
    try {
      if ((await Notification.requestPermission()) !== 'granted') {
        return setNote('Notifications are blocked for this site. You can allow them in your browser’s site settings, then try again.');
      }
      const sync = await navigator.permissions.query({ name: 'periodic-background-sync' as PermissionName });
      if (sync.state !== 'granted') {
        return setNote('Your browser allows a daily update only for installed apps. Install Layerwise from the browser menu, open it from your home screen, then try again.');
      }
      const reg = (await navigator.serviceWorker.getRegistration()) as SyncReg | undefined;
      if (!reg) return setNote('The offline helper is not running yet. Reload the page and try again.');
      await reg.periodicSync.register(NOTIFY_TAG, { minInterval: DAY });
      localStorage.setItem(CHOICE, 'on');
      await caches
        .open(NOTIFY_CACHE)
        .then((c) => c.add(withBase('/fun-facts.json')))
        .catch(() => {});
      await syncContinueForWorker();
      setState('on');
      setNote('Daily notification is on. It comes about once a day, at a time your device picks.');
    } catch {
      setNote('That did not work in this browser. Nothing was changed.');
    } finally {
      setBusy(false);
    }
  }

  async function turnOff() {
    setBusy(true);
    try {
      const reg = (await navigator.serviceWorker.getRegistration()) as SyncReg | undefined;
      await reg?.periodicSync.unregister(NOTIFY_TAG);
      localStorage.setItem(CHOICE, 'off');
      await caches.delete(NOTIFY_CACHE);
      setState('off');
      setNote('Daily notification is off.');
    } catch {
      setNote('That did not work in this browser. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="sh-notify" aria-labelledby="sh-notify-h">
      <h2 id="sh-notify-h">Daily notification</h2>
      {state === 'unsupported' ? (
        <p>This works when the site is installed as an app in Chrome, Edge or on Android.</p>
      ) : (
        <>
          <p>
            Get today’s fun fact once a day, and a nudge back to the lesson you were reading. The notification is made on your device; nothing is sent or stored on a server.
          </p>
          {state !== 'checking' && (
            <p className="sh-notify-row">
              <span>
                Now: <b>{state === 'on' ? 'on' : 'off'}</b>
              </span>
              {state === 'on' ? (
                <button type="button" className="btn quiet" onClick={turnOff} disabled={busy}>
                  Turn off
                </button>
              ) : (
                <button type="button" className="btn" onClick={turnOn} disabled={busy}>
                  Turn on
                </button>
              )}
            </p>
          )}
        </>
      )}
      <p className="sh-note" role="status" aria-live="polite">
        {note}
      </p>
    </section>
  );
}
