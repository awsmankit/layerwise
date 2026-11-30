import type { Extra } from '../lesson-extras';

/** Extras (takeaways, prerequisites, quiz) for the lessons in the "resp-b" batch. */
export const extrasW1RespB: Record<string, Extra> = {
  'responsible/ai-and-your-private-life': {
    takeaways: [
      'What you type goes to a company’s computers. It may be stored, reviewed by people, used to improve the product, or exposed by a mistake.',
      'Settings and rules differ between apps and change over time, so read the privacy page of the app you use.',
      'Keep your full name, employer, address, phone number, passwords, photos of people and health worries out of chats.',
      'Test it: would I pin this on the office noticeboard? If not, do not type it. If you are unsure, ask someone you trust.',
    ],
    prereq: ['start/how-a-chatbot-answers', 'start/using-ai-without-getting-burned'],
    quiz: [
      { q: 'You press send on a chat message. Where does it go?', options: ['It stays on your phone', 'Over the internet to computers run by a company', 'Straight to your manager', 'Nowhere until you press save'], answer: 1, why: 'Most chat apps send your words to the company that runs the model, which then writes the answer.' },
      { q: 'Which message is the safest to type into a chatbot?', options: ['My password is purple-dragon-42. Is it strong?', 'Here is a photo of my friends in our work uniforms.', 'Explain how volcanoes erupt, for a beginner.', 'My name is Maya Patel and I live at 12 Elm Road.'], answer: 2, why: 'A question about the world says nothing about you, so it passes the noticeboard test.' },
      { q: 'Your friend says a chatbot app never keeps chats. What is the best response?', options: ['Believe her, because friends know best', 'Read the app’s own privacy page, because rules differ between apps and change', 'Assume every app keeps everything forever', 'Ask the chatbot itself and trust its answer'], answer: 1, why: 'Policies vary by product and by settings, so the product’s own page is the place to check.' },
      { q: 'You typed a real password into a chatbot by mistake. What should you do?', options: ['Say nothing and hope', 'Tell your IT team, delete the chat, and change the password', 'Type a second password to cancel the first', 'Ask the chatbot to forget it'], answer: 1, why: 'Telling your IT team and changing the password fixes the problem. Deleting a chat may not remove every copy.' },
      { q: 'A chatbot seems like a good friend to tell a worrying secret. What is better?', options: ['Tell it everything, since it never judges', 'Talk to a friend, relative, doctor or helpline', 'Tell it half the secret', 'Ask it to keep a promise first'], answer: 1, why: 'A chatbot is a program that cannot keep a promise or really care for you, so a real person is the right choice.' },
    ],
  },
  'start/what-is-an-ai-agent': {
    takeaways: [
      'A chatbot only talks. An agent can also use tools, such as a search, a calendar, a calculator or another app.',
      'An agent works in a loop: think about the next step, act with a tool, look at the result, then think again.',
      'Agents can make mistakes with real effects, and they only know what their tools show them.',
      'We give agents limits, such as few tools and a step limit, and a person says yes before important steps.',
    ],
    prereq: ['start/how-a-chatbot-answers', 'start/using-ai-without-getting-burned'],
    quiz: [
      { q: 'What is the main difference between a chatbot and an AI agent?', options: ['An agent is always smarter', 'An agent can also use tools and take actions', 'A chatbot cannot write words', 'An agent never makes mistakes'], answer: 1, why: 'A chatbot only writes words. An agent can also use tools to do things.' },
      { q: 'What are the three steps of the agent loop?', options: ['Sleep, wake, repeat', 'Think, act with a tool, look at the result', 'Ask, answer, stop', 'Read, write, delete'], answer: 1, why: 'The agent thinks, uses a tool, looks at what came back, and then thinks again.' },
      { q: 'In the meeting example, why did the agent pick a time that clashed with Ben’s football?', options: ['It was being unkind', 'The calendar tool only showed what was written in the calendar', 'It could not count', 'It picked at random'], answer: 1, why: 'An agent only knows what its tools show it, and the football was not in the calendar.' },
      { q: 'Which step should an agent ask a person about first?', options: ['Reading a calendar', 'Adding two numbers', 'Sending a message to three friends, which cannot be unsent', 'Thinking about the next step'], answer: 2, why: 'Steps that cannot be undone, or that affect other people, are the ones that need a person to say yes.' },
    ],
  },
};
