export interface ListeningSection {
  id: number;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  audioUrl: string; // We'll use free audio or text-to-speech
  transcript: string;
  questions: ListeningQuestion[];
  duration: number; // in seconds
}

export interface ListeningQuestion {
  id: number;
  type: 'multiple-choice' | 'fill-blank' | 'matching' | 'map-labeling';
  question: string;
  options?: string[];
  correctAnswer: string;
  timestamp?: number; // When the answer appears in the audio
}

export const LISTENING_SECTIONS: ListeningSection[] = [
  {
    id: 1,
    title: 'University Library Tour',
    description: 'A conversation between a librarian and new students about library facilities',
    difficulty: 'easy',
    audioUrl: '', // Will use Web Speech API for TTS
    duration: 180,
    transcript: `Welcome to the Central University Library. My name is Sarah, and I'll be showing you around today.

First, let me tell you about our opening hours. The library is open from 8 AM to 10 PM on weekdays, and from 9 AM to 6 PM on weekends. During exam periods, we extend our hours until midnight.

Now, if you look to your left, you'll see the main reading room. This room has space for 200 students and is a quiet study zone. Mobile phones must be switched off in this area. You can use laptops, but please keep the keyboard sounds to a minimum.

On the right, we have the computer lab. There are 50 computers available for student use. You can book a computer for up to 3 hours per day. To book, you'll need your student ID card.

The book collection is spread across three floors. The ground floor has general reference books and journals. The first floor contains science and technology materials. The second floor houses humanities and social sciences.

To borrow books, you'll need to register for a library card at the front desk. Undergraduate students can borrow up to 10 books for 2 weeks. Postgraduate students can borrow 15 books for 4 weeks. Late returns incur a fine of 50 pence per day per book.

We also have group study rooms that can be booked online. Each room accommodates 4 to 8 people and can be booked for up to 3 hours at a time. These rooms are very popular during exam season, so I recommend booking early.

Finally, our café is located on the ground floor near the entrance. It's open from 8:30 AM to 5 PM and offers coffee, snacks, and light meals. Please note that food and drinks are not allowed in the main library areas.

Do you have any questions?`,
    questions: [
      {
        id: 1,
        type: 'fill-blank',
        question: 'The library opens at _____ AM on weekdays.',
        correctAnswer: '8',
        timestamp: 15
      },
      {
        id: 2,
        type: 'fill-blank',
        question: 'The main reading room has space for _____ students.',
        correctAnswer: '200',
        timestamp: 35
      },
      {
        id: 3,
        type: 'multiple-choice',
        question: 'How many computers are in the computer lab?',
        options: ['30', '40', '50', '60'],
        correctAnswer: '50',
        timestamp: 50
      },
      {
        id: 4,
        type: 'fill-blank',
        question: 'Science and technology materials are on the _____ floor.',
        correctAnswer: 'first',
        timestamp: 70
      },
      {
        id: 5,
        type: 'multiple-choice',
        question: 'How many books can undergraduate students borrow?',
        options: ['5 books', '10 books', '12 books', '15 books'],
        correctAnswer: '10 books',
        timestamp: 90
      },
      {
        id: 6,
        type: 'fill-blank',
        question: 'Postgraduate students can borrow books for _____ weeks.',
        correctAnswer: '4',
        timestamp: 95
      },
      {
        id: 7,
        type: 'fill-blank',
        question: 'The late return fine is _____ pence per day per book.',
        correctAnswer: '50',
        timestamp: 105
      },
      {
        id: 8,
        type: 'multiple-choice',
        question: 'Group study rooms can accommodate how many people?',
        options: ['2 to 4', '4 to 8', '6 to 10', '8 to 12'],
        correctAnswer: '4 to 8',
        timestamp: 120
      },
      {
        id: 9,
        type: 'fill-blank',
        question: 'The café opens at 8:30 AM and closes at _____ PM.',
        correctAnswer: '5',
        timestamp: 150
      },
      {
        id: 10,
        type: 'multiple-choice',
        question: 'Where is the café located?',
        options: ['First floor', 'Second floor', 'Ground floor near entrance', 'Basement'],
        correctAnswer: 'Ground floor near entrance',
        timestamp: 145
      }
    ]
  },
  {
    id: 2,
    title: 'Travel Agency Inquiry',
    description: 'A customer calling a travel agency to book a holiday package',
    difficulty: 'easy',
    audioUrl: '',
    duration: 200,
    transcript: `Travel Agent: Good morning, Sunshine Travel Agency. How can I help you today?

Customer: Hello, I'm interested in booking a holiday package to Spain. Could you tell me what's available for next month?

Travel Agent: Of course! We have several excellent packages for Spain. When exactly are you looking to travel?

Customer: I was thinking around the 15th of March, for about a week.

Travel Agent: Perfect. And how many people will be traveling?

Customer: It'll be myself, my wife, and our two children. They're 8 and 12 years old.

Travel Agent: Wonderful, a family trip. We have a lovely package to Costa Brava that's very popular with families. It includes return flights from London Heathrow, 7 nights at a 4-star hotel with breakfast and dinner, and a free excursion to Barcelona.

Customer: That sounds interesting. How much would that be?

Travel Agent: For a family of four, the total would be £2,400. That's £600 per person, but children under 12 receive a 20% discount.

Customer: Oh, that's good to know. What about activities for the children?

Travel Agent: The hotel has a kids' club that runs from 10 AM to 4 PM every day. There's also a swimming pool, a games room, and the beach is just 200 meters away.

Customer: Excellent. What about the flight times?

Travel Agent: The outbound flight departs at 9:15 AM and arrives at 12:30 PM local time. The return flight leaves at 3:45 PM and arrives back at 5 PM UK time.

Customer: Those times are quite convenient. Is travel insurance included?

Travel Agent: I'm afraid travel insurance isn't included in the package price. We can add comprehensive family insurance for an additional £80.

Customer: I see. And what's the deposit required?

Travel Agent: We require a deposit of £400 to secure the booking, with the balance due 6 weeks before departure.

Customer: That all sounds reasonable. Can I call you back tomorrow to confirm?

Travel Agent: Absolutely. I'll hold this package for 48 hours. Can I take your phone number?

Customer: Yes, it's 07845 392167.

Travel Agent: Thank you. Is there anything else I can help you with today?

Customer: No, that's everything. Thank you for your help.

Travel Agent: You're welcome. Have a lovely day!`,
    questions: [
      {
        id: 1,
        type: 'fill-blank',
        question: 'The customer wants to travel around the 15th of _____.',
        correctAnswer: 'March',
        timestamp: 25
      },
      {
        id: 2,
        type: 'fill-blank',
        question: 'The children are _____ and 12 years old.',
        correctAnswer: '8',
        timestamp: 40
      },
      {
        id: 3,
        type: 'multiple-choice',
        question: 'What is the destination being discussed?',
        options: ['Costa Rica', 'Costa Brava', 'Costa del Sol', 'Costa Verde'],
        correctAnswer: 'Costa Brava',
        timestamp: 55
      },
      {
        id: 4,
        type: 'fill-blank',
        question: 'The hotel rating is _____ stars.',
        correctAnswer: '4',
        timestamp: 60
      },
      {
        id: 5,
        type: 'fill-blank',
        question: 'The total price for the family is £_____.',
        correctAnswer: '2400',
        timestamp: 75
      },
      {
        id: 6,
        type: 'multiple-choice',
        question: 'What discount do children under 12 receive?',
        options: ['10%', '15%', '20%', '25%'],
        correctAnswer: '20%',
        timestamp: 80
      },
      {
        id: 7,
        type: 'fill-blank',
        question: 'The kids\' club runs from 10 AM to _____ PM.',
        correctAnswer: '4',
        timestamp: 95
      },
      {
        id: 8,
        type: 'fill-blank',
        question: 'The beach is _____ meters from the hotel.',
        correctAnswer: '200',
        timestamp: 105
      },
      {
        id: 9,
        type: 'fill-blank',
        question: 'The outbound flight departs at _____ AM.',
        correctAnswer: '9:15',
        timestamp: 115
      },
      {
        id: 10,
        type: 'fill-blank',
        question: 'Family travel insurance costs an additional £_____.',
        correctAnswer: '80',
        timestamp: 135
      },
      {
        id: 11,
        type: 'fill-blank',
        question: 'The deposit required is £_____.',
        correctAnswer: '400',
        timestamp: 145
      },
      {
        id: 12,
        type: 'fill-blank',
        question: 'The customer\'s phone number is 07845 _____.',
        correctAnswer: '392167',
        timestamp: 165
      }
    ]
  },
  {
    id: 3,
    title: 'Environmental Science Lecture',
    description: 'A university lecture about renewable energy sources',
    difficulty: 'medium',
    audioUrl: '',
    duration: 300,
    transcript: `Good afternoon, everyone. Today, we're going to examine the current state and future prospects of renewable energy sources. This is increasingly important as we face the twin challenges of climate change and energy security.

Let's begin with solar power. Over the past decade, the cost of solar photovoltaic panels has dropped by approximately 89 percent. This dramatic reduction has made solar energy competitive with fossil fuels in many regions. China currently leads the world in solar capacity, with over 250 gigawatts installed. The United States comes second with about 75 gigawatts, followed by Japan and Germany.

Wind energy has also seen remarkable growth. Global wind capacity reached 743 gigawatts in 2020. Offshore wind farms, in particular, have become increasingly efficient. The largest offshore wind farm in the world is currently Hornsea One in the UK, which has a capacity of 1.2 gigawatts and can power over one million homes.

Now, let's discuss hydroelectric power, which remains the largest source of renewable electricity globally. It accounts for approximately 16 percent of world electricity production. However, the construction of large dams has become controversial due to environmental and social impacts. As a result, there's growing interest in small-scale hydroelectric projects and run-of-river systems.

Geothermal energy offers interesting possibilities, particularly in volcanically active regions. Iceland generates about 25 percent of its electricity from geothermal sources and uses geothermal heating for 90 percent of its buildings. Other countries with significant geothermal resources include the Philippines, Indonesia, and New Zealand.

One of the main challenges with renewable energy is intermittency – the sun doesn't always shine, and the wind doesn't always blow. This has led to increased focus on energy storage solutions. Battery technology has improved significantly, with lithium-ion battery costs falling by 85 percent since 2010. Tesla's Hornsdale Power Reserve in Australia, with a capacity of 150 megawatts, has demonstrated that large-scale battery storage can effectively stabilize power grids.

Looking at the bigger picture, the International Energy Agency predicts that renewable sources will provide 30 percent of global electricity by 2024. By 2050, some forecasts suggest renewables could account for up to 86 percent of global power generation.

However, the transition faces several obstacles. First, there's the challenge of grid infrastructure – many existing power grids were designed for centralized fossil fuel plants, not distributed renewable generation. Upgrading these grids will require investment of approximately 4 trillion dollars globally by 2030.

Second, there's the issue of materials supply. Wind turbines require rare earth elements, and solar panels need silicon and silver. As production scales up, we must ensure sustainable and ethical sourcing of these materials.

Finally, we need to address the social dimensions of the energy transition. Communities dependent on fossil fuel industries need support to transition to new economic opportunities. This concept, known as a "just transition," is essential for maintaining public support for climate action.

In conclusion, while renewable energy has made tremendous progress, the path to a fully sustainable energy system requires continued technological innovation, policy support, and attention to both environmental and social considerations.

Are there any questions?`,
    questions: [
      {
        id: 1,
        type: 'fill-blank',
        question: 'Solar panel costs have dropped by approximately _____ percent in the past decade.',
        correctAnswer: '89',
        timestamp: 30
      },
      {
        id: 2,
        type: 'fill-blank',
        question: 'China has over _____ gigawatts of installed solar capacity.',
        correctAnswer: '250',
        timestamp: 45
      },
      {
        id: 3,
        type: 'fill-blank',
        question: 'Global wind capacity reached _____ gigawatts in 2020.',
        correctAnswer: '743',
        timestamp: 65
      },
      {
        id: 4,
        type: 'multiple-choice',
        question: 'What is the capacity of Hornsea One wind farm?',
        options: ['0.8 gigawatts', '1.0 gigawatts', '1.2 gigawatts', '1.5 gigawatts'],
        correctAnswer: '1.2 gigawatts',
        timestamp: 80
      },
      {
        id: 5,
        type: 'fill-blank',
        question: 'Hydroelectric power accounts for approximately _____ percent of world electricity production.',
        correctAnswer: '16',
        timestamp: 100
      },
      {
        id: 6,
        type: 'multiple-choice',
        question: 'What percentage of electricity does Iceland generate from geothermal sources?',
        options: ['15 percent', '20 percent', '25 percent', '30 percent'],
        correctAnswer: '25 percent',
        timestamp: 130
      },
      {
        id: 7,
        type: 'fill-blank',
        question: 'Iceland uses geothermal heating for _____ percent of its buildings.',
        correctAnswer: '90',
        timestamp: 135
      },
      {
        id: 8,
        type: 'fill-blank',
        question: 'Lithium-ion battery costs have fallen by _____ percent since 2010.',
        correctAnswer: '85',
        timestamp: 170
      },
      {
        id: 9,
        type: 'fill-blank',
        question: 'Tesla\'s Hornsdale Power Reserve has a capacity of _____ megawatts.',
        correctAnswer: '150',
        timestamp: 180
      },
      {
        id: 10,
        type: 'fill-blank',
        question: 'The IEA predicts renewables will provide _____ percent of global electricity by 2024.',
        correctAnswer: '30',
        timestamp: 200
      },
      {
        id: 11,
        type: 'fill-blank',
        question: 'Grid infrastructure upgrades will require investment of approximately _____ trillion dollars by 2030.',
        correctAnswer: '4',
        timestamp: 240
      },
      {
        id: 12,
        type: 'multiple-choice',
        question: 'What concept describes supporting communities dependent on fossil fuels during the energy transition?',
        options: ['Green transition', 'Just transition', 'Fair transition', 'Social transition'],
        correctAnswer: 'Just transition',
        timestamp: 275
      }
    ]
  }
];
