// Records each home-page figure as a 1080x1350 MP4 (one full loop) into public/figure-clips/<id>.mp4.
// Needs `npm run dev` running, ffmpeg on the PATH, and Playwright (not a dependency of the site):
//   PLAYWRIGHT=/path/to/playwright/index.mjs node scripts/render-figure-clips.mjs [scene-id ...]
// Re-run it for any scene you add or change; a test checks every scene has a clip.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const BASE = process.env.BASE ?? 'http://localhost:4321';
const OUT = path.resolve('public/figure-clips');
const FPS = 30;
// one loop: HeroScenes WAIT sums to 13300 ms; HeroFlow is 1500+1900+1900 + 7 pieces x 340 + 500 + 2800
const loopMs = (id) => (id === 'chatbot' ? 10980 : 13300);

const src = fs.readFileSync('src/lib/hero-scenes.ts', 'utf8');
const all = [...src.matchAll(/^\s{2,4}id: '([a-z0-9-]+)',$/gm)].map((m) => m[1]);
const ids = process.argv.slice(2).length ? process.argv.slice(2) : all;
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
for (const id of ids) {
  const ctx = await browser.newContext({ viewport: { width: 400, height: 500 }, deviceScaleFactor: 2.7, colorScheme: 'light', reducedMotion: 'no-preference', serviceWorkers: 'block' });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date('2026-01-01T09:00:00') });
  await page.clock.pauseAt(new Date('2026-01-01T09:00:01')); // time moves only when a frame asks
  await page.goto(`${BASE}/clip/${id}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const clip = page.locator('.clip');
  await clip.waitFor();
  const file = path.join(OUT, `${id}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '24', '-preset', 'slow', '-movflags', '+faststart', '-an', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const frames = Math.round((loopMs(id) / 1000) * FPS);
  for (let i = 0; i < frames; i++) {
    ff.stdin.write(await clip.screenshot({ type: 'jpeg', quality: 92, animations: 'allow' }));
    await page.clock.runFor(1000 / FPS);
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', (c) => (c ? rej(new Error(`ffmpeg failed on ${id}`)) : res())));
  console.log(`${id}: ${frames} frames, ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
  await ctx.close();
}
await browser.close();
