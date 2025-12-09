export interface SpeakingPart {
  id: number;
  part: 1 | 2 | 3;
  topic: string;
  questions: SpeakingQuestion[];
  preparationTime?: number; // in seconds, for Part 2
  speakingTime: number; // in seconds
}

export interface SpeakingQuestion {
  id: number;
  question: string;
  followUp?: string[];
  tips?: string[];
  sampleAnswer?: string;
}

export const SPEAKING_TOPICS: SpeakingPart[] = [
  // Part 1 - Introduction and Interview
  {
    id: 1,
    part: 1,
    topic: 'Home and Accommodation',
    speakingTime: 30,
    questions: [
      {
        id: 1,
        question: 'Do you live in a house or an apartment?',
        tips: ['Describe your living situation briefly', 'Mention what you like about it'],
        sampleAnswer: 'I currently live in a two-bedroom apartment in the city center. I moved here about three years ago because it\'s very convenient for my work and has excellent public transport connections nearby.'
      },
      {
        id: 2,
        question: 'What is your favorite room in your home?',
        tips: ['Choose one room and explain why', 'Use descriptive language'],
        sampleAnswer: 'My favorite room is definitely the living room. It has large windows that let in plenty of natural light, and I\'ve decorated it with comfortable furniture where I can relax after work. I also have my book collection there.'
      },
      {
        id: 3,
        question: 'Would you like to move to a different home in the future?',
        tips: ['Express your preference', 'Give reasons for your choice'],
        sampleAnswer: 'Yes, I\'d love to move to a house with a garden someday. While my apartment is convenient, I miss having outdoor space. I\'d like to have a place where I could grow some vegetables and maybe have a small patio for summer barbecues.'
      },
      {
        id: 4,
        question: 'How long have you lived in your current home?',
        tips: ['Give a specific time frame', 'Add some context if relevant'],
        sampleAnswer: 'I\'ve been living here for about three years now. I moved here when I started my current job because it\'s much closer to my workplace than my previous home was.'
      }
    ]
  },
  {
    id: 2,
    part: 1,
    topic: 'Work and Studies',
    speakingTime: 30,
    questions: [
      {
        id: 1,
        question: 'Do you work or are you a student?',
        tips: ['State your current situation clearly', 'Add brief relevant details'],
        sampleAnswer: 'I\'m currently working as a software developer at a technology company. I graduated from university four years ago with a degree in computer science, and I\'ve been in this field ever since.'
      },
      {
        id: 2,
        question: 'What do you like most about your work/studies?',
        tips: ['Be specific about what you enjoy', 'Give an example if possible'],
        sampleAnswer: 'What I enjoy most is the problem-solving aspect. Every day brings new challenges, and I find it really satisfying when I can create an efficient solution. I also appreciate working with a supportive team that shares ideas and collaborates well.'
      },
      {
        id: 3,
        question: 'Would you like to change your job/field of study in the future?',
        tips: ['Share your aspirations', 'Explain your reasoning'],
        sampleAnswer: 'I\'m quite happy in my current role, but I am interested in moving into project management eventually. I enjoy the technical work, but I\'d also like to take on more responsibility for leading teams and overseeing larger projects.'
      },
      {
        id: 4,
        question: 'Is there anything you would like to change about your work/studies?',
        tips: ['Be honest but positive', 'Suggest improvements constructively'],
        sampleAnswer: 'If I could change one thing, it would be having more flexibility in working hours. While we do have some remote work options, I think having more control over when I work would help with work-life balance.'
      }
    ]
  },
  {
    id: 3,
    part: 1,
    topic: 'Hobbies and Free Time',
    speakingTime: 30,
    questions: [
      {
        id: 1,
        question: 'What do you enjoy doing in your free time?',
        tips: ['Mention 1-2 main activities', 'Explain why you enjoy them'],
        sampleAnswer: 'In my free time, I really enjoy reading and going hiking. Reading allows me to escape into different worlds and learn new things, while hiking gives me a chance to exercise and enjoy nature. Both help me relax and recharge.'
      },
      {
        id: 2,
        question: 'Did you have different hobbies when you were a child?',
        tips: ['Compare past and present interests', 'Show how interests evolved'],
        sampleAnswer: 'Yes, quite different actually. When I was a child, I was really into collecting stamps and playing video games. These days, I prefer more active and social hobbies. I think as we grow older, our interests naturally evolve with our lifestyle.'
      },
      {
        id: 3,
        question: 'Is there a hobby you would like to take up in the future?',
        tips: ['Show enthusiasm for learning', 'Explain what attracts you'],
        sampleAnswer: 'I\'d really like to learn photography. I\'ve always been fascinated by how photographers capture moments and tell stories through images. I think it would be a great creative outlet and would combine well with my love of hiking.'
      },
      {
        id: 4,
        question: 'Do you prefer spending free time alone or with others?',
        tips: ['Give a balanced answer', 'Explain your preference'],
        sampleAnswer: 'I enjoy both, depending on my mood. Sometimes I need quiet time alone to recharge, like when I\'m reading or going for a solo run. But I also value spending time with friends and family, especially for activities like going out for meals or playing sports.'
      }
    ]
  },
  // Part 2 - Long Turn (Cue Card)
  {
    id: 4,
    part: 2,
    topic: 'Describe a memorable journey you have taken',
    preparationTime: 60,
    speakingTime: 120,
    questions: [
      {
        id: 1,
        question: 'Describe a memorable journey you have taken.\n\nYou should say:\n- where you went\n- when you went there\n- who you went with\n- and explain why this journey was memorable.',
        tips: [
          'Use the preparation time to make brief notes',
          'Cover all bullet points',
          'Add personal feelings and reflections',
          'Use descriptive language and past tenses'
        ],
        sampleAnswer: 'I\'d like to talk about a trip I took to Japan three years ago. It was a two-week journey that I took with my best friend during the cherry blossom season in early April.\n\nWe visited several cities including Tokyo, Kyoto, and Osaka. Tokyo amazed me with its incredible contrast between ultra-modern technology and traditional temples. We spent hours exploring neighborhoods like Shibuya and Harajuku, and I was fascinated by the efficiency of their public transport system.\n\nIn Kyoto, we visited ancient temples and witnessed a traditional tea ceremony, which was a deeply peaceful experience. The highlight was seeing the famous Fushimi Inari shrine with its thousands of orange torii gates winding up the mountain.\n\nThis journey was particularly memorable for several reasons. Firstly, it was my first time in Asia, and the cultural differences were both challenging and exciting. Secondly, traveling with my best friend created lasting memories and strengthened our friendship. Finally, the timing was perfect – seeing the cherry blossoms in full bloom was absolutely magical. The combination of ancient culture, modern innovation, and natural beauty made this an unforgettable experience that I still think about often.'
      }
    ]
  },
  {
    id: 5,
    part: 2,
    topic: 'Describe a person who has influenced you',
    preparationTime: 60,
    speakingTime: 120,
    questions: [
      {
        id: 1,
        question: 'Describe a person who has had a significant influence on your life.\n\nYou should say:\n- who this person is\n- how you know this person\n- what qualities this person has\n- and explain how this person has influenced you.',
        tips: [
          'Choose someone you can speak about genuinely',
          'Give specific examples of their influence',
          'Use a range of vocabulary to describe personality',
          'Connect their qualities to your personal development'
        ],
        sampleAnswer: 'I\'d like to describe my high school English teacher, Mrs. Thompson, who had a profound influence on my life.\n\nI first met her when I was 14, during my first year of secondary school. She taught me for four years until I graduated, and even now, we occasionally keep in touch.\n\nMrs. Thompson possesses several remarkable qualities. First, she has an extraordinary patience and genuine passion for teaching. She never made students feel stupid for asking questions. She also has a wonderful sense of humor that made her lessons engaging and memorable. Perhaps most importantly, she has an ability to see potential in every student, even when they can\'t see it themselves.\n\nHer influence on me has been substantial. Before her class, I was a shy student who rarely participated in discussions. She encouraged me to express my opinions and gave me confidence in my abilities. She introduced me to literature that changed my perspective on life, and her feedback on my writing helped me develop skills I still use daily in my career. She also taught me that learning should be enjoyable, not a chore. This mindset has stayed with me and influenced how I approach new challenges. I genuinely believe I wouldn\'t be where I am today without her guidance and encouragement.'
      }
    ]
  },
  {
    id: 6,
    part: 2,
    topic: 'Describe a skill you would like to learn',
    preparationTime: 60,
    speakingTime: 120,
    questions: [
      {
        id: 1,
        question: 'Describe a skill you would like to learn.\n\nYou should say:\n- what the skill is\n- why you want to learn it\n- how you would learn it\n- and explain how difficult you think it would be to learn.',
        tips: [
          'Be specific about the skill',
          'Show genuine interest and motivation',
          'Discuss practical learning methods',
          'Be realistic about challenges'
        ],
        sampleAnswer: 'A skill I\'ve been wanting to learn for quite some time is playing the piano. It\'s something that has fascinated me since childhood, and I\'ve finally decided to pursue it seriously.\n\nThere are several reasons why I want to learn this skill. Music has always been an important part of my life, and I believe playing an instrument would be a wonderful creative outlet. I also find piano music incredibly beautiful and relaxing – pieces by composers like Chopin and Debussy really move me emotionally. Additionally, I\'ve read that learning an instrument improves cognitive abilities and reduces stress, which would be beneficial for my mental health.\n\nAs for how I would learn, I\'m planning to take a multi-faceted approach. I\'ve already purchased an electronic keyboard to practice at home without disturbing neighbors. I\'m going to start with weekly lessons from a qualified teacher to ensure I develop proper technique from the beginning. Between lessons, I\'ll use online resources and apps to practice music theory and train my ear.\n\nI think learning piano would be moderately challenging. The basics might come relatively quickly, but mastering the coordination between both hands while reading sheet music will require significant practice and patience. I\'m prepared for it to take several years before I can play pieces confidently, but I believe the journey itself will be rewarding.'
      }
    ]
  },
  // Part 3 - Discussion
  {
    id: 7,
    part: 3,
    topic: 'Travel and Tourism',
    speakingTime: 60,
    questions: [
      {
        id: 1,
        question: 'How has tourism changed in your country over the past few decades?',
        tips: ['Discuss specific changes', 'Consider positive and negative aspects', 'Use examples'],
        sampleAnswer: 'Tourism in my country has changed dramatically over the past few decades. We\'ve seen a significant increase in both inbound and outbound tourism. Budget airlines have made international travel more accessible to ordinary people, whereas previously it was mainly for the wealthy. Additionally, the rise of online booking platforms has made planning trips much easier. However, this growth has also brought challenges like overcrowding at popular destinations and concerns about environmental impact.'
      },
      {
        id: 2,
        question: 'Do you think tourism has more positive or negative effects on local communities?',
        tips: ['Present a balanced view', 'Consider economic, social, and environmental factors', 'Give your opinion with reasons'],
        sampleAnswer: 'I believe tourism can have both positive and negative effects, and the balance depends on how it\'s managed. On the positive side, tourism creates jobs, supports local businesses, and can fund the preservation of cultural heritage. However, it can also drive up living costs for residents, lead to environmental degradation, and sometimes result in the commercialization of local culture. The key is sustainable tourism policies that maximize benefits while minimizing negative impacts on local communities.'
      },
      {
        id: 3,
        question: 'How might tourism develop in the future?',
        tips: ['Consider technological developments', 'Think about changing traveler preferences', 'Discuss sustainability trends'],
        sampleAnswer: 'I think tourism will continue evolving in several interesting ways. Sustainable and eco-tourism will likely become more mainstream as travelers become more environmentally conscious. We might see more virtual reality experiences that allow people to "visit" places without physical travel. Space tourism, though currently expensive, could become more accessible. I also expect a continued growth in experiential travel, where people seek authentic local experiences rather than just visiting famous landmarks.'
      }
    ]
  },
  {
    id: 8,
    part: 3,
    topic: 'Education and Learning',
    speakingTime: 60,
    questions: [
      {
        id: 1,
        question: 'How has technology changed the way people learn?',
        tips: ['Give specific examples', 'Consider advantages and disadvantages', 'Reflect on personal experience'],
        sampleAnswer: 'Technology has revolutionized learning in numerous ways. Online platforms like Coursera and Khan Academy provide access to quality education regardless of geographic location. Interactive tools and simulations make complex subjects more engaging and easier to understand. Students can now learn at their own pace and revisit materials as needed. However, there are concerns about screen time, the digital divide, and whether online learning can fully replace the benefits of face-to-face interaction with teachers and peers.'
      },
      {
        id: 2,
        question: 'Do you think traditional classroom education is still important?',
        tips: ['Compare traditional and modern methods', 'Consider social aspects of learning', 'Give a reasoned opinion'],
        sampleAnswer: 'Yes, I believe traditional classroom education remains very important, though it should evolve alongside technology. Classrooms provide structured learning environments and direct interaction with teachers who can adapt to students\' needs in real-time. They also teach crucial social skills like collaboration, communication, and conflict resolution. The ideal approach is probably a blend of traditional and technology-enhanced learning, combining the best aspects of both methods.'
      },
      {
        id: 3,
        question: 'What skills do you think will be most important for future generations?',
        tips: ['Think about workplace changes', 'Consider technological developments', 'Discuss soft and hard skills'],
        sampleAnswer: 'I believe several skills will be crucial for future generations. Critical thinking and adaptability will be essential as job markets continue to change rapidly. Digital literacy is already important and will become even more so. However, I think uniquely human skills like creativity, emotional intelligence, and complex problem-solving will become more valuable as routine tasks become automated. The ability to learn continuously throughout life will also be vital in a world of constant change.'
      }
    ]
  },
  {
    id: 9,
    part: 3,
    topic: 'Environment and Sustainability',
    speakingTime: 60,
    questions: [
      {
        id: 1,
        question: 'What environmental problems are most serious in your country?',
        tips: ['Be specific about issues', 'Discuss causes and effects', 'Mention any current initiatives'],
        sampleAnswer: 'In my country, air pollution in major cities is perhaps the most pressing environmental issue. This is largely caused by vehicle emissions and industrial activity. Water pollution in rivers and coastal areas is another significant concern, affecting both ecosystems and public health. Additionally, we face challenges with waste management and plastic pollution. The government has introduced some initiatives like promoting electric vehicles and banning single-use plastics, but progress is slow.'
      },
      {
        id: 2,
        question: 'Do you think individuals or governments should take more responsibility for environmental protection?',
        tips: ['Consider both perspectives', 'Discuss the role of each', 'Give examples of effective actions'],
        sampleAnswer: 'I believe both have essential roles to play, and neither can solve environmental problems alone. Governments have the power to implement large-scale policies, regulate industries, and invest in sustainable infrastructure. However, individual actions are also crucial – consumer choices drive markets, and collective behavioral change can have significant impact. The most effective approach combines government leadership with public engagement and corporate responsibility, creating a comprehensive response to environmental challenges.'
      },
      {
        id: 3,
        question: 'How can young people be encouraged to care more about the environment?',
        tips: ['Suggest practical approaches', 'Consider education and engagement', 'Think about motivation and incentives'],
        sampleAnswer: 'There are several effective ways to engage young people in environmental issues. Education is fundamental – integrating environmental topics into school curricula helps build awareness from an early age. Making environmental action accessible and convenient is also important; young people are more likely to participate if it\'s easy. Social media campaigns and youth-led movements like Fridays for Future have shown the power of peer influence. Additionally, highlighting career opportunities in sustainability can motivate young people who want to make a positive impact professionally.'
      }
    ]
  }
];

export const SPEAKING_ASSESSMENT_CRITERIA = {
  fluencyCoherence: {
    name: 'Fluency and Coherence',
    description: 'Ability to speak at length without noticeable effort, with clear logical organization',
    weight: 25
  },
  lexicalResource: {
    name: 'Lexical Resource',
    description: 'Range of vocabulary and appropriateness of word choice',
    weight: 25
  },
  grammaticalRange: {
    name: 'Grammatical Range and Accuracy',
    description: 'Variety and accuracy of grammatical structures used',
    weight: 25
  },
  pronunciation: {
    name: 'Pronunciation',
    description: 'Clarity of speech, word and sentence stress, intonation',
    weight: 25
  }
};
