import { useState } from 'react';
import { Root } from './shared';
import { runPython } from '../../lib/py-runner';

/** Runnable examples. Each one does real arithmetic in the browser with Python. */
const SNIPPETS: { title: string; code: string }[] = [
  {
    title: 'Parameters from the architecture',
    code: `# Rough parameter count for a decoder-only transformer.
# Per layer: attention (4 * d^2) and a feed-forward block (8 * d^2 for a 4x MLP).
# Embeddings add vocab * d. This ignores biases and norms, so it is an estimate.
def params(layers, d, vocab):
    per_layer = 12 * d * d
    return layers * per_layer + vocab * d

for name, L, d, v in [("small", 12, 768, 50_000), ("6-7B class", 32, 4096, 32_000)]:
    print(f"{name:12s} ~{params(L, d, v) / 1e9:.2f} billion parameters")
`,
  },
  {
    title: 'Memory for the KV cache',
    code: `# Bytes for keys and values: 2 (K and V) * layers * kv_heads * head_dim * tokens * bytes per value.
def kv_cache_gb(layers, kv_heads, head_dim, tokens, bytes_per_value=2):
    return 2 * layers * kv_heads * head_dim * tokens * bytes_per_value / 1e9

for tokens in [2_048, 8_192, 32_768]:
    print(f"{tokens:6d} tokens, one request: {kv_cache_gb(32, 8, 128, tokens):.2f} GB")
`,
  },
  {
    title: 'Tokens from words (a toy split)',
    code: `# A toy tokenizer: split into words, then split long words into fixed pieces.
# Real tokenizers learn their pieces from data (byte-pair encoding), so counts differ.
text = "unhappiness is rarely a single token"
pieces = []
for word in text.split():
    pieces += [word[i:i + 4] for i in range(0, len(word), 4)]
print(pieces)
print(f"{len(pieces)} pieces for {len(text)} characters")
`,
  },
];

/**
 * Real Python, running off the page in the shared worker (src/lib/py-runner.ts), so a loop that
 * never ends is stopped after 8 seconds. The first run downloads the Python runtime (about 10 MB),
 * so nothing loads until the learner asks for it.
 */
export default function PyPad() {
  const [index, setIndex] = useState(0);
  const [code, setCode] = useState(SNIPPETS[0].code);
  const [out, setOut] = useState('');
  const [phase, setPhase] = useState<'idle' | 'loading' | 'running'>('idle');

  const run = async () => {
    setPhase('loading');
    const r = await runPython(code, setPhase);
    setPhase('idle');
    setOut(r.ok ? r.stdout || '(no output)' : [r.stdout, r.error].filter(Boolean).join('\n'));
  };

  const pick = (i: number) => {
    setIndex(i);
    setCode(SNIPPETS[i].code);
    setOut('');
  };

  return (
    <Root>
      <div className="viz dx cs">
        <p className="viz-title">Python, running in your browser</p>
        <div className="cs-suggest">
          {SNIPPETS.map((s, i) => (
            <button key={s.title} type="button" className="btn quiet" aria-pressed={index === i} onClick={() => pick(i)}>
              {s.title}
            </button>
          ))}
        </div>
        <label className="cs-code">
          <span className="sr-only">Python code</span>
          <textarea value={code} onChange={(e) => setCode(e.target.value)} rows={9} spellCheck={false} />
        </label>
        <div className="cs-form">
          <button type="button" className="btn" onClick={run} disabled={phase !== 'idle'}>
            {phase === 'running' ? 'Running' : phase === 'loading' ? 'Loading Python' : 'Run'}
          </button>
        </div>
        <pre className="cs-result" aria-live="polite">{out || 'Press Run. The first run loads Python (about 10 MB).'}</pre>
      </div>
    </Root>
  );
}
