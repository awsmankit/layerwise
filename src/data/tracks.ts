import { pair } from '../lib/palette';

export const levels = {
  basic: { label: 'Basic', n: 1 },
  intermediate: { label: 'Intermediate', n: 2 },
  advanced: { label: 'Advanced', n: 3 },
} as const;

export type Level = keyof typeof levels;
export const levelIds = ['basic', 'intermediate', 'advanced'] as const;

/**
 * `group` is for display only: lesson URLs and saved progress use `id`.
 * Array order is the lesson order (previous and next links); neighbours need clearly different colours (palette.test.ts).
 */
export const tracks = [
  {
    id: 'start',
    group: 'Basics',
    ...pair('yellow'),
    hue: 'yellow',
    title: 'AI basics',
    blurb: 'Short lessons in simple words for anyone new to AI: what AI is, how a chatbot answers you, and how to use it safely.',
  },
  {
    id: 'skills',
    group: 'Basics',
    ...pair('mint'),
    hue: 'mint',
    title: 'Skills and first projects',
    blurb: 'Python, notebooks and a first model you build yourself. No experience needed.',
  },
  {
    id: 'ml',
    group: 'How models work',
    ...pair('slate'),
    hue: 'slate',
    title: 'Classical ML and data',
    blurb: 'Regression, trees, boosting, clean data and honest statistics, plus recommenders, forecasting and anomaly detection: the methods behind most real-world prediction.',
  },
  {
    id: 'maths',
    group: 'How models work',
    ...pair('red'),
    hue: 'red',
    title: 'Maths for ML',
    blurb: 'The maths behind AI, one picture at a time: probability, calculus, linear algebra, statistics and information. Every idea has a widget to move.',
  },
  {
    id: 'foundations',
    group: 'How models work',
    ...pair('turquoise'),
    hue: 'turquoise',
    title: 'From ML to transformers',
    blurb: 'How models learn, from classical machine learning to tokens, attention and transformers: what changed and why it matters.',
  },
  {
    id: 'deep-learning',
    group: 'How models work',
    ...pair('periwinkle'),
    hue: 'periwinkle',
    title: 'Deep learning',
    blurb: 'Neurons, training deep networks, convolutions, diffusion and scaling laws, built up one idea at a time.',
  },
  {
    id: 'audio',
    group: 'How models work',
    ...pair('olive'),
    hue: 'olive',
    title: 'Audio and speech',
    blurb: 'How a computer hears: sound as numbers, spectrograms, speech recognition, noise suppression and the models that listen and speak.',
  },
  {
    id: 'llm',
    group: 'Building with LLMs',
    ...pair('pink'),
    hue: 'pink',
    title: 'Working with LLMs',
    blurb: 'Prompts, context, structured output, and when to fine-tune instead.',
  },
  {
    id: 'rag-agents',
    group: 'Building with LLMs',
    ...pair('lime'),
    hue: 'lime',
    title: 'RAG and agents',
    blurb: 'Retrieval pipelines, tool use, and the loops that turn a model into a system.',
  },
  {
    id: 'evals',
    group: 'Building with LLMs',
    ...pair('wine'),
    hue: 'wine',
    title: 'Evals and quality',
    blurb: 'How to know a GenAI feature works, and keep knowing after the model changes.',
  },
  {
    id: 'systems',
    group: 'Production',
    ...pair('tangerine'),
    hue: 'tangerine',
    title: 'System design',
    blurb: 'Reference architectures, failure modes and trade-offs for production AI, from LLM apps to the ML lifecycle, monitoring and deployment.',
  },
  {
    id: 'serving',
    group: 'Production',
    ...pair('navy'),
    hue: 'navy',
    title: 'Inference and serving',
    blurb: 'What happens inside a request: tokens, KV cache, batching, memory.',
  },
  {
    id: 'cost',
    group: 'Production',
    ...pair('magenta'),
    hue: 'magenta',
    title: 'Cost and FinOps',
    blurb: 'Where the money goes and the levers that reduce it.',
  },
  {
    id: 'cloud',
    group: 'Production',
    ...pair('sky'),
    hue: 'sky',
    title: 'Cloud AI platforms',
    blurb: 'AWS, Azure and Google Cloud side by side: model APIs, ML platforms, agents, security and capacity.',
  },
  {
    id: 'edge',
    group: 'Production',
    ...pair('cocoa'),
    hue: 'cocoa',
    title: 'Edge and on-device AI',
    blurb: 'Latency, memory and power budgets when the model runs on the device: hardware, runtimes, real-time audio, tiny models and shipping to a fleet.',
  },
  {
    id: 'local',
    group: 'Production',
    ...pair('purple'),
    hue: 'purple',
    title: 'Local and self-hosted inference',
    blurb: 'Run models on your own laptop or GPUs: the memory maths, the serving engines, and when it beats an API.',
  },
  {
    id: 'infra',
    group: 'Production',
    ...pair('forest'),
    hue: 'forest',
    title: 'GPUs and infrastructure',
    blurb: 'What a GPU is, how to read a spec sheet, which cloud instances to pick, and how to scale inference and training.',
  },
  {
    id: 'responsible',
    group: 'Responsible AI',
    ...pair('peach'),
    hue: 'peach',
    title: 'Responsible AI',
    blurb: 'Bias, privacy, fake media, safety and the rules, for people who use AI and people who build it.',
  },
] as const;

export type TrackId = (typeof tracks)[number]['id'];
export const trackIds = tracks.map((t) => t.id) as [TrackId, ...TrackId[]];
/** Topic groups in display order. Pages list a group's tracks in array order. */
export const trackGroups = ['Basics', 'How models work', 'Building with LLMs', 'Production', 'Responsible AI'] as const;
export const trackById = (id: string) => tracks.find((t) => t.id === id);
