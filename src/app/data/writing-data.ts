export interface WritingTask {
  id: number;
  type: 'task1' | 'task2';
  category: 'academic' | 'general';
  title: string;
  description: string;
  prompt: string;
  imageUrl?: string;
  chartData?: any;
  wordLimit: { min: number; max: number };
  timeLimit: number; // in minutes
  tips: string[];
  sampleAnswer?: string;
}

export const WRITING_TASKS: WritingTask[] = [
  // Task 1 - Academic
  {
    id: 1,
    type: 'task1',
    category: 'academic',
    title: 'Bar Chart - Internet Usage',
    description: 'Describe a bar chart showing internet usage by age group',
    prompt: 'The bar chart below shows the percentage of internet users in different age groups in three countries in 2020. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
    chartData: {
      type: 'bar',
      title: 'Internet Usage by Age Group in 2020',
      labels: ['16-24', '25-34', '35-44', '45-54', '55-64', '65+'],
      datasets: [
        { label: 'USA', data: [98, 97, 93, 88, 79, 62] },
        { label: 'UK', data: [99, 98, 95, 90, 83, 54] },
        { label: 'Japan', data: [96, 95, 91, 84, 72, 45] }
      ]
    },
    wordLimit: { min: 150, max: 200 },
    timeLimit: 20,
    tips: [
      'Start with an overview of the main trends',
      'Compare and contrast the data between countries',
      'Use specific figures to support your descriptions',
      'Organize your answer logically by age group or country',
      'Use appropriate vocabulary for describing trends'
    ],
    sampleAnswer: `The bar chart illustrates the proportion of internet users across six age categories in the USA, UK, and Japan in 2020.

Overall, internet usage was highest among younger age groups and declined progressively with age in all three countries. The USA and UK showed similar patterns, while Japan had consistently lower rates among older populations.

Looking at the younger demographics, the 16-24 and 25-34 age groups showed the highest internet penetration, with rates exceeding 95% across all three nations. The UK led slightly in the youngest category at 99%, compared to 98% in the USA and 96% in Japan.

In contrast, internet usage dropped significantly among older age groups. The 65+ category showed the most pronounced differences, with the UK at 54%, the USA at 62%, and Japan notably lower at just 45%. The 55-64 age group also demonstrated considerable variation, ranging from 72% in Japan to 83% in the UK.

The middle age groups (35-44 and 45-54) showed a gradual decline from the younger categories, with all three countries maintaining relatively high usage rates between 84% and 95%.`
  },
  {
    id: 2,
    type: 'task1',
    category: 'academic',
    title: 'Line Graph - Temperature Changes',
    description: 'Describe temperature changes over a century',
    prompt: 'The line graph below shows average annual temperatures in three cities from 1900 to 2020. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
    chartData: {
      type: 'line',
      title: 'Average Annual Temperature (°C) 1900-2020',
      labels: ['1900', '1920', '1940', '1960', '1980', '2000', '2020'],
      datasets: [
        { label: 'London', data: [9.1, 9.3, 9.5, 9.8, 10.2, 11.0, 11.8] },
        { label: 'New York', data: [11.2, 11.4, 11.8, 12.2, 12.5, 13.1, 13.9] },
        { label: 'Tokyo', data: [13.5, 13.8, 14.2, 14.8, 15.4, 16.2, 16.9] }
      ]
    },
    wordLimit: { min: 150, max: 200 },
    timeLimit: 20,
    tips: [
      'Identify the overall trend (rising, falling, stable)',
      'Note any significant changes or turning points',
      'Compare starting and ending values',
      'Use appropriate language for describing temperature changes',
      'Include specific data points to support your description'
    ]
  },
  {
    id: 3,
    type: 'task1',
    category: 'academic',
    title: 'Pie Charts - Energy Sources',
    description: 'Compare energy sources between two years',
    prompt: 'The pie charts below compare the main sources of energy used for electricity generation in a European country in 1990 and 2020. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
    chartData: {
      type: 'pie',
      title: 'Energy Sources for Electricity Generation',
      charts: [
        {
          year: 1990,
          data: [
            { label: 'Coal', value: 45 },
            { label: 'Oil', value: 25 },
            { label: 'Nuclear', value: 20 },
            { label: 'Natural Gas', value: 7 },
            { label: 'Renewables', value: 3 }
          ]
        },
        {
          year: 2020,
          data: [
            { label: 'Coal', value: 12 },
            { label: 'Oil', value: 5 },
            { label: 'Nuclear', value: 22 },
            { label: 'Natural Gas', value: 31 },
            { label: 'Renewables', value: 30 }
          ]
        }
      ]
    },
    wordLimit: { min: 150, max: 200 },
    timeLimit: 20,
    tips: [
      'Compare the two time periods clearly',
      'Highlight the most significant changes',
      'Use percentages and proportions',
      'Group similar categories if helpful',
      'Include an overview of the main trends'
    ]
  },
  // Task 1 - General Training
  {
    id: 4,
    type: 'task1',
    category: 'general',
    title: 'Letter - Complaint',
    description: 'Write a formal letter of complaint',
    prompt: 'You recently purchased an electronic device online, but it arrived damaged. Write a letter to the company. In your letter:\n\n- Explain what you ordered and when\n- Describe the problem with the product\n- Say what action you would like the company to take',
    wordLimit: { min: 150, max: 200 },
    timeLimit: 20,
    tips: [
      'Use formal language for business letters',
      'Structure your letter with clear paragraphs',
      'Include specific details (dates, order numbers, etc.)',
      'Be polite but firm about your expectations',
      'End with an appropriate closing'
    ],
    sampleAnswer: `Dear Sir or Madam,

I am writing to express my dissatisfaction with a recent purchase from your online store and to request appropriate compensation.

On November 15th, I ordered a wireless Bluetooth speaker (Order Number: BT-78542) from your website. The product was advertised as "brand new" and was priced at £89.99. The delivery was scheduled for November 20th, and the item did arrive on that date.

However, upon opening the package, I discovered that the speaker was severely damaged. The outer casing has a large crack on the right side, and when I attempted to turn on the device, it made a buzzing noise and failed to connect to any Bluetooth device. Additionally, the charging port appears to be bent, making it impossible to charge the unit properly.

I would appreciate it if you could either send a replacement unit immediately or provide a full refund to my original payment method. I have retained all packaging materials and can return the damaged item at your convenience.

I look forward to your prompt response and a satisfactory resolution to this matter.

Yours faithfully,
[Your name]`
  },
  {
    id: 5,
    type: 'task1',
    category: 'general',
    title: 'Letter - Request',
    description: 'Write a letter requesting information',
    prompt: 'You are planning to visit a museum in another city. Write a letter to the museum. In your letter:\n\n- Explain why you want to visit\n- Ask about opening hours and ticket prices\n- Ask about any special exhibitions or events',
    wordLimit: { min: 150, max: 200 },
    timeLimit: 20,
    tips: [
      'Use semi-formal language',
      'Be specific about what information you need',
      'Include relevant context about your visit',
      'Ask clear, organized questions',
      'Thank them in advance for their assistance'
    ]
  },
  // Task 2 - Essay
  {
    id: 6,
    type: 'task2',
    category: 'academic',
    title: 'Agree/Disagree - Technology in Education',
    description: 'Discuss the role of technology in modern education',
    prompt: 'Some people believe that technology has made education more accessible and effective, while others argue that it has created new problems and inequalities. Discuss both views and give your own opinion.',
    wordLimit: { min: 250, max: 300 },
    timeLimit: 40,
    tips: [
      'Address both sides of the argument',
      'Use specific examples to support your points',
      'State your own opinion clearly',
      'Organize your essay with clear paragraphs',
      'Include an introduction, body paragraphs, and conclusion'
    ],
    sampleAnswer: `Technology has fundamentally transformed the educational landscape over the past few decades. While proponents celebrate its potential to democratize learning, critics raise valid concerns about its drawbacks. This essay will examine both perspectives before presenting my own view.

On one hand, technology has undoubtedly enhanced educational accessibility. Online learning platforms allow students from remote areas to access quality education that was previously unavailable to them. Furthermore, digital resources such as educational videos, interactive simulations, and e-books provide diverse learning materials that cater to different learning styles. For instance, platforms like Khan Academy and Coursera offer free courses from prestigious institutions to anyone with an internet connection.

On the other hand, the digital divide remains a significant concern. Students from disadvantaged backgrounds may lack access to devices or reliable internet connectivity, potentially widening existing educational inequalities. Additionally, excessive screen time has been linked to health issues such as eye strain and reduced physical activity. There are also concerns about the quality of online education compared to traditional face-to-face instruction, particularly regarding student engagement and social skill development.

In my opinion, while technology in education presents challenges, its benefits outweigh its drawbacks when implemented thoughtfully. The key lies in ensuring equitable access to technology and training teachers to integrate digital tools effectively. Governments and educational institutions should invest in infrastructure to bridge the digital divide while maintaining a balance between online and traditional learning methods.

In conclusion, technology's role in education is complex, offering tremendous opportunities alongside genuine challenges. With careful planning and inclusive policies, we can harness its potential while mitigating its negative effects.`
  },
  {
    id: 7,
    type: 'task2',
    category: 'academic',
    title: 'Problem/Solution - Environmental Issues',
    description: 'Discuss solutions to environmental problems',
    prompt: 'Many cities around the world are facing serious environmental problems. What are the causes of these problems and what measures can be taken to address them?',
    wordLimit: { min: 250, max: 300 },
    timeLimit: 40,
    tips: [
      'Identify 2-3 main causes clearly',
      'Propose practical and specific solutions',
      'Explain how the solutions address the causes',
      'Use examples to illustrate your points',
      'Conclude with a summary or future outlook'
    ]
  },
  {
    id: 8,
    type: 'task2',
    category: 'academic',
    title: 'Discussion - Work-Life Balance',
    description: 'Discuss the importance of work-life balance',
    prompt: 'In many countries, people are working longer hours than ever before. Some believe this is necessary for economic success, while others argue it negatively affects health and family life. Discuss both views and give your opinion.',
    wordLimit: { min: 250, max: 300 },
    timeLimit: 40,
    tips: [
      'Present both perspectives fairly',
      'Consider economic, social, and personal factors',
      'Use real-world examples where possible',
      'Clearly state and justify your own position',
      'End with a thoughtful conclusion'
    ]
  },
  {
    id: 9,
    type: 'task2',
    category: 'general',
    title: 'Opinion - Public Transportation',
    description: 'Give your opinion on public transportation',
    prompt: 'Some people think that governments should invest more money in public transportation to reduce traffic congestion and pollution. Others believe individuals should be responsible for solving these problems. Discuss both views and give your opinion.',
    wordLimit: { min: 250, max: 300 },
    timeLimit: 40,
    tips: [
      'Consider government and individual responsibilities',
      'Think about practical implementation',
      'Use examples from cities or countries',
      'Balance idealism with practicality',
      'State your opinion with supporting reasons'
    ]
  },
  {
    id: 10,
    type: 'task2',
    category: 'academic',
    title: 'Advantages/Disadvantages - Remote Work',
    description: 'Discuss the pros and cons of remote working',
    prompt: 'The trend of remote working has increased significantly in recent years. What are the advantages and disadvantages of this development? Give your own opinion.',
    wordLimit: { min: 250, max: 300 },
    timeLimit: 40,
    tips: [
      'List clear advantages and disadvantages',
      'Consider impacts on employees, employers, and society',
      'Use specific examples and statistics if possible',
      'Weigh the pros against the cons',
      'Give a balanced personal opinion'
    ]
  }
];

