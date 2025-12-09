export interface AudioBook {
  id: number;
  title: string;
  author: string;
  description: string;
  duration: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  transcript: string;
  vocabulary: VocabularyItem[];
}

export interface VocabularyItem {
  word: string;
  definition: string;
  example: string;
  partOfSpeech: string;
}

export interface ReadingMaterial {
  id: number;
  title: string;
  content: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  wordCount: number;
  vocabulary: VocabularyItem[];
}

export interface GrammarTopic {
  id: number;
  title: string;
  description: string;
  explanation: string;
  examples: string[];
  exercises: GrammarExercise[];
}

export interface GrammarExercise {
  id: number;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface VocabularyTopic {
  id: number;
  topic: string;
  description: string;
  words: VocabularyItem[];
}

export const AUDIO_BOOKS: AudioBook[] = [
  {
    id: 1,
    title: 'The Power of Habits',
    author: 'Educational Content',
    description: 'Learn about how habits form and how to change them for a better life.',
    duration: '5 min',
    level: 'intermediate',
    category: 'Self Development',
    transcript: `Habits are the invisible architecture of our daily lives. They account for roughly 40 percent of our behaviors on any given day. Understanding how habits work is essential to improving our lives.

A habit is a routine behavior that is performed regularly and tends to occur subconsciously. The habit loop consists of three elements: the cue, the routine, and the reward. The cue triggers your brain to initiate a behavior. The routine is the behavior itself. The reward is the benefit you gain from doing the behavior.

To change a habit, you don't need to change everything at once. Start by identifying the cue that triggers your unwanted behavior. Then, experiment with different rewards to discover what drives your habit. Finally, develop a plan to change your routine while keeping the same cue and reward.

Research shows that it takes an average of 66 days to form a new habit, though this can vary widely depending on the complexity of the behavior. The key is consistency and patience.

Small habits can have a remarkable impact over time. Just as money multiplies through compound interest, the effects of your habits multiply as you repeat them. They may seem insignificant on any given day, yet the impact they deliver over months and years can be enormous.

By mastering your habits, you can unlock a better version of yourself. Start small, be consistent, and remember that every action is a vote for the type of person you wish to become.`,
    vocabulary: [
      { word: 'subconsciously', definition: 'without being aware of it', example: 'Many habits are performed subconsciously.', partOfSpeech: 'adverb' },
      { word: 'trigger', definition: 'something that causes something else to happen', example: 'The alarm clock is a trigger for getting out of bed.', partOfSpeech: 'noun/verb' },
      { word: 'consistency', definition: 'acting in the same way over time', example: 'Consistency is key to forming new habits.', partOfSpeech: 'noun' },
      { word: 'compound', definition: 'to increase by adding together over time', example: 'Good habits compound over years to create major results.', partOfSpeech: 'verb' }
    ]
  },
  {
    id: 2,
    title: 'Climate Change Explained',
    author: 'Educational Content',
    description: 'A clear explanation of climate change and its global effects.',
    duration: '6 min',
    level: 'intermediate',
    category: 'Science',
    transcript: `Climate change refers to long-term shifts in temperatures and weather patterns. While these shifts can be natural, since the 1800s, human activities have been the main driver of climate change, primarily due to burning fossil fuels like coal, oil, and gas.

Burning fossil fuels generates greenhouse gas emissions that act like a blanket wrapped around the Earth, trapping the sun's heat and raising temperatures. The main greenhouse gases responsible for climate change include carbon dioxide, methane, and nitrous oxide. Carbon dioxide is the most significant, primarily produced by burning fossil fuels for energy.

The consequences of climate change are far-reaching. Global temperatures have risen by about 1.1 degrees Celsius since the pre-industrial era. This warming has led to more frequent and intense heat waves, changes in precipitation patterns, rising sea levels, and more extreme weather events.

These changes affect ecosystems, agriculture, and human health. Many species are struggling to adapt to changing conditions. Crop yields are being affected by drought and extreme weather. Coastal communities face threats from rising sea levels and stronger storms.

However, solutions exist. Transitioning to renewable energy sources, improving energy efficiency, protecting forests, and changing consumption patterns can all help reduce greenhouse gas emissions. International agreements like the Paris Agreement aim to limit global warming and help countries adapt to climate change.

Individual actions also matter. Reducing energy consumption, choosing sustainable transportation, eating less meat, and supporting climate-friendly policies can all contribute to addressing this global challenge. The time to act is now, as the decisions we make today will shape the world for generations to come.`,
    vocabulary: [
      { word: 'fossil fuels', definition: 'fuels formed from ancient organisms, such as coal, oil, and gas', example: 'Burning fossil fuels releases carbon dioxide into the atmosphere.', partOfSpeech: 'noun' },
      { word: 'greenhouse gas', definition: 'gases that trap heat in the atmosphere', example: 'Carbon dioxide is the most common greenhouse gas.', partOfSpeech: 'noun' },
      { word: 'precipitation', definition: 'water that falls from clouds as rain, snow, etc.', example: 'Climate change is altering precipitation patterns worldwide.', partOfSpeech: 'noun' },
      { word: 'sustainable', definition: 'able to continue without causing damage to the environment', example: 'Sustainable transportation options include cycling and public transit.', partOfSpeech: 'adjective' }
    ]
  },
  {
    id: 3,
    title: 'The Art of Communication',
    author: 'Educational Content',
    description: 'Essential tips for effective verbal and non-verbal communication.',
    duration: '5 min',
    level: 'beginner',
    category: 'Communication',
    transcript: `Effective communication is one of the most important skills you can develop. Whether in personal relationships or professional settings, the ability to express yourself clearly and understand others is essential.

Communication involves more than just words. Research suggests that only about 7 percent of communication is verbal. The rest comes from tone of voice and body language. This means that how you say something is often more important than what you say.

Active listening is a crucial component of good communication. This means giving your full attention to the speaker, avoiding interruptions, and showing that you understand through verbal and non-verbal cues. Simple actions like nodding, maintaining eye contact, and asking clarifying questions demonstrate that you are engaged.

When speaking, clarity is key. Organize your thoughts before you speak, use simple and direct language, and check for understanding by asking questions. Avoid jargon unless you are certain your audience understands it.

Non-verbal communication includes facial expressions, gestures, posture, and eye contact. Being aware of your own body language and reading others' non-verbal cues can significantly improve your communication effectiveness.

Cultural differences also play a role in communication. What is considered polite or appropriate varies between cultures. Being aware of these differences and showing respect for different communication styles is important in our increasingly global world.

Finally, emotional intelligence – the ability to recognize and manage your own emotions and understand others' emotions – is fundamental to effective communication. By developing these skills, you can build stronger relationships and achieve better outcomes in all areas of life.`,
    vocabulary: [
      { word: 'non-verbal', definition: 'not involving words', example: 'Body language is a form of non-verbal communication.', partOfSpeech: 'adjective' },
      { word: 'cue', definition: 'a signal that prompts an action or response', example: 'Nodding is a cue that shows you are listening.', partOfSpeech: 'noun' },
      { word: 'jargon', definition: 'specialized vocabulary used by a particular group', example: 'Avoid technical jargon when speaking to general audiences.', partOfSpeech: 'noun' },
      { word: 'emotional intelligence', definition: 'the ability to understand and manage emotions', example: 'Emotional intelligence helps in resolving conflicts.', partOfSpeech: 'noun' }
    ]
  }
];

export const READING_MATERIALS: ReadingMaterial[] = [
  {
    id: 1,
    title: 'The Future of Artificial Intelligence',
    level: 'advanced',
    category: 'Technology',
    wordCount: 450,
    content: `Artificial intelligence has rapidly evolved from a concept in science fiction to a transformative technology that is reshaping virtually every industry. From healthcare diagnostics to autonomous vehicles, AI systems are demonstrating capabilities that were once thought to be exclusively human domains.

Machine learning, a subset of AI, has been particularly impactful. By analyzing vast amounts of data, machine learning algorithms can identify patterns and make predictions with remarkable accuracy. In healthcare, these systems can detect diseases from medical images with precision that rivals or exceeds that of human specialists.

However, the advancement of AI raises significant ethical questions. Concerns about job displacement are widespread, as automation threatens to replace human workers in numerous sectors. Studies suggest that up to 30 percent of current jobs could be automated by 2030, requiring massive workforce retraining and social adaptation.

Privacy is another major concern. AI systems often require enormous amounts of data to function effectively, raising questions about how personal information is collected, stored, and used. The potential for surveillance and the erosion of privacy has sparked debates about the need for robust regulatory frameworks.

There are also concerns about algorithmic bias. AI systems learn from historical data, which may contain biases that are then perpetuated or amplified by the technology. This can lead to discriminatory outcomes in areas such as hiring, lending, and criminal justice.

Looking ahead, the development of artificial general intelligence – AI that can perform any intellectual task that a human can – remains a subject of intense speculation and debate. While some experts believe this could be achieved within decades, others argue it may never be possible or desirable.

What is certain is that AI will continue to advance and integrate into our daily lives. The challenge for society is to harness its benefits while mitigating its risks, ensuring that this powerful technology serves humanity rather than undermining it.`,
    vocabulary: [
      { word: 'autonomous', definition: 'able to operate independently without human control', example: 'Autonomous vehicles can navigate without a driver.', partOfSpeech: 'adjective' },
      { word: 'algorithm', definition: 'a set of rules or processes followed by a computer', example: 'The algorithm analyzes data to make predictions.', partOfSpeech: 'noun' },
      { word: 'discriminatory', definition: 'treating some groups unfairly', example: 'Biased algorithms can lead to discriminatory outcomes.', partOfSpeech: 'adjective' },
      { word: 'mitigating', definition: 'making less severe or serious', example: 'Regulations aim at mitigating the risks of AI.', partOfSpeech: 'verb' }
    ]
  },
  {
    id: 2,
    title: 'Urban Green Spaces and Mental Health',
    level: 'intermediate',
    category: 'Health',
    wordCount: 380,
    content: `The relationship between urban green spaces and mental health has become an increasingly important area of research as more people worldwide live in cities. Studies consistently show that access to parks, gardens, and other natural areas in urban environments has significant positive effects on psychological well-being.

Research has found that spending just 20 minutes in a park setting significantly reduces stress hormone levels. People who live near green spaces report lower levels of anxiety and depression compared to those in areas dominated by concrete and buildings. The simple act of walking among trees or sitting in a garden appears to have measurable benefits for mental health.

There are several theories explaining why nature has this effect. Attention Restoration Theory suggests that natural environments allow our minds to recover from the mental fatigue caused by urban life and technology use. The sounds, sights, and smells of nature engage our attention in a gentle way that feels effortless compared to the demands of city living.

Biophilia, a term coined by biologist E.O. Wilson, describes the inherent human tendency to seek connections with nature and other forms of life. This theory suggests that our positive response to nature is hardwired into our biology, a result of our evolutionary history living in natural environments.

Beyond individual mental health, green spaces also provide opportunities for social interaction and community building, which are themselves important for psychological well-being. Community gardens, parks, and nature trails bring people together and foster a sense of belonging.

Urban planners are increasingly recognizing these benefits and incorporating green infrastructure into city design. From pocket parks to green roofs and urban forests, cities worldwide are working to bring more nature into the urban environment. This trend, sometimes called "biophilic design," aims to create cities that support both human health and ecological sustainability.

For individuals, the message is clear: even in the busiest urban environments, making time to connect with nature can significantly improve mental well-being.`,
    vocabulary: [
      { word: 'well-being', definition: 'the state of being comfortable, healthy, or happy', example: 'Green spaces improve psychological well-being.', partOfSpeech: 'noun' },
      { word: 'measurable', definition: 'able to be measured or quantified', example: 'The study found measurable benefits from park visits.', partOfSpeech: 'adjective' },
      { word: 'inherent', definition: 'existing as a natural or permanent part of something', example: 'Humans have an inherent connection to nature.', partOfSpeech: 'adjective' },
      { word: 'foster', definition: 'to encourage or promote the development of something', example: 'Parks foster community interaction.', partOfSpeech: 'verb' }
    ]
  },
  {
    id: 3,
    title: 'A Day at the Market',
    level: 'beginner',
    category: 'Daily Life',
    wordCount: 280,
    content: `Every Saturday morning, I visit the local farmers' market near my home. It opens at eight o'clock and is busiest around ten when most people arrive. I prefer to go early to get the freshest produce.

The market is in a large open space in the town center. There are about thirty stalls selling different products. Most vendors sell fruits and vegetables grown on local farms. You can find apples, oranges, potatoes, carrots, and many seasonal items.

I always start at the vegetable stall run by Mr. Chen. He has been selling vegetables here for twenty years. His tomatoes are famous in our town because they taste better than those in supermarkets. He grows them himself without chemicals.

Next to the vegetable stalls, there is a bakery stand. The smell of fresh bread fills the air. They make all kinds of bread, from simple white loaves to special pastries. I usually buy a loaf of whole wheat bread for the week.

There is also a cheese vendor who comes from a farm in the countryside. She makes cheese from the milk of her own cows. I often try samples before deciding what to buy. My favorite is her aged cheddar.

At the end of my visit, I stop at the flower stall. Fresh flowers brighten my home throughout the week. Sunflowers are my favorite, especially in summer.

I enjoy going to the market because the food is fresh and I can support local farmers. It is also a social activity where I meet neighbors and friends. Everyone knows each other, and the atmosphere is friendly. Shopping at the market feels very different from buying things at a big supermarket.`,
    vocabulary: [
      { word: 'produce', definition: 'fresh fruits and vegetables', example: 'The market sells organic produce.', partOfSpeech: 'noun' },
      { word: 'vendor', definition: 'a person who sells things', example: 'The cheese vendor comes every Saturday.', partOfSpeech: 'noun' },
      { word: 'samples', definition: 'small amounts of something to try', example: 'The store offers free samples to customers.', partOfSpeech: 'noun' },
      { word: 'atmosphere', definition: 'the feeling or mood of a place', example: 'The market has a friendly atmosphere.', partOfSpeech: 'noun' }
    ]
  }
];

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 1,
    title: 'Conditional Sentences',
    description: 'Learn about the different types of conditional sentences and when to use them.',
    explanation: `Conditional sentences express that something will happen only if a certain condition is met. There are four main types:

**Zero Conditional** (General truths)
Structure: If + present simple, present simple
Example: If you heat water to 100°C, it boils.

**First Conditional** (Real/possible future situations)
Structure: If + present simple, will + base verb
Example: If it rains tomorrow, I will take an umbrella.

**Second Conditional** (Unreal/hypothetical present or future)
Structure: If + past simple, would + base verb
Example: If I won the lottery, I would travel the world.

**Third Conditional** (Unreal past situations)
Structure: If + past perfect, would have + past participle
Example: If I had studied harder, I would have passed the exam.`,
    examples: [
      'If you study hard, you will succeed. (First Conditional)',
      'If I were rich, I would buy a yacht. (Second Conditional)',
      'If she had known, she would have helped. (Third Conditional)',
      'If you mix blue and yellow, you get green. (Zero Conditional)'
    ],
    exercises: [
      {
        id: 1,
        question: 'If it _____ tomorrow, we will cancel the picnic.',
        options: ['rains', 'rained', 'will rain', 'would rain'],
        correctAnswer: 'rains',
        explanation: 'First conditional uses present simple in the if-clause.'
      },
      {
        id: 2,
        question: 'If I _____ you, I would take the job.',
        options: ['am', 'was', 'were', 'be'],
        correctAnswer: 'were',
        explanation: 'Second conditional uses "were" for all subjects in formal English.'
      },
      {
        id: 3,
        question: 'If she had left earlier, she _____ the train.',
        options: ['catches', 'would catch', 'had caught', 'would have caught'],
        correctAnswer: 'would have caught',
        explanation: 'Third conditional uses "would have + past participle" in the main clause.'
      }
    ]
  },
  {
    id: 2,
    title: 'Relative Clauses',
    description: 'Master defining and non-defining relative clauses.',
    explanation: `Relative clauses provide additional information about a noun. They use relative pronouns: who, which, that, whose, where, when.

**Defining Relative Clauses** (essential information)
- No commas
- Can use 'that' instead of 'who/which'
Example: The woman who lives next door is a doctor.

**Non-defining Relative Clauses** (extra information)
- Use commas
- Cannot use 'that'
Example: My sister, who lives in Paris, is visiting next week.

**Relative Pronouns:**
- Who/that: for people
- Which/that: for things
- Whose: for possession
- Where: for places
- When: for times`,
    examples: [
      'The book that I borrowed was interesting. (defining)',
      'Paris, which is the capital of France, is beautiful. (non-defining)',
      'The man whose car was stolen reported it to the police.',
      'That is the restaurant where we had dinner.'
    ],
    exercises: [
      {
        id: 1,
        question: 'The woman _____ bag was stolen called the police.',
        options: ['who', 'which', 'whose', 'where'],
        correctAnswer: 'whose',
        explanation: '"Whose" is used to show possession.'
      },
      {
        id: 2,
        question: 'This is the hotel _____ we stayed last summer.',
        options: ['which', 'where', 'when', 'who'],
        correctAnswer: 'where',
        explanation: '"Where" is used for places.'
      },
      {
        id: 3,
        question: 'My brother, _____ lives in London, is coming to visit.',
        options: ['that', 'who', 'which', 'whose'],
        correctAnswer: 'who',
        explanation: '"Who" is used for people in non-defining clauses. Note: "that" cannot be used in non-defining clauses.'
      }
    ]
  },
  {
    id: 3,
    title: 'Passive Voice',
    description: 'Learn when and how to use the passive voice effectively.',
    explanation: `The passive voice is used when the action is more important than who performs it, or when the doer is unknown.

**Formation:**
Subject + be (correct tense) + past participle

**Examples by tense:**
- Present Simple: The report is written every week.
- Past Simple: The building was constructed in 1990.
- Present Perfect: The project has been completed.
- Future: The results will be announced tomorrow.
- Modal: The work must be finished by Friday.

**When to use passive:**
- When the doer is unknown: My car was stolen.
- When the action is more important: The bridge was built in 1920.
- In formal/academic writing: The experiment was conducted...
- When the doer is obvious: He was arrested. (by police - obvious)`,
    examples: [
      'The letter was sent yesterday.',
      'English is spoken in many countries.',
      'The new hospital will be opened next month.',
      'The documents have been signed by the director.'
    ],
    exercises: [
      {
        id: 1,
        question: 'The cake _____ by my grandmother every Sunday.',
        options: ['bakes', 'is baked', 'baked', 'was baking'],
        correctAnswer: 'is baked',
        explanation: 'Present simple passive: is + past participle.'
      },
      {
        id: 2,
        question: 'The homework _____ before the deadline.',
        options: ['must submit', 'must be submit', 'must be submitted', 'must submitted'],
        correctAnswer: 'must be submitted',
        explanation: 'Modal passive: modal + be + past participle.'
      },
      {
        id: 3,
        question: 'The concert _____ due to bad weather.',
        options: ['cancelled', 'was cancelled', 'has cancelled', 'is cancelling'],
        correctAnswer: 'was cancelled',
        explanation: 'Past simple passive: was/were + past participle.'
      }
    ]
  }
];

