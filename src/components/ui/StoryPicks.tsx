import { useState } from 'react';
import { Root } from '../viz/shared';
import { cardStyle } from '../../lib/color';
import { cycleSwatch } from '../../lib/palette';
import { shortDay } from '../../lib/dates';
import { linkedInPostUrl, sharesToApps } from '../../lib/url';
import { postText, stories, storiesChecked } from '../../data/ai-stories';
import { styleObject } from './CaseList';

const KIND = { deal: 'Deal', use: 'AI at work' } as const;

/** Hand-checked AI deals and uses, each with a post ready for LinkedIn. */
export default function StoryPicks() {
  const [note, setNote] = useState('');

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setNote('Post copied.');
    } catch {
      setNote('Could not copy. Open the source and write the post by hand.');
    }
  };

  return (
    <Root>
      <p className="viz-cap" style={{ margin: '0 0 1rem' }}>
        Read and written up on {shortDay(storiesChecked)}. Numbers are the source’s own; press stories are reports, not company statements.
      </p>
      <p role="status" aria-live="polite" className="viz-cap" style={{ margin: '0 0 0.8rem', minHeight: '1.2em' }}>
        {note}
      </p>
      <div className="lp-grid lp-grid-3">
        {stories.map((s, i) => (
          <article key={s.url} className="lp-card lp-card-col" style={styleObject(cardStyle(cycleSwatch(i)))}>
            <span className="lp-body">
              <p style={{ margin: 0 }}>
                <span className="lp-chip" style={{ marginTop: 0 }}>{KIND[s.kind]}</span> {shortDay(s.date)}
              </p>
              <h3 style={{ fontSize: '1.1rem' }}>{s.title}</h3>
              <p>{s.what}</p>
              <p>
                <strong>Why it matters:</strong> {s.benefit}
              </p>
              <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
                {s.numbers.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              <p>
                <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                  {s.source}
                  {s.press ? ' (press)' : ''}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </span>
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
              <a className="btn" href={linkedInPostUrl(postText(s))} target="_blank" rel="noopener noreferrer" onClick={(e) => {
                  if (!sharesToApps()) return setNote('LinkedIn is opening with the post filled in.');
                  e.preventDefault();
                  navigator.share({ text: postText(s) }).catch(() => {}); // a rejection means the person closed the menu
                }}>
                Post on LinkedIn
                <span className="sr-only">: {s.title}</span>
              </a>
              <button type="button" className="btn quiet" onClick={() => copy(postText(s))}>
                Copy post
                <span className="sr-only">: {s.title}</span>
              </button>
            </span>
          </article>
        ))}
      </div>
    </Root>
  );
}