export const WRITING_CRITERIA = {
  taskAchievement: {
    name: 'Task Achievement',
    description: 'How well you address all parts of the task',
    weight: 25
  },
  coherenceCohesion: {
    name: 'Coherence and Cohesion',
    description: 'How well your ideas are organized and linked',
    weight: 25
  },
  lexicalResource: {
    name: 'Lexical Resource',
    description: 'Range and accuracy of vocabulary',
    weight: 25
  },
  grammaticalRange: {
    name: 'Grammatical Range and Accuracy',
    description: 'Range and accuracy of grammar',
    weight: 25
  }
};

export const USEFUL_PHRASES = {
  introduction: [
    'This essay will discuss...',
    'In recent years, there has been growing debate about...',
    'The question of whether... has become increasingly relevant.',
    'It is often argued that...',
    'This issue has sparked considerable controversy.'
  ],
  presenting_views: [
    'Some people believe that...',
    'On one hand, it can be argued that...',
    'Proponents of this view argue that...',
    'Those who support this idea claim that...',
    'It is often suggested that...'
  ],
  contrasting_views: [
    'On the other hand...',
    'However, others argue that...',
    'In contrast, opponents believe that...',
    'Nevertheless, there are those who disagree...',
    'Conversely, it could be said that...'
  ],
  giving_opinion: [
    'In my opinion...',
    'I believe that...',
    'From my perspective...',
    'As far as I am concerned...',
    'I am convinced that...'
  ],
  conclusion: [
    'In conclusion...',
    'To summarize...',
    'Taking everything into account...',
    'All things considered...',
    'On balance, I believe that...'
  ],
  adding_examples: [
    'For example...',
    'For instance...',
    'To illustrate this point...',
    'A clear example of this is...',
    'This can be seen in...'
  ]
};
