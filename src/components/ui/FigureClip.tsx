import { useState } from 'react';
import { HERO_SCENES, pickScene } from '../../lib/hero-scenes';
import { withBase } from '../../lib/url';

/** The home page's figure for a day as a short video (recorded by scripts/render-figure-clips.mjs), ready to post. */
export default function FigureClip({ day, siteUrl }: { day: number; siteUrl: string }) {
  const [note, setNote] = useState('');
  const scene = pickScene(day, HERO_SCENES);
  const src = withBase(`/figure-clips/${scene.id}.mp4`);
  const fileName = `layerwise-figure-${scene.id}.mp4`;
  const caption = `${scene.title}, step by step 👇\n\n${scene.caption}\n\nPlay with it yourself, and read how it works: ${siteUrl}/learn/${scene.lesson}/\n\nWhich step surprised you?\n\n#AI #LearnAI #MachineLearning`;

  const download = () => {
    const a = document.createElement('a');
    a.href = src;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setNote('Caption copied.');
    } catch {
      setNote('Could not copy. Select the caption below and copy it by hand.');
    }
  };

  return (
    <section className="sh-clip" aria-labelledby="sh-clip-h">
      <h2 id="sh-clip-h">Moving figure of the day</h2>
      <p>The figure from the home page, playing through every step. A short video to post on LinkedIn (4:5, no sound): download it, copy the caption, and add both to a new post.</p>
      <video key={src} className="sh-clip-video" src={src} muted loop playsInline controls preload="metadata" aria-label={scene.alt} />
      <div className="sh-actions">
        <button type="button" className="btn" onClick={download}>
          Download video
        </button>
        <button type="button" className="btn quiet" onClick={copy}>
          Copy caption
        </button>
      </div>
      <p className="sh-note" role="status" aria-live="polite">
        {note}
      </p>
      <pre className="sh-pre">{caption}</pre>
    </section>
  );
}
