import type { Extra } from '../lesson-extras';

/** Extras (takeaways, prerequisites, quiz) for the lesson on calling a model from Python. */
export const extrasCallModel: Record<string, Extra> = {
  'skills/call-a-model-from-python': {
    takeaways: [
      'Ollama runs a model on your own computer and answers at http://localhost:11434/v1/, so the openai package can talk to it by changing base_url.',
      'A call sends a list of messages, each with a role and content. The reply text is in response.choices[0].message.content.',
      'In a tool call the model only asks. Your code checks the request, runs the function and sends the result back with the role “tool”. A step limit makes the loop stop.',
      'API keys for hosted providers live in a .env file listed in .gitignore, never in your code.',
    ],
    prereq: ['skills/python-first-steps', 'skills/your-toolkit-notebooks-colab-and-git'],
    quiz: [
      { q: 'Your script prints “Could not reach the model. Is Ollama running?”. Which error did it catch?', options: ['json.JSONDecodeError', 'openai.APIConnectionError', 'NameError', 'openai.APIStatusError'], answer: 1, why: 'APIConnectionError means nothing answered at that address, so the usual fix is to start Ollama.' },
      { q: 'The model replies with a tool call for get_weather. Who runs get_weather?', options: ['The model runs it inside Ollama', 'The openai package runs it by itself', 'Your own code, after checking the request', 'Nobody, the model makes up the result'], answer: 2, why: 'The model only produces a request. Your script decides whether to run it, runs it and sends back the result.' },
      { q: 'Why does the tool script have MAX_STEPS = 5?', options: ['So the loop always stops, even if the model keeps asking for tools', 'Because models can only read five messages', 'To make the model answer faster', 'Because Ollama allows only five tools'], answer: 0, why: 'A confused model can keep asking for tools. The limit ends the loop, which also caps cost on a paid service.' },
      { q: 'Where should the API key for a hosted provider go?', options: ['Typed straight into the script', 'In a comment at the top of the script', 'In the messages list, so the model knows it', 'In a .env file that is listed in .gitignore'], answer: 3, why: 'A key in code or in a commit can leak. A .env file kept out of git keeps it on your computer only.' },
    ],
  },
};
