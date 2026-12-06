/**
 * "Ready to post": AI deals and AI at work, each read on storiesChecked and written up in plain words.
 * Every number is the source's own claim, worded as the page words it. Press stories are reports,
 * not company statements, and say so. Refresh by hand: these age quickly.
 */
export type Story = {
  kind: 'deal' | 'use';
  title: string;
  /** What happened, in one or two sentences. */
  what: string;
  /** Why it matters: the benefit, without adding claims the page does not make. */
  benefit: string;
  /** The page's own numbers. */
  numbers: string[];
  source: string;
  /** True for news reports; false for the company's own announcement. */
  press: boolean;
  url: string;
  date: string;
};

export const storiesChecked = '2026-12-06';

export const stories: Story[] = [
  {
    kind: 'use',
    title: 'Sierra built its internal AI assistant in weeks with Codex',
    what: 'Sierra, which builds customer-service AI agents, made an internal assistant called Pinecone. It writes meeting notes and agendas and answers product and data questions. Its engineers built it with OpenAI’s Codex.',
    benefit: 'Work the team estimated at three months took two days, and almost the whole company now uses the tool.',
    numbers: ['More than 90% of the company used it within 3 months of launch', 'Access control with 80 permissions built in 2 days, against an estimated 3 months without Codex', 'Over 100 pull requests and 50,000 lines of code in those two days'],
    source: 'OpenAI customer story',
    press: false,
    url: 'https://openai.com/business/customer-stories/sierra-internal-ai-codex',
    date: '2026-12-04',
  },
  {
    kind: 'use',
    title: 'Intuit uses AI agents to find security holes, and other agents to check them',
    what: 'Intuit and OpenAI built NightFalcon. It maps how an app’s services and data connect, then sends agents to hunt for flaws in the business logic. A second set of agents challenges every serious finding before an engineer sees it.',
    benefit: 'Security teams get findings that are mostly real, each with evidence, steps to reproduce it and a suggested fix.',
    numbers: ['87% of findings in Intuit’s own use were confirmed vulnerabilities and fixed; the rest were judged harmless', 'Most common: authorization gaps, about 3 in 10 findings'],
    source: 'OpenAI customer story',
    press: false,
    url: 'https://openai.com/business/customer-stories/intuit',
    date: '2026-12-03',
  },
  {
    kind: 'deal',
    title: 'California’s public servants get ChatGPT Enterprise at half the usage price',
    what: 'OpenAI is offering ChatGPT Enterprise to California’s state and local agencies with no monthly per-user platform fee.',
    benefit: 'Staff spend less time on admin such as reviewing long documents and managing budgets, so residents’ applications can move faster.',
    numbers: ['50% discount on usage, with no minimum seats or spending', 'OpenAI’s example: in Minnesota, translation that took weeks now takes under 48 hours'],
    source: 'OpenAI',
    press: false,
    url: 'https://openai.com/index/expanding-ai-access-california-government',
    date: '2026-12-04',
  },
  {
    kind: 'use',
    title: 'A Brazilian drug maker cut a week of supply-chain work to a day',
    what: 'Myralis, a family-owned pharmaceutical company in Brazil, put its SAP and sales data in one place on Google Cloud and built Gemini agents for sales, supply chain and finance.',
    benefit: 'Non-technical staff ask the agents about risks and orders themselves, instead of waiting for a report.',
    numbers: ['Supply-chain information processing cut from one week to one day', 'A sales agent suggests an approach for each doctor; the company credits it with a 1% sales rise for a new medicine'],
    source: 'Google Cloud blog',
    press: false,
    url: 'https://cloud.google.com/blog/topics/startups/prescribing-innovation-lessons-from-myralis-ai-journey-with-cortex-framework/',
    date: '2026-12-04',
  },
  {
    kind: 'use',
    title: 'An open AI model that predicts how cells respond to drugs',
    what: 'Google DeepMind released CellGemma, an open model that predicts how human cells respond to drugs, immune proteins and gene edits.',
    benefit: 'Researchers can screen thousands of candidates on a computer and take only the most promising into the lab.',
    numbers: ['Trained on more than 564 million cell states', 'Screened 15,000 drugs; in lab tests, several of its top picks made thyroid cancer cells killable by CAR T cells', 'Free to use under the Apache 2.0 licence'],
    source: 'Google',
    press: false,
    url: 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/',
    date: '2026-12-01',
  },
  {
    kind: 'deal',
    title: 'Aikido raises $370M at a $4B valuation for AI that fixes security bugs',
    what: 'Aikido, whose platform uses AI to find, test and fix security problems in code, raised a $370 million Series C led by PSG Equity. TechCrunch calls it Europe’s most valuable cybersecurity startup.',
    benefit: 'Investors are backing AI that fixes security problems, not only AI that reports them.',
    numbers: ['Used by more than 200,000 teams, up from 100,000 in January', 'Revenue up 400% since January to nearly $100 million (as reported by the Financial Times)', 'Customers include Toyota, Revolut and Deel'],
    source: 'TechCrunch',
    press: true,
    url: 'https://techcrunch.com/2026/12/03/aikido-quadruples-its-valuation-to-4b-becoming-europes-most-valuable-cybersecurity-startup/',
    date: '2026-12-03',
  },
  {
    kind: 'deal',
    title: 'Automattic buys an AI agent that designs WordPress sites',
    what: 'Automattic, the company behind WordPress.com, bought Miles. It turns a text prompt, an existing website or a document into a design, then exports it as a WordPress theme.',
    benefit: 'The aim is to go from a description to a ready-made site design without hiring a designer first.',
    numbers: ['The price was not disclosed'],
    source: 'TechCrunch',
    press: true,
    url: 'https://techcrunch.com/2026/12/03/amid-reorganization-automattic-buys-an-ai-design-tool-for-wordpress/',
    date: '2026-12-03',
  },
  {
    kind: 'deal',
    title: 'AI took 75% of November’s $50B in startup funding',
    what: 'Global startup funding reached $50 billion in November, up 18% on a year earlier, and AI companies raised $37 billion of it.',
    benefit: 'Most of the money is going to a few AI companies, which shows where investors expect the growth.',
    numbers: ['OpenAI’s $11 billion first tranche alone was more than a fifth of the month', 'Billion-dollar rounds also went to Isomorphic Labs, Shield AI, Sierra, Zipline and Mirendil'],
    source: 'Crunchbase News',
    press: true,
    url: 'https://news.crunchbase.com/venture/november-2026-global-startup-funding-anthropic-ipo-numbers/',
    date: '2026-12-03',
  },
  {
    kind: 'deal',
    title: 'AWS and NVIDIA bring Vera Rubin servers to the cloud',
    what: 'AWS made EC2 servers with NVIDIA’s Vera Rubin chips generally available, and plans 2 million more NVIDIA GPUs across AWS in 2027 and 2028.',
    benefit: 'Companies can rent the newest AI hardware instead of buying it, and some report lower costs.',
    numbers: ['2.3 times the GPU compute of the previous UltraServers', 'Amazon Catalog: search index builds 6 times faster and nearest-neighbour search costs down 75% (on NVIDIA software on AWS)', 'Datadog trains and serves its AI models on it'],
    source: 'NVIDIA Blog',
    press: false,
    url: 'https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/',
    date: '2026-12-01',
  },
  {
    kind: 'deal',
    title: 'AI biotech raised a record $15B this year',
    what: 'Biotech startups raised more than $45 billion in 2026 so far, the most in four years. About a third went to companies combining AI and biology.',
    benefit: 'Investors are betting that AI can find medicines faster, and they are putting more money into fewer, bigger rounds.',
    numbers: ['AI biotech raised about $15 billion, more than double last year and the highest on record', 'Isomorphic Labs closed a record $5 billion financing in November', 'The number of rounds is near a multiyear low'],
    source: 'Crunchbase News',
    press: true,
    url: 'https://news.crunchbase.com/health-wellness-biotech/startup-funding-2026-ai-isomorphic-data/',
    date: '2026-12-04',
  },
];

/** The post text: ready to paste into LinkedIn, with the source link last so LinkedIn shows its preview. */
export function postText(s: Story): string {
  const whose = s.press ? `As reported by ${s.source}.` : `Figures are from the company’s own announcement (${s.source}).`;
  return [s.title, '', s.what, '', `Why it matters: ${s.benefit}`, '', ...s.numbers.map((n) => `• ${n}`), '', `${whose} Source: ${s.url}`].join('\n');
}
