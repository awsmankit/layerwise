import type { Extra } from '../lesson-extras';

/** Extras (takeaways, prerequisites, quiz) for the prompt injection defence lesson. */
export const extrasInjection: Record<string, Extra> = {
  'evals/defending-agents-from-prompt-injection': {
    takeaways: [
      'Filters and “ignore instructions in documents” prompts lower the odds but give no guarantee. Design so that untrusted text cannot trigger a consequential action.',
      'The six named patterns each remove a path: action-selector, plan-then-execute, LLM map-reduce, dual LLM, code-then-execute and context-minimisation.',
      'Most patterns protect which action runs, not what goes into it. Recipients, amounts and message bodies still need checks and, for consequential actions, a person.',
      'Meta’s Rule of Two: a session should have at most two of untrusted input, access to sensitive systems or private data, and the ability to change state or communicate externally.',
    ],
    prereq: ['evals/llm-security', 'rag-agents/agents-and-tool-use'],
    quiz: [
      { q: 'In the dual LLM pattern, which model reads the untrusted email?', options: ['The privileged model, which also calls tools', 'The quarantined model, which has no tools', 'Both models, so they can check each other', 'Neither; a regular expression reads it'], answer: 1, why: 'The quarantined model reads untrusted text but cannot act. The privileged model only refers to its output by a variable name.' },
      { q: 'Plan-then-execute is in place, yet an injected calendar entry still changes an email’s text. Why?', options: ['The plan was written after reading the calendar', 'Plan-then-execute does not allow email tools', 'The pattern fixes which actions run, not the arguments filled in from data', 'The model ignored the plan'], answer: 2, why: 'The list of actions is frozen, but tool results can still shape their arguments, such as an email body.' },
      { q: 'Which three properties does Meta’s Agents Rule of Two count?', options: ['Speed, cost and accuracy', 'Untrusted input, sensitive data or systems, and changing state or communicating externally', 'Long context, tool use and memory', 'Text, images and audio'], answer: 1, why: 'An agent session should have at most two of them; with all three it needs supervision such as human approval.' },
      { q: 'What do CaMeL’s capabilities record about each value?', options: ['How many tokens it used', 'Which model version produced it', 'Its sentiment and tone', 'Where it came from and who may read it'], answer: 3, why: 'Policies check this provenance before each tool call, for example that a payment’s recipient came from the user.' },
    ],
  },
};
