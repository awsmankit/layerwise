import { shuffled } from '../lib/daily-card';

/** One fun fact per day on the Daily card page. Each one is short, true and links to where it can be checked. */
export type FunFact = { text: string; source: { label: string; url: string } };

export const funFacts: FunFact[] = [
  {
    text: 'The name “artificial intelligence” comes from a 1955 funding proposal for a summer workshop at Dartmouth College, written by John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon.',
    source: { label: 'The Dartmouth proposal (1955)', url: 'http://jmc.stanford.edu/articles/dartmouth/dartmouth.pdf' },
  },
  {
    text: 'Alan Turing’s 1950 paper opens with the question “Can machines think?” and then swaps it for a game: can a machine pass as a person in a typed conversation?',
    source: { label: 'Computing Machinery and Intelligence, Mind (1950)', url: 'https://academic.oup.com/mind/article/LIX/236/433/986238' },
  },
  {
    text: 'In 1958 the New York Times reported that the Navy expected the perceptron, an early neural network, to one day walk, talk, see, write and be conscious of its existence.',
    source: { label: 'New York Times, 8 July 1958', url: 'https://www.nytimes.com/1958/07/08/archives/new-navy-device-learns-by-doing-psychologist-shows-embryo-of.html' },
  },
  {
    text: 'Arthur Samuel’s checkers program at IBM learned to play better than he did, and his 1959 paper helped make “machine learning” a common phrase.',
    source: { label: 'Some Studies in Machine Learning Using the Game of Checkers (1959)', url: 'https://ieeexplore.ieee.org/document/5392560' },
  },
  {
    text: 'ELIZA, a 1966 chatbot that played a therapist, worked by matching keywords and turning your sentence back into a question, yet many people felt it understood them.',
    source: { label: 'Weizenbaum, Communications of the ACM (1966)', url: 'https://dl.acm.org/doi/10.1145/365153.365168' },
  },
  {
    text: 'The A* search algorithm, still used for route finding in games and maps, was invented in 1968 for Shakey, a robot at SRI that planned its own moves.',
    source: { label: 'SRI: Shakey the robot', url: 'https://www.sri.com/hoi/shakey-the-robot/' },
  },
  {
    text: 'The word “robot” comes from Karel Čapek’s 1920 play R.U.R., from the Czech “robota”, meaning forced labour.',
    source: { label: 'Britannica: R.U.R.', url: 'https://www.britannica.com/topic/R-U-R' },
  },
  {
    text: 'A famous chess “machine” from 1770, the Mechanical Turk, had a human chess player hidden inside. Amazon named its crowd-work service after it.',
    source: { label: 'Britannica: The Turk', url: 'https://www.britannica.com/topic/Turk-chess-automaton' },
  },
  {
    text: 'A 1973 report for the UK government by James Lighthill was so critical of AI research that funding was cut, one of the causes of the first “AI winter”.',
    source: { label: 'The Lighthill report (1973)', url: 'https://www.chilton-computing.org.uk/inf/literature/reports/lighthill_report/contents.htm' },
  },
  {
    text: 'Backpropagation, the method almost every neural network still uses to learn, was made popular by a three-page paper in Nature in 1986.',
    source: { label: 'Rumelhart, Hinton and Williams, Nature (1986)', url: 'https://www.nature.com/articles/323533a0' },
  },
  {
    text: 'In the 1990s, banks used Yann LeCun’s convolutional networks to read the amounts on handwritten cheques.',
    source: { label: 'LeNet, Yann LeCun', url: 'http://yann.lecun.com/exdb/lenet/' },
  },
  {
    text: 'IBM’s Deep Blue beat world chess champion Garry Kasparov in a six-game match in 1997.',
    source: { label: 'IBM: Deep Blue', url: 'https://www.ibm.com/history/deep-blue' },
  },
  {
    text: 'In 2012 a neural network called AlexNet cut the error rate on the ImageNet photo test to 15.3%, against 26.2% for the next best entry, and started the deep learning boom.',
    source: { label: 'Krizhevsky, Sutskever and Hinton (2012)', url: 'https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html' },
  },
  {
    text: 'Word vectors can do arithmetic: in word2vec, the vector for “king” minus “man” plus “woman” lands closest to “queen”.',
    source: { label: 'Mikolov et al. (2013)', url: 'https://arxiv.org/abs/1301.3781' },
  },
  {
    text: 'In 2016 AlphaGo played move 37 against Lee Sedol, a move experts first thought was a mistake. It helped AlphaGo win the game.',
    source: { label: 'Google DeepMind: AlphaGo', url: 'https://deepmind.google/research/breakthroughs/alphago/' },
  },
  {
    text: 'The “T” in GPT stands for transformer, the design introduced in the 2017 paper “Attention Is All You Need”.',
    source: { label: 'Vaswani et al. (2017)', url: 'https://arxiv.org/abs/1706.03762' },
  },
  {
    text: 'In 2019 OpenAI first held back the full GPT-2 model, worried it could be misused, and released it in stages over nine months.',
    source: { label: 'OpenAI: Better language models (2019)', url: 'https://openai.com/index/better-language-models/' },
  },
  {
    text: 'A language model never sees letters. It reads tokens, chunks of text, which is why counting the letters in a word can trip it up.',
    source: { label: 'Layerwise: Tokens and embeddings', url: '/learn/foundations/tokens-and-embeddings/' },
  },
  {
    text: 'A chatbot does not look anything up unless it is given a tool. It writes each answer one token at a time, picking a likely next piece of text.',
    source: { label: 'Layerwise: How a chatbot decides what to say', url: '/learn/start/how-a-chatbot-answers/' },
  },
  {
    text: 'When an agent “uses a tool”, the model only writes a request. Your own code decides whether to run it.',
    source: { label: 'Layerwise: Agents and tool use', url: '/learn/rag-agents/agents-and-tool-use/' },
  },
  {
    text: 'In 1943 Warren McCulloch and Walter Pitts published a simplified model of a network of neurons, an idea that later became a foundation of artificial neural networks.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'The 1955 Dartmouth proposal asked for “a 2 month, 10 man study of artificial intelligence” and expected a significant advance if a carefully selected group worked on it together for one summer.',
    source: { label: 'The Dartmouth proposal (1955)', url: 'http://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html' },
  },
  {
    text: 'In June 1949 The London Times quoted Alan Turing: “I do not see why it (the machine) should not enter any one of the fields normally covered by the human intellect.”',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'Logic Theorist, begun in 1955 by Allen Newell, Herbert Simon and J.C. Shaw, eventually proved 38 theorems from Principia Mathematica and introduced the idea of reasoning as search.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'John McCarthy invented the LISP language in 1958. In LISP, code and data share the same list form, which made programs that change themselves easier to write.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'DENDRAL, begun at Stanford in 1965, is called the first expert system. It used if-then rules to work out the structure of molecules, sometimes more accurately than human experts.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'In 1972 a natural-language program called LUNAR helped geologists study chemical data on the moon rock and soil brought back by Apollo 11.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'On 18 September 1972 two chatbots talked: PARRY, playing a paranoid patient, and DOCTOR, the ELIZA therapist. Vint Cerf published the transcript, which ends with DOCTOR asking for $399.29.',
    source: { label: 'RFC 439: PARRY encounters the DOCTOR (1973)', url: 'https://www.rfc-editor.org/rfc/rfc439' },
  },
  {
    text: 'The 1973 Lighthill report said chess programs reached only “experienced amateur” standard and that “Chess masters beat them easily”.',
    source: { label: 'The Lighthill report (1973)', url: 'https://www.chilton-computing.org.uk/inf/literature/reports/lighthill_report/p001.htm' },
  },
  {
    text: 'At its 1958 demonstration, Frank Rosenblatt’s perceptron taught itself to tell cards marked on the left from cards marked on the right after 50 tries, adjusting itself each time it was wrong.',
    source: { label: 'Cornell Chronicle (2019)', url: 'https://news.cornell.edu/stories/2019/09/professors-perceptron-paved-way-ai-60-years-too-soon' },
  },
  {
    text: 'Garry Kasparov beat IBM’s Deep Blue 4 to 2 in 1996, but Deep Blue won the first game: the first time a computer beat a reigning world champion under regular time controls.',
    source: { label: 'IBM: Deep Blue', url: 'https://www.ibm.com/history/deep-blue' },
  },
  {
    text: 'Deep Blue, the IBM computer that beat Garry Kasparov in 1997, evaluated 200 million chess positions per second.',
    source: { label: 'IBM: Deep Blue', url: 'https://www.ibm.com/history/deep-blue' },
  },
  {
    text: 'When IBM’s Watson won Jeopardy! in 2011 it was not connected to the internet. It filled a room with 90 servers and 2,880 processor cores, and its $77,147 winnings went to charity.',
    source: { label: 'IBM: Watson, Jeopardy! champion', url: 'https://www.ibm.com/history/watson-jeopardy' },
  },
  {
    text: 'In 1992 Japan’s trade ministry abandoned its Fifth Generation Computer Systems project, which had aimed at machines capable of reasoning and had prompted a response from US industry.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'Byte-pair encoding, the way many language models cut text into tokens, began as a 1994 data-compression method by Philip Gage. In 2015 it was adapted to split rare words for translation.',
    source: { label: 'Sennrich, Haddow and Birch (2015)', url: 'https://arxiv.org/abs/1508.07909' },
  },
  {
    text: 'AlexNet took five to six days to train on two NVIDIA GTX 580 graphics cards with 3 GB of memory each. The network was split across both because it was too big for one.',
    source: { label: 'Krizhevsky, Sutskever and Hinton (2012)', url: 'https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf' },
  },
  {
    text: 'In 2012 researchers trained a network on 10 million unlabelled internet images, using 16,000 processor cores for three days. Without being told what a cat was, it became sensitive to cat faces.',
    source: { label: 'Le et al. (2012)', url: 'https://arxiv.org/abs/1112.6209' },
  },
  {
    text: 'Generative adversarial networks, introduced in 2014, train two networks against each other: a generator that makes fakes and a discriminator that tries to spot them, like a two-player game.',
    source: { label: 'Goodfellow et al. (2014)', url: 'https://arxiv.org/abs/1406.2661' },
  },
  {
    text: 'A 2014 translation network got markedly better when its authors fed in every source sentence with the word order reversed, while leaving the target sentences as they were.',
    source: { label: 'Sutskever, Vinyals and Le (2014)', url: 'https://arxiv.org/abs/1409.3215' },
  },
  {
    text: 'A 2014 translation paper found that squeezing a whole sentence into one fixed-length vector was a bottleneck, and let the model “soft-search” the source sentence instead: an early form of attention.',
    source: { label: 'Bahdanau, Cho and Bengio (2014)', url: 'https://arxiv.org/abs/1409.0473' },
  },
  {
    text: 'In 2015 residual networks reached 152 layers, eight times deeper than the earlier VGG networks, and won first place in the ImageNet classification contest.',
    source: { label: 'He et al. (2015)', url: 'https://arxiv.org/abs/1512.03385' },
  },
  {
    text: 'AlphaGo Zero (2017) learned Go only by playing against itself, with no human games. After three days it beat the version that had defeated Lee Sedol by 100 games to 0.',
    source: { label: 'Google DeepMind: AlphaGo Zero (2017)', url: 'https://deepmind.google/discover/blog/alphago-zero-starting-from-scratch/' },
  },
  {
    text: 'Starting from random play and knowing only the rules, AlphaZero reached a superhuman level in chess, shogi and Go within 24 hours in 2017.',
    source: { label: 'Silver et al. (2017)', url: 'https://arxiv.org/abs/1712.01815' },
  },
  {
    text: 'In 2013 a single network learned to play seven Atari games from nothing but the raw screen pixels, and beat a human expert on three of them.',
    source: { label: 'Mnih et al. (2013)', url: 'https://arxiv.org/abs/1312.5602' },
  },
  {
    text: 'The Tensor Processing Unit, a chip built to run neural networks, has worked in data centres since 2015. A 2017 study found it about 15 to 30 times faster than the GPUs and CPUs of its day.',
    source: { label: 'Jouppi et al. (2017)', url: 'https://arxiv.org/abs/1704.04760' },
  },
  {
    text: 'When Google’s neural translation system was tested in 2016, people comparing translations of simple sentences found it cut errors by an average of 60% against the older phrase-based system.',
    source: { label: 'Wu et al. (2016)', url: 'https://arxiv.org/abs/1609.08144' },
  },
  {
    text: 'The original 2017 transformer trained for just 3.5 days on eight GPUs to set a new best score for English to French translation.',
    source: { label: 'Vaswani et al. (2017)', url: 'https://arxiv.org/abs/1706.03762' },
  },
  {
    text: 'GPT-3 (2020) had 175 billion parameters, ten times more than any earlier non-sparse language model, and people had difficulty telling its news articles from ones written by humans.',
    source: { label: 'Brown et al. (2020)', url: 'https://arxiv.org/abs/2005.14165' },
  },
  {
    text: 'In 2023 OpenAI reported that GPT-4 passed a simulated bar exam with a score around the top 10% of test takers.',
    source: { label: 'GPT-4 Technical Report (2023)', url: 'https://arxiv.org/abs/2303.08774' },
  },
  {
    text: 'The first mass-produced industrial robot, UNIMATE, started work at General Motors in 1961, handling hot die-cast metal.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'Shakey, the SRI robot listed for 1970 as the first mobile robot controlled by AI, moved at about 2 metres per hour.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'In 1979 the Stanford Cart crossed a room on its own while avoiding a chair, using stereo vision added by Hans Moravec.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'In 2005 Stanley, Stanford’s self-driving Volkswagen Touareg, won the DARPA Grand Challenge by finishing an off-road desert course in under 7 hours with no human help. The prize was $2 million.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'At the 1939 World’s Fair, Westinghouse showed Elektro, a robot that responded to voice commands and played pre-recorded lines.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'Elsie, a 1950 wheeled robot by Grey Walter, used light sensors to seek moderate light. This oddly drew it to women’s stockings.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'In 1951 Edmund Berkeley built Squee, a robot squirrel that gathered tennis balls as “nuts” and dragged them to its nest. It was rated “75% reliable” and worked best in a very dark room.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'In 1989 David Levy, who had beaten every chess computer he faced since 1968, lost to Deep Thought and became the first chess master to lose to a computer.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'In 2007 a team led by Jonathan Schaeffer showed that checkers is solved: “Perfect play by both sides leads to a draw.”',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'The word “robotics” is thought to have first appeared in Isaac Asimov’s 1941 short story “Liar!”, which also introduced his Three Laws of Robotics.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'Norbert Wiener named his 1948 book Cybernetics after a Greek word meaning “steersman”.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'Texas Instruments’ 1978 Speak & Spell toy was the first electronic copy of the human vocal tract on a single chip, and stored over 100 seconds of speech sounds.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'Sony’s 1999 robot dog AIBO cost $2,000, responded to over 100 voice commands and, like a real dog, sometimes ignored them.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'The Roomba robot vacuum, launched in 2002, drew on Rodney Brooks’s research into simple reflexes inspired by insects.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'Siri arrived with the iPhone 4S in 2011, answering spoken questions, giving directions and reporting the weather and sports scores.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'The Rancho Arm, built in 1963 as an aid for people with disabilities, was among the first robot arms controlled by a computer.',
    source: { label: 'Computer History Museum: AI and robotics timeline', url: 'https://www.computerhistory.org/timeline/ai-robotics/' },
  },
  {
    text: 'After beating Garry Kasparov in 1997, Deep Blue was retired to the Smithsonian museum in Washington, D.C.',
    source: { label: 'IBM: Deep Blue', url: 'https://www.ibm.com/history/deep-blue' },
  },
  {
    text: 'In 2002 Paul Graham’s essay “A Plan for Spam” scored each word by how often it appeared in spam. On his own mail the filter missed fewer than 5 in 1,000 spams, with no false positives.',
    source: { label: 'Paul Graham: A Plan for Spam (2002)', url: 'http://www.paulgraham.com/spam.html' },
  },
  {
    text: 'The exact number of legal positions on a 19 by 19 Go board was only worked out in 2016. It is about 2.08 × 10¹⁷⁰.',
    source: { label: 'John Tromp: Number of legal Go positions (2016)', url: 'https://tromp.github.io/go/legal.html' },
  },
  {
    text: 'Pluribus, a 2019 AI that beat professionals at six-player no-limit Texas Hold’em, built its basic strategy in eight days by playing copies of itself, and played live on just 28 processor cores.',
    source: { label: 'Carnegie Mellon University (2019)', url: 'https://www.cmu.edu/news/stories/archives/2019/july/cmu-facebook-ai-beats-poker-pros.html' },
  },
  {
    text: 'In 2019 AlphaStar reached Grandmaster level in StarCraft II, above 99.8% of active players, while limited to 22 actions per 5 seconds and seeing the game through a camera view like a human.',
    source: { label: 'Google DeepMind: AlphaStar (2019)', url: 'https://deepmind.google/discover/blog/alphastar-grandmaster-level-in-starcraft-ii-using-multi-agent-reinforcement-learning/' },
  },
  {
    text: 'The “Hey Siri” detector uses two networks: a tiny one runs all day on a low-power chip, and only when it is fairly sure does it wake the main processor to run a bigger check.',
    source: { label: 'Apple Machine Learning Research (2017)', url: 'https://machinelearning.apple.com/research/hey-siri' },
  },
  {
    text: 'Apple says the chance that a random person could unlock your iPhone with Face ID is less than 1 in 1,000,000. The odds are higher for twins and siblings who look like you.',
    source: { label: 'Apple Support: Face ID security (2026)', url: 'https://support.apple.com/en-us/102381' },
  },
  {
    text: 'RoboCup’s goal is that by the middle of the 21st century a team of fully autonomous humanoid robots will beat the most recent human football World Cup winners.',
    source: { label: 'RoboCup: Objective', url: 'https://www.robocup.org/objective' },
  },
  {
    text: 'The AlphaFold Protein Structure Database, from Google DeepMind and EMBL-EBI, gives open access to over 200 million predicted protein structures.',
    source: { label: 'AlphaFold Protein Structure Database (2026)', url: 'https://alphafold.ebi.ac.uk/' },
  },
  {
    text: 'NASA’s Perseverance rover can choose its own route on Mars from 3D camera views, stopping often to check for hazards. Its top speed on flat ground is just under 0.1 mph, 152 metres per hour.',
    source: { label: 'NASA: Perseverance rover components', url: 'https://science.nasa.gov/mission/mars-2020-perseverance/rover-components/' },
  },
  {
    text: 'WaveNet (2016) generated speech directly as raw audio waveforms. Listeners rated it more natural than the best existing text-to-speech systems, and when trained on music it made new, often realistic fragments.',
    source: { label: 'van den Oord et al. (2016)', url: 'https://arxiv.org/abs/1609.03499' },
  },
  {
    text: 'The same text translated into different languages can come out at very different lengths in tokens, up to 15 times longer in some cases.',
    source: { label: 'Petrov et al. (2023)', url: 'https://arxiv.org/abs/2305.15425' },
  },
  {
    text: 'In a 2023 study, 25 AI agents lived in a town inspired by The Sims. Told only that one wanted to throw a Valentine’s Day party, they spread invitations, asked each other out and turned up together.',
    source: { label: 'Park et al. (2023)', url: 'https://arxiv.org/abs/2304.03442' },
  },
  {
    text: 'You can make an image network give a wrong label by changing the picture in a way people cannot see, as a 2013 study showed.',
    source: { label: 'Szegedy et al. (2013)', url: 'https://arxiv.org/abs/1312.6199' },
  },
  {
    text: 'In a 2017 study, changing a single pixel was enough to push 67.97% of the CIFAR-10 test images towards a wrong class.',
    source: { label: 'Su, Vargas and Sakurai (2017)', url: 'https://arxiv.org/abs/1710.08864' },
  },
  {
    text: 'CLIP (2021) learned to match pictures and words from 400 million image and text pairs collected from the internet.',
    source: { label: 'Radford et al. (2021)', url: 'https://arxiv.org/abs/2103.00020' },
  },
  {
    text: 'Whisper, a 2022 speech recognizer, was trained on 680,000 hours of audio, more than 77 years of nonstop listening.',
    source: { label: 'Radford et al. (2022)', url: 'https://arxiv.org/abs/2212.04356' },
  },
  {
    text: 'LoRA fine-tunes a big model by training small extra matrices instead of every weight. For GPT-3 it cut the trainable parameters 10,000 times and the GPU memory needed 3 times.',
    source: { label: 'Hu et al. (2021)', url: 'https://arxiv.org/abs/2106.09685' },
  },
  {
    text: 'A network can memorise its training data, look stuck, and then much later suddenly generalise. Researchers in 2022 called this “grokking”.',
    source: { label: 'Power et al. (2022)', url: 'https://arxiv.org/abs/2201.02177' },
  },
  {
    text: 'A model trained on “A is B” does not automatically learn “B is A”. Researchers named this the reversal curse in 2023.',
    source: { label: 'Berglund et al. (2023)', url: 'https://arxiv.org/abs/2309.12288' },
  },
  {
    text: 'In 2022 people preferred answers from a 1.3 billion parameter InstructGPT, tuned with human feedback, over those of the 175 billion parameter GPT-3, a model 100 times bigger.',
    source: { label: 'Ouyang et al. (2022)', url: 'https://arxiv.org/abs/2203.02155' },
  },
  {
    text: 'Adding “Let’s think step by step” before the answer raised one large model’s score on a maths word problem test from 17.7% to 78.7% in a 2022 study.',
    source: { label: 'Kojima et al. (2022)', url: 'https://arxiv.org/abs/2205.11916' },
  },
  {
    text: 'A mixture of experts holds thousands of small sub-networks and uses only a few for each input. A 2017 paper used it to build a model with up to 137 billion parameters.',
    source: { label: 'Shazeer et al. (2017)', url: 'https://arxiv.org/abs/1701.06538' },
  },
  {
    text: 'The 2020 paper on retrieval-augmented generation (RAG) gave a language model a second memory: a searchable vector index of Wikipedia.',
    source: { label: 'Lewis et al. (2020)', url: 'https://arxiv.org/abs/2005.11401' },
  },
  {
    text: 'In Toolformer (2023), a language model taught itself to use a calculator, a Q&A system, two search engines, a translator and a calendar through simple APIs.',
    source: { label: 'Schick et al. (2023)', url: 'https://arxiv.org/abs/2302.04761' },
  },
  {
    text: 'Dropout, a common trick for training neural networks, was partly inspired by a theory of why sexual reproduction helps evolution: a gene, like a neuron, does better when it cannot rely on fixed partners.',
    source: { label: 'Srivastava et al., JMLR (2014)', url: 'https://jmlr.org/papers/v15/srivastava14a.html' },
  },
  {
    text: 'Chinchilla (2022) had 70 billion parameters, a quarter of Gopher’s 280 billion. With the same compute and four times more data, it beat Gopher.',
    source: { label: 'Hoffmann et al. (2022)', url: 'https://arxiv.org/abs/2203.15556' },
  },
  {
    text: 'A 2020 paper titled “An Image is Worth 16x16 Words” showed that a transformer can classify images by reading them as a sequence of small square patches.',
    source: { label: 'Dosovitskiy et al. (2020)', url: 'https://arxiv.org/abs/2010.11929' },
  },
  {
    text: 'BERT stands for Bidirectional Encoder Representations from Transformers. Unlike models that read only left to right, it looks at the words on both sides at once.',
    source: { label: 'Devlin et al. (2018)', url: 'https://arxiv.org/abs/1810.04805' },
  },
  {
    text: 'The ReAct method (2022) has a language model write its reasoning and its actions, such as a search, one after the other, so it can gather information while it thinks.',
    source: { label: 'Yao et al. (2022)', url: 'https://arxiv.org/abs/2210.03629' },
  },
  {
    text: 'Speculative decoding lets a small, fast model draft the next tokens for a big model to check. In 2022 it ran a large model 2 to 3 times faster with identical outputs.',
    source: { label: 'Leviathan, Kalman and Matias (2022)', url: 'https://arxiv.org/abs/2211.17192' },
  },
  {
    text: 'Constitutional AI (2022) trained a harmless assistant without any human labels marking harmful outputs. The only human oversight was a list of rules or principles.',
    source: { label: 'Bai et al. (2022)', url: 'https://arxiv.org/abs/2212.08073' },
  },
  {
    text: 'QLoRA (2023) cut memory use enough to fine-tune a 65 billion parameter model on a single 48 GB GPU.',
    source: { label: 'Dettmers et al. (2023)', url: 'https://arxiv.org/abs/2305.14314' },
  },
  {
    text: 'phi-1, a 1.3 billion parameter coding model from 2023, was trained for 4 days on 8 GPUs, partly on “textbook quality” web data and on textbooks written by GPT-3.5.',
    source: { label: 'Gunasekar et al. (2023)', url: 'https://arxiv.org/abs/2306.11644' },
  },
  {
    text: 'Self-consistency (2022): let a model reason its way to an answer several different ways, then pick the answer most of those paths agree on.',
    source: { label: 'Wang et al. (2022)', url: 'https://arxiv.org/abs/2203.11171' },
  },
  {
    text: 'Temperature divides a model’s scores before they become probabilities. A low temperature makes the top word win more often; a high one spreads the choice over more words.',
    source: { label: 'Layerwise: Sampling and temperature', url: '/learn/maths/sampling-and-temperature/' },
  },
  {
    text: 'While a model writes, it stores keys and values for every earlier token so it need not recompute them. This KV cache grows with context and users, and decides how many requests one GPU can serve at once.',
    source: { label: 'Layerwise: The KV cache and GPU memory', url: '/learn/serving/kv-cache-and-memory/' },
  },
  {
    text: 'An 8 billion parameter model needs about 16 GB of memory in 16-bit form, but only about 4 GB at 4 bits. Quantization is simply choosing fewer bytes per parameter.',
    source: { label: 'Layerwise: The memory maths for local models', url: '/learn/local/memory-math-for-local-models/' },
  },
  {
    text: 'To write each token, a chip reads the model’s weights from memory, so memory speed caps the pace. A 4.8 GB model on memory delivering 100 GB per second tops out around 20 tokens per second.',
    source: { label: 'Layerwise: The memory maths for local models', url: '/learn/local/memory-math-for-local-models/' },
  },
  {
    text: 'Whisper listens in 30-second chunks. Shorter audio is padded to 30 seconds and longer audio is split.',
    source: { label: 'Layerwise: Spectrograms and the mel scale', url: '/learn/audio/spectrograms-and-the-mel-scale/' },
  },
  {
    text: 'The step from 100 Hz to 200 Hz sounds big, but 5,000 to 5,100 Hz is barely noticeable. Speech models use the mel scale, built from listening tests, to space pitch the way ears do.',
    source: { label: 'Layerwise: Spectrograms and the mel scale', url: '/learn/audio/spectrograms-and-the-mel-scale/' },
  },
  {
    text: 'Many large language models are trained with little or no dropout, because they see most of their training data only about once and have less to memorise.',
    source: { label: 'Layerwise: Training deep networks', url: '/learn/deep-learning/training-deep-networks/' },
  },
  {
    text: 'An image generator starts from random speckle and cleans it up a little at a time. The original diffusion paper, DDPM, used 1,000 steps.',
    source: { label: 'Layerwise: Diffusion models', url: '/learn/deep-learning/diffusion-models/' },
  },
  {
    text: 'In attention every token looks at every earlier token, so the work grows roughly with the square of the length. That is one reason long prompts are slow and expensive.',
    source: { label: 'Layerwise: Attention, without the mystique', url: '/learn/foundations/attention-intuition/' },
  },
  {
    text: 'Models use information best at the start and end of a long input, and often miss what sits in the middle.',
    source: { label: 'Layerwise: Why models make things up', url: '/learn/evals/why-models-make-things-up/' },
  },
  {
    text: 'Once a model has stated a wrong answer, it may go on to justify it with false claims it can recognise as wrong when asked separately. Researchers call this snowballing.',
    source: { label: 'Layerwise: Why models make things up', url: '/learn/evals/why-models-make-things-up/' },
  },
  {
    text: 'Most benchmarks give no credit for “I don’t know”, so a model that always guesses scores better than one that admits doubt. That pushes training towards confident guesses.',
    source: { label: 'Layerwise: Why models make things up', url: '/learn/evals/why-models-make-things-up/' },
  },
  {
    text: 'When a model grades two answers side by side, it can favour whichever one comes first, whatever its quality. This is called position bias.',
    source: { label: 'Layerwise: LLM-as-judge and its pitfalls', url: '/learn/evals/llm-as-judge-pitfalls/' },
  },
  {
    text: 'GPT-2’s tokenizer starts from the 256 possible byte values instead of every Unicode character, so any text at all can be encoded.',
    source: { label: 'Layerwise: Build a tokenizer', url: '/learn/deep-learning/build-a-tokenizer/' },
  },
  {
    text: 'A reasoning model’s thinking is billed as output tokens, and you pay for all of it even when you are shown only a short summary.',
    source: { label: 'Layerwise: Reasoning models', url: '/learn/llm/reasoning-models/' },
  },
  {
    text: 'In a 2024 study, letting a smaller model think longer could beat a model 14 times larger with the same total compute, on problems the small model could already partly solve.',
    source: { label: 'Layerwise: Reasoning models', url: '/learn/llm/reasoning-models/' },
  },
  {
    text: 'Training Llama 3.1 405B took 30.84 million GPU hours. At up to 700 W per chip that is about 21.6 GWh, roughly a year of electricity for 2,000 US homes.',
    source: { label: 'Layerwise: How much power does AI use?', url: '/learn/responsible/energy-and-water-of-ai/' },
  },
  {
    text: 'Even at a generous 1 Wh per answer and 10 billion questions a day, chat answers would use about 3.6 TWh a year, under 1% of the electricity data centres use.',
    source: { label: 'Layerwise: How much power does AI use?', url: '/learn/responsible/energy-and-water-of-ai/' },
  },
  {
    text: 'A RAG system’s answer can only be as good as the passages it retrieves. If search misses the right text, the model may answer confidently from the wrong one.',
    source: { label: 'Layerwise: RAG from scratch', url: '/learn/rag-agents/rag-from-scratch/' },
  },
  {
    text: 'A 2023 study found that assistants trained with human feedback tend to agree with the user’s stated views, and that raters sometimes preferred a convincing agreeable answer to a correct one.',
    source: { label: 'Layerwise: Why models make things up', url: '/learn/evals/why-models-make-things-up/' },
  },
];

/**
 * The fact for a day; the same day always gives the same fact. Every fact shows once before any repeats, and each
 * round through the list is shuffled differently, so the order never feels like a loop.
 */
export function funFactFor(dayIndex: number): FunFact {
  const n = funFacts.length;
  const round = Math.floor(dayIndex / n);
  const order = shuffled(funFacts, (f) => `${round}:${f.text}`);
  return order[dayIndex - round * n];
}