export const VOCABULARY_TOPICS: VocabularyTopic[] = [
  {
    id: 1,
    topic: 'Education',
    description: 'Essential vocabulary for discussing education and academic topics.',
    words: [
      { word: 'curriculum', definition: 'the subjects comprising a course of study', example: 'The new curriculum includes more practical skills.', partOfSpeech: 'noun' },
      { word: 'graduate', definition: 'to complete a degree or course of study', example: 'She will graduate from university next year.', partOfSpeech: 'verb' },
      { word: 'scholarship', definition: 'financial award for students based on achievement', example: 'He received a full scholarship to study abroad.', partOfSpeech: 'noun' },
      { word: 'tuition', definition: 'the money paid for instruction at a school', example: 'University tuition fees have increased significantly.', partOfSpeech: 'noun' },
      { word: 'semester', definition: 'a half-year term in a school or university', example: 'The first semester begins in September.', partOfSpeech: 'noun' },
      { word: 'dissertation', definition: 'a long essay on a particular subject for a degree', example: 'She spent two years writing her dissertation.', partOfSpeech: 'noun' },
      { word: 'plagiarism', definition: 'using someone elses work as your own', example: 'Plagiarism can result in expulsion from university.', partOfSpeech: 'noun' },
      { word: 'extracurricular', definition: 'activities outside the regular curriculum', example: 'Extracurricular activities include sports clubs and debate teams.', partOfSpeech: 'adjective' }
    ]
  },
  {
    id: 2,
    topic: 'Environment',
    description: 'Key vocabulary for environmental and sustainability discussions.',
    words: [
      { word: 'biodiversity', definition: 'the variety of plant and animal life in a habitat', example: 'The rainforest has incredible biodiversity.', partOfSpeech: 'noun' },
      { word: 'renewable', definition: 'able to be replenished naturally', example: 'Solar power is a renewable energy source.', partOfSpeech: 'adjective' },
      { word: 'ecosystem', definition: 'a biological community of interacting organisms', example: 'Pollution threatens the marine ecosystem.', partOfSpeech: 'noun' },
      { word: 'conservation', definition: 'protection of natural resources', example: 'Conservation efforts have helped save endangered species.', partOfSpeech: 'noun' },
      { word: 'emission', definition: 'the production and discharge of gas or radiation', example: 'We need to reduce carbon emissions.', partOfSpeech: 'noun' },
      { word: 'sustainable', definition: 'able to be maintained without depleting resources', example: 'We need more sustainable farming practices.', partOfSpeech: 'adjective' },
      { word: 'deforestation', definition: 'the clearing of forests', example: 'Deforestation is a major environmental concern.', partOfSpeech: 'noun' },
      { word: 'contamination', definition: 'the presence of unwanted polluting substances', example: 'Water contamination affects millions of people.', partOfSpeech: 'noun' }
    ]
  },
  {
    id: 3,
    topic: 'Technology',
    description: 'Modern vocabulary for technology and digital topics.',
    words: [
      { word: 'innovation', definition: 'a new method, idea, or product', example: 'Technological innovation drives economic growth.', partOfSpeech: 'noun' },
      { word: 'automation', definition: 'the use of machines to do tasks previously done by humans', example: 'Automation has transformed manufacturing.', partOfSpeech: 'noun' },
      { word: 'cybersecurity', definition: 'protection of computer systems from theft or damage', example: 'Cybersecurity is increasingly important for businesses.', partOfSpeech: 'noun' },
      { word: 'algorithm', definition: 'a set of rules followed by a computer', example: 'Social media algorithms affect what we see online.', partOfSpeech: 'noun' },
      { word: 'digital literacy', definition: 'the ability to use digital technology effectively', example: 'Digital literacy is essential in modern education.', partOfSpeech: 'noun' },
      { word: 'obsolete', definition: 'no longer produced or used; out of date', example: 'Many technologies quickly become obsolete.', partOfSpeech: 'adjective' },
      { word: 'virtual', definition: 'not physically existing but made to appear by software', example: 'Virtual meetings have become common.', partOfSpeech: 'adjective' },
      { word: 'bandwidth', definition: 'the capacity for data transfer', example: 'High bandwidth is needed for video streaming.', partOfSpeech: 'noun' }
    ]
  },
  {
    id: 4,
    topic: 'Health and Wellbeing',
    description: 'Vocabulary for health, fitness, and wellness topics.',
    words: [
      { word: 'chronic', definition: 'persisting for a long time or constantly recurring', example: 'Chronic stress can lead to health problems.', partOfSpeech: 'adjective' },
      { word: 'sedentary', definition: 'characterized by much sitting and little exercise', example: 'A sedentary lifestyle increases health risks.', partOfSpeech: 'adjective' },
      { word: 'preventive', definition: 'designed to prevent disease or other problems', example: 'Preventive healthcare saves money in the long run.', partOfSpeech: 'adjective' },
      { word: 'nutrition', definition: 'the process of providing food necessary for health', example: 'Good nutrition is essential for children.', partOfSpeech: 'noun' },
      { word: 'immunity', definition: 'the ability to resist infection', example: 'Vaccines help build immunity to diseases.', partOfSpeech: 'noun' },
      { word: 'rehabilitation', definition: 'the process of restoring health after illness or injury', example: 'Physical rehabilitation helped him walk again.', partOfSpeech: 'noun' },
      { word: 'epidemic', definition: 'a widespread occurrence of an infectious disease', example: 'The epidemic affected thousands of people.', partOfSpeech: 'noun' },
      { word: 'diagnosis', definition: 'identification of an illness through examination', example: 'Early diagnosis improves treatment outcomes.', partOfSpeech: 'noun' }
    ]
  }
];

