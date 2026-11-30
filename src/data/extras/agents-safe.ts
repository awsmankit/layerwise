import type { Extra } from '../lesson-extras';

/** Extras (takeaways, prerequisites, quiz) for the running agents safely lesson. */
export const extrasAgentsSafe: Record<string, Extra> = {
  'rag-agents/running-agents-safely': {
    takeaways: [
      'Never give an agent a person’s password or a long-lived key. Give it its own identity and short-lived OAuth tokens with narrow scopes, aimed at one service, and keep them out of the model’s context.',
      'Token exchange (RFC 8693) swaps an incoming token for a narrower one for the next service, so tokens are not forwarded down the chain. MCP forbids that passthrough outright.',
      'Run model-written code in a fresh sandbox per run, with no secrets, no network by default, limits on memory, processes and time, and delete it afterwards. gVisor and microVMs isolate more strongly than plain containers, at some cost.',
      'A payment made by an agent needs checkable proof of what the person approved. AP2’s mandates record limits such as merchants, budget and dates, approved on a screen the agent does not draw.',
    ],
    prereq: ['rag-agents/agents-and-tool-use', 'evals/defending-agents-from-prompt-injection'],
    quiz: [
      { q: 'Why should an agent not use a person’s own password to reach a service?', options: ['Passwords are too slow to check', 'It gets far more power than the task needs, for too long, and the service cannot tell the agent’s actions from the person’s', 'Services do not accept passwords from programs', 'The model cannot type special characters'], answer: 1, why: 'A scoped, short-lived token limits what the agent can do and for how long, and logs can show the agent acting for the person.' },
      { q: 'An MCP server needs to call an upstream API for the user. What does the MCP specification require?', options: ['Forward the token it received from the MCP client', 'Ask the model for the user’s password', 'Use a separate token issued for the upstream API, never passing through the one it received', 'Call the API without any token'], answer: 2, why: 'The spec says the MCP server “MUST NOT pass through the token it received from the MCP client”; each token is meant for one audience.' },
      { q: 'Which sandbox setting stops generated code from sending data to the internet?', options: ['--rm', '--read-only', '--pids-limit', '--network none'], answer: 3, why: 'With the none network driver only the loopback device exists, so the code has no way out. --rm deletes the container, --read-only protects its files and --pids-limit caps processes.' },
      { q: 'In AP2, what is an open mandate?', options: ['A mandate not yet bound to a particular action, holding the person’s limits such as merchants and budget', 'A payment anyone can approve', 'A mandate that never expires', 'A receipt the merchant sends after payment'], answer: 0, why: 'An open mandate states limits approved in advance; a closed mandate is bound to one specific checkout and amount, and can be checked against them.' },
    ],
  },
};
