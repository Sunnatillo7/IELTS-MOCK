export interface ReadingPassage {
  id: number;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  passage: string;
  questions: ReadingQuestion[];
  timeLimit: number; // in minutes
}

export interface ReadingQuestion {
  id: number;
  type: 'multiple-choice' | 'true-false-not-given' | 'fill-blank' | 'matching' | 'heading';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
}

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 1,
    title: 'The History of Coffee',
    difficulty: 'easy',
    timeLimit: 20,
    passage: `Coffee is one of the most popular beverages in the world, consumed by millions of people every day. The history of coffee dates back to the ancient coffee forests of Ethiopia, where legend has it that a goat herder named Kaldi first discovered the potential of these beloved beans.

The story goes that Kaldi noticed his goats became so energetic after eating berries from a certain tree that they did not want to sleep at night. Kaldi reported his findings to the abbot of the local monastery, who made a drink with the berries and found that it kept him alert during long hours of evening prayer. Word began to spread about these energizing berries.

As word moved east and coffee reached the Arabian Peninsula, it began a journey that would bring these beans across the globe. By the 15th century, coffee was being grown in the Yemeni district of Arabia, and by the 16th century, it was known in Persia, Egypt, Syria, and Turkey. Coffee was not only enjoyed in homes but also in the many public coffee houses called qahveh khaneh, which began to appear in cities across the Near East.

The popularity of the coffee houses was unequaled and people frequented them for all kinds of social activity. Not only did the patrons drink coffee and engage in conversation, but they also listened to music, watched performers, played chess, and kept current on the news. Coffee houses quickly became such an important center for the exchange of information that they were often referred to as "Schools of the Wise."

With thousands of pilgrims visiting the holy city of Mecca each year from all over the world, knowledge of this "wine of Araby" began to spread. By the 17th century, coffee had made its way to Europe and was becoming popular across the continent. Some people reacted to this new beverage with suspicion or fear, calling it the "bitter invention of Satan." The local clergy condemned coffee when it came to Venice in 1615.

The controversy was so great that Pope Clement VIII was asked to intervene. He decided to taste the beverage for himself before making a decision, and found the drink so satisfying that he gave it papal approval. Despite such controversy, coffee houses were quickly becoming centers of social activity and communication in major cities across England, Austria, France, Germany, and Holland.

Coffee began to replace the common breakfast drink beverages of the time — beer and wine. Those who drank coffee instead of alcohol began the day alert and energized, and not surprisingly, the quality of their work was greatly improved. By the mid-17th century, there were over 300 coffee houses in London, many of which attracted like-minded patrons, including merchants, shippers, brokers, and artists.

Today, coffee is grown in a multitude of countries around the world. Whether it is Asia or Africa, Central or South America, the islands of the Caribbean or Pacific, all can trace their heritage to the trees in the ancient coffee forests on the Ethiopian plateau.`,
    questions: [
      {
        id: 1,
        type: 'multiple-choice',
        question: 'According to the legend, who first discovered coffee?',
        options: ['A monk', 'A goat herder named Kaldi', 'The Pope', 'Arabian traders'],
        correctAnswer: 'A goat herder named Kaldi',
        explanation: 'The passage states that "a goat herder named Kaldi first discovered the potential of these beloved beans."'
      },
      {
        id: 2,
        type: 'true-false-not-given',
        question: 'Coffee houses in the Near East were called "qahveh khaneh".',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'True',
        explanation: 'The passage explicitly mentions "many public coffee houses called qahveh khaneh."'
      },
      {
        id: 3,
        type: 'true-false-not-given',
        question: 'Pope Clement VIII banned coffee after tasting it.',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'False',
        explanation: 'The passage states he "found the drink so satisfying that he gave it papal approval."'
      },
      {
        id: 4,
        type: 'multiple-choice',
        question: 'Coffee houses were often referred to as:',
        options: ['Trading Centers', 'Schools of the Wise', 'Houses of Prayer', 'Arabian Markets'],
        correctAnswer: 'Schools of the Wise',
        explanation: 'The passage mentions they "were often referred to as Schools of the Wise."'
      },
      {
        id: 5,
        type: 'fill-blank',
        question: 'By the mid-17th century, there were over _____ coffee houses in London.',
        correctAnswer: '300',
        explanation: 'The passage states "there were over 300 coffee houses in London."'
      },
      {
        id: 6,
        type: 'true-false-not-given',
        question: 'Coffee replaced beer and wine as breakfast drinks.',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'True',
        explanation: 'The passage says "Coffee began to replace the common breakfast drink beverages of the time — beer and wine."'
      },
      {
        id: 7,
        type: 'multiple-choice',
        question: 'Where did coffee originate according to the passage?',
        options: ['Yemen', 'Arabia', 'Ethiopia', 'Turkey'],
        correctAnswer: 'Ethiopia',
        explanation: 'The passage mentions "ancient coffee forests of Ethiopia" as the origin.'
      },
      {
        id: 8,
        type: 'true-false-not-given',
        question: 'Coffee was immediately accepted in Europe without any controversy.',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'False',
        explanation: 'The passage describes significant controversy, including people calling it "the bitter invention of Satan."'
      }
    ]
  },
  {
    id: 2,
    title: 'Climate Change and Ocean Acidification',
    difficulty: 'medium',
    timeLimit: 20,
    passage: `Ocean acidification is often called "the other CO2 problem" or "climate change's evil twin." While global warming has received considerable attention in recent decades, ocean acidification has remained relatively unknown to the public despite its potentially devastating consequences for marine ecosystems and the human communities that depend on them.

The ocean absorbs about 30 percent of the carbon dioxide released into the atmosphere, and as atmospheric CO2 levels increase, so do the levels in the ocean. When CO2 dissolves in seawater, it forms carbonic acid, which releases hydrogen ions that increase the acidity of the water. Since the beginning of the Industrial Revolution, the acidity of surface ocean waters has increased by approximately 30 percent. This rate of change is faster than any known change in ocean chemistry for at least 800,000 years.

The effects of ocean acidification are particularly concerning for organisms that build shells or skeletons from calcium carbonate, such as corals, mollusks, and some species of plankton. As the ocean becomes more acidic, it becomes more difficult for these organisms to form their protective structures. In severe cases, their existing shells and skeletons can actually begin to dissolve.

Coral reefs are especially vulnerable to ocean acidification. Often referred to as "rainforests of the sea," coral reefs support approximately 25 percent of all marine species while covering less than 1 percent of the ocean floor. These ecosystems provide essential services including coastal protection, fisheries, tourism, and potentially new medicines. Scientists estimate that coral reefs provide economic goods and services worth $375 billion annually to millions of people.

Research has shown that under high CO2 conditions, coral growth rates decline significantly. A study conducted on the Great Barrier Reef found that calcification rates had declined by 14.2 percent since 1990. Combined with the effects of rising water temperatures, which cause coral bleaching, many scientists predict that coral reefs as we know them may cease to exist by 2050 if current trends continue.

Pteropods, tiny sea snails that are a crucial part of the marine food web, are also severely affected. These organisms are a major food source for salmon, mackerel, herring, and whales. Studies have shown that in waters with elevated CO2 levels, pteropod shells show significant dissolution within 45 days. The loss of pteropods could have cascading effects throughout the marine food chain.

The implications for human communities are substantial. Approximately one billion people worldwide depend on food from the ocean as their primary source of protein. The shellfish industry alone employs hundreds of thousands of people and generates billions of dollars annually. In some regions, ocean acidification is already affecting oyster hatcheries, where juvenile oysters have experienced massive die-offs in waters that have become too acidic.

Addressing ocean acidification requires reducing CO2 emissions at a global scale. While some local measures, such as reducing nutrient pollution and protecting coastal ecosystems, can help buffer against acidification, they cannot solve the problem entirely. Scientists emphasize that without significant reductions in carbon emissions, the impacts of ocean acidification will continue to intensify, with potentially irreversible consequences for marine ecosystems and the human communities that depend on them.`,
    questions: [
      {
        id: 1,
        type: 'multiple-choice',
        question: 'Ocean acidification is often referred to as:',
        options: ['The main CO2 problem', 'Climate change\'s evil twin', 'The warming effect', 'The greenhouse problem'],
        correctAnswer: 'Climate change\'s evil twin',
        explanation: 'The passage explicitly states it is "often called climate change\'s evil twin."'
      },
      {
        id: 2,
        type: 'fill-blank',
        question: 'The ocean absorbs about _____ percent of the CO2 released into the atmosphere.',
        correctAnswer: '30',
        explanation: 'The passage states "The ocean absorbs about 30 percent of the carbon dioxide released into the atmosphere."'
      },
      {
        id: 3,
        type: 'true-false-not-given',
        question: 'The current rate of ocean chemistry change is unprecedented in the last 800,000 years.',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'True',
        explanation: 'The passage states this rate "is faster than any known change in ocean chemistry for at least 800,000 years."'
      },
      {
        id: 4,
        type: 'multiple-choice',
        question: 'Coral reefs support approximately what percentage of marine species?',
        options: ['10 percent', '15 percent', '25 percent', '30 percent'],
        correctAnswer: '25 percent',
        explanation: 'The passage states coral reefs "support approximately 25 percent of all marine species."'
      },
      {
        id: 5,
        type: 'fill-blank',
        question: 'Scientists estimate that coral reefs provide economic value of $_____ billion annually.',
        correctAnswer: '375',
        explanation: 'The passage mentions "economic goods and services worth $375 billion annually."'
      },
      {
        id: 6,
        type: 'true-false-not-given',
        question: 'Pteropods are the primary food source for humans.',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'False',
        explanation: 'Pteropods are described as food for salmon, mackerel, herring, and whales, not directly for humans.'
      },
      {
        id: 7,
        type: 'multiple-choice',
        question: 'According to the passage, calcification rates on the Great Barrier Reef have declined by:',
        options: ['10.5 percent', '14.2 percent', '25 percent', '30 percent'],
        correctAnswer: '14.2 percent',
        explanation: 'The passage states "calcification rates had declined by 14.2 percent since 1990."'
      },
      {
        id: 8,
        type: 'true-false-not-given',
        question: 'Approximately one billion people depend on ocean food as their primary protein source.',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'True',
        explanation: 'The passage explicitly states this figure.'
      },
      {
        id: 9,
        type: 'multiple-choice',
        question: 'What is the primary solution to ocean acidification mentioned in the passage?',
        options: ['Building artificial reefs', 'Reducing CO2 emissions', 'Creating marine reserves', 'Breeding resistant species'],
        correctAnswer: 'Reducing CO2 emissions',
        explanation: 'The passage states that "addressing ocean acidification requires reducing CO2 emissions at a global scale."'
      },
      {
        id: 10,
        type: 'true-false-not-given',
        question: 'Scientists believe coral reefs will definitely be extinct by 2050.',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'False',
        explanation: 'The passage says "may cease to exist" and "if current trends continue," not that extinction is definite.'
      }
    ]
  },
  {
    id: 3,
    title: 'The Psychology of Decision Making',
    difficulty: 'hard',
    timeLimit: 20,
    passage: `Human decision-making is a complex cognitive process that has fascinated researchers for decades. Traditional economic theory assumed that humans are rational agents who make decisions by carefully weighing costs and benefits to maximize their utility. However, behavioral economists and psychologists have demonstrated that human decision-making is far more nuanced and often influenced by cognitive biases, emotions, and social factors.

One of the most influential contributions to understanding decision-making came from psychologists Daniel Kahneman and Amos Tversky. Their prospect theory, developed in 1979, challenged the conventional expected utility theory by demonstrating that people evaluate gains and losses differently. According to prospect theory, losses loom larger than gains of equivalent magnitude—a phenomenon known as loss aversion. Research suggests that the psychological impact of losing a certain amount of money is roughly twice as powerful as the pleasure of gaining the same amount.

Kahneman further elaborated on human cognition by proposing a dual-process theory, which distinguishes between two systems of thinking. System 1 operates automatically and quickly, with little or no effort and no sense of voluntary control. It relies on heuristics—mental shortcuts that allow for rapid judgment but can lead to systematic errors. System 2, in contrast, allocates attention to effortful mental activities that demand it, including complex computations. It is often associated with the subjective experience of agency, choice, and concentration.

The availability heuristic, first identified by Tversky and Kahneman, illustrates how System 1 thinking can lead to biased judgments. This heuristic leads people to estimate the probability of events based on how easily examples come to mind. For instance, after hearing about a plane crash, people often overestimate the danger of air travel, even though statistically, flying is much safer than driving. The vivid, memorable nature of plane crashes makes them more "available" in memory, leading to distorted risk perception.

Another significant bias affecting decision-making is the anchoring effect. When making estimates, people tend to rely too heavily on the first piece of information they encounter—the anchor—even when it is arbitrary or irrelevant. In negotiations, for example, the first number proposed can significantly influence the final agreement, regardless of its relationship to objective value. Studies have shown that even experts in their fields are susceptible to anchoring effects when making professional judgments.

The framing effect demonstrates that the way information is presented can dramatically influence decisions. Research has shown that people respond differently to equivalent choices depending on whether they are framed in terms of gains or losses. In a classic experiment, participants were more likely to accept a medical treatment when told it had a "90 percent survival rate" than when told it had a "10 percent mortality rate"—logically equivalent statements that produce markedly different responses.

Social influences also play a crucial role in decision-making. Conformity experiments, beginning with Solomon Asch's studies in the 1950s, demonstrated that individuals often align their judgments with group consensus, even when the group is clearly wrong. More recent research has shown that social proof—the tendency to look to others' behavior for guidance—is a powerful determinant of choices in contexts ranging from consumer behavior to ethical decision-making.

Understanding these psychological mechanisms has profound implications for public policy, marketing, and individual well-being. Behavioral economists have developed the concept of "nudging"—structuring choices in ways that guide people toward better decisions without restricting their freedom. Applications include automatic enrollment in retirement savings programs, placing healthier foods at eye level in cafeterias, and designing forms that make organ donation the default option.

However, critics argue that such interventions raise ethical concerns about manipulation and paternalism. They question whether authorities should be influencing decisions, even with good intentions, and highlight the potential for nudges to be used in ways that serve institutional interests rather than individual welfare. The debate continues about how to balance the benefits of helping people make better decisions against respect for autonomy and the risks of manipulation.`,
    questions: [
      {
        id: 1,
        type: 'multiple-choice',
        question: 'According to prospect theory, what is the relationship between gains and losses?',
        options: [
          'Gains and losses are evaluated equally',
          'Gains have more psychological impact than losses',
          'Losses have roughly twice the psychological impact of equivalent gains',
          'The relationship varies depending on the amount involved'
        ],
        correctAnswer: 'Losses have roughly twice the psychological impact of equivalent gains',
        explanation: 'The passage states "the psychological impact of losing a certain amount of money is roughly twice as powerful as the pleasure of gaining the same amount."'
      },
      {
        id: 2,
        type: 'matching',
        question: 'Which system of thinking operates automatically and relies on heuristics?',
        options: ['System 1', 'System 2', 'Both systems', 'Neither system'],
        correctAnswer: 'System 1',
        explanation: 'The passage describes System 1 as operating "automatically and quickly" and relying on "heuristics—mental shortcuts."'
      },
      {
        id: 3,
        type: 'true-false-not-given',
        question: 'Experts are immune to the anchoring effect when making professional judgments.',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'False',
        explanation: 'The passage states that "even experts in their fields are susceptible to anchoring effects."'
      },
      {
        id: 4,
        type: 'fill-blank',
        question: 'Prospect theory was developed in _____.',
        correctAnswer: '1979',
        explanation: 'The passage mentions "prospect theory, developed in 1979."'
      },
      {
        id: 5,
        type: 'multiple-choice',
        question: 'The availability heuristic leads people to:',
        options: [
          'Make more rational decisions',
          'Estimate probability based on how easily examples come to mind',
          'Rely on expert opinions',
          'Avoid making quick judgments'
        ],
        correctAnswer: 'Estimate probability based on how easily examples come to mind',
        explanation: 'The passage defines this heuristic as leading people "to estimate the probability of events based on how easily examples come to mind."'
      },
      {
        id: 6,
        type: 'true-false-not-given',
        question: 'Solomon Asch conducted conformity experiments in the 1950s.',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'True',
        explanation: 'The passage mentions "Solomon Asch\'s studies in the 1950s."'
      },
      {
        id: 7,
        type: 'multiple-choice',
        question: 'The "framing effect" experiment with medical treatment demonstrates that:',
        options: [
          'Doctors make better decisions than patients',
          'Statistical information is always clear',
          'Logically equivalent information can produce different responses based on presentation',
          'People prefer treatments with lower mortality rates'
        ],
        correctAnswer: 'Logically equivalent information can produce different responses based on presentation',
        explanation: 'The passage describes how "logically equivalent statements produce markedly different responses."'
      },
      {
        id: 8,
        type: 'true-false-not-given',
        question: 'Nudging involves restricting people\'s freedom to make choices.',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'False',
        explanation: 'The passage explicitly states nudging guides people "without restricting their freedom."'
      },
      {
        id: 9,
        type: 'multiple-choice',
        question: 'What is a criticism of nudging mentioned in the passage?',
        options: [
          'It is too expensive to implement',
          'It has no effect on decision-making',
          'It raises ethical concerns about manipulation and paternalism',
          'It is only effective in healthcare settings'
        ],
        correctAnswer: 'It raises ethical concerns about manipulation and paternalism',
        explanation: 'The passage mentions critics argue that "such interventions raise ethical concerns about manipulation and paternalism."'
      },
      {
        id: 10,
        type: 'fill-blank',
        question: 'The dual-process theory distinguishes between _____ systems of thinking.',
        correctAnswer: 'two',
        explanation: 'The passage describes "a dual-process theory, which distinguishes between two systems of thinking."'
      },
      {
        id: 11,
        type: 'true-false-not-given',
        question: 'Behavioral economics has completely replaced traditional economic theory.',
        options: ['True', 'False', 'Not Given'],
        correctAnswer: 'Not Given',
        explanation: 'The passage does not discuss whether behavioral economics has replaced traditional theory.'
      },
      {
        id: 12,
        type: 'multiple-choice',
        question: 'Which of the following is NOT mentioned as an example of nudging?',
        options: [
          'Automatic enrollment in retirement savings',
          'Placing healthier foods at eye level',
          'Mandatory health warnings on products',
          'Making organ donation the default option'
        ],
        correctAnswer: 'Mandatory health warnings on products',
        explanation: 'The passage mentions the first three as examples but not mandatory health warnings.'
      }
    ]
  }
];