export const BAND_SCORE_DESCRIPTIONS = {
  9: { label: 'Expert User', description: 'Complete command of the language with full accuracy and fluency.' },
  8: { label: 'Very Good User', description: 'Fully operational command with occasional inaccuracies.' },
  7: { label: 'Good User', description: 'Operational command with occasional inaccuracies and misunderstandings.' },
  6: { label: 'Competent User', description: 'Generally effective command despite some inaccuracies.' },
  5: { label: 'Modest User', description: 'Partial command, coping with overall meaning in most situations.' },
  4: { label: 'Limited User', description: 'Basic competence limited to familiar situations.' },
  3: { label: 'Extremely Limited User', description: 'Conveys and understands only general meaning in familiar situations.' },
  2: { label: 'Intermittent User', description: 'Great difficulty understanding spoken and written English.' },
  1: { label: 'Non User', description: 'No ability to use the language beyond a few isolated words.' }
};

export const STUDY_TIPS = [
  {
    category: 'Reading',
    tips: [
      'Skim the passage first to get the main idea before reading in detail.',
      'Practice reading under timed conditions regularly.',
      'Build vocabulary by reading diverse materials daily.',
      'Learn to identify key words in questions that guide you to answers.',
      'Don\'t spend too long on difficult questions - move on and return later.'
    ]
  },
  {
    category: 'Listening',
    tips: [
      'Read questions before each section begins.',
      'Listen for signpost words that indicate answers are coming.',
      'Practice with different accents - British, American, Australian.',
      'Write answers as you hear them - don\'t wait.',
      'Check spelling and grammar during transfer time.'
    ]
  },
  {
    category: 'Writing',
    tips: [
      'Plan your essay before you start writing.',
      'Use a variety of sentence structures and vocabulary.',
      'Always include an introduction, body paragraphs, and conclusion.',
      'Leave time to proofread and check for errors.',
      'Practice writing within the word limit regularly.'
    ]
  },
  {
    category: 'Speaking',
    tips: [
      'Speak clearly and at a natural pace - don\'t rush.',
      'Use the full preparation time in Part 2 to organize ideas.',
      'Extend your answers with examples and explanations.',
      'Don\'t memorize speeches - examiners can tell.',
      'Practice speaking English every day, even if only to yourself.'
    ]
  }
];
