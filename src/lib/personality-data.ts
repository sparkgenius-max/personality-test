import type { PersonalityQuestion, PersonalityType, PersonalityScores } from '@/types/personality';

export const personalityQuestions: PersonalityQuestion[] = [
  // Openness to Experience
  { id: 1, text: "I enjoy trying new and different activities", dimension: "openness" },
  { id: 2, text: "I have a vivid imagination", dimension: "openness" },
  { id: 3, text: "I prefer conventional approaches to new ideas", dimension: "openness", reversed: true },
  
  // Conscientiousness  
  { id: 4, text: "I am always prepared and organized", dimension: "conscientiousness" },
  { id: 5, text: "I pay attention to details", dimension: "conscientiousness" },
  { id: 6, text: "I often leave tasks unfinished", dimension: "conscientiousness", reversed: true },
  
  // Extraversion
  { id: 7, text: "I feel comfortable around people", dimension: "extraversion" },
  { id: 8, text: "I am the life of the party", dimension: "extraversion" },
  { id: 9, text: "I prefer to work alone rather than in groups", dimension: "extraversion", reversed: true },
  
  // Agreeableness
  { id: 10, text: "I am interested in other people's feelings", dimension: "agreeableness" },
  { id: 11, text: "I take time to help others", dimension: "agreeableness" },
  { id: 12, text: "I tend to be critical of others", dimension: "agreeableness", reversed: true },
  
  // Neuroticism
  { id: 13, text: "I get stressed easily", dimension: "neuroticism" },
  { id: 14, text: "I worry about many things", dimension: "neuroticism" },
  { id: 15, text: "I remain calm under pressure", dimension: "neuroticism", reversed: true }
];

export const personalityTypes: PersonalityType[] = [
  {
    name: "The Visionary",
    description: "You are highly creative and open to new experiences, with strong organizational skills. You excel at seeing the big picture while maintaining attention to detail. Your combination of imagination and conscientiousness makes you an excellent innovator and leader.",
    recommendations: [
      "Pursue creative projects that challenge conventional thinking",
      "Seek leadership roles where you can implement innovative solutions", 
      "Balance your visionary ideas with practical planning and execution"
    ],
    criteria: (scores: PersonalityScores) => scores.openness >= 4 && scores.conscientiousness >= 4
  },
  {
    name: "The Harmonizer", 
    description: "You have a natural ability to understand and connect with others, creating positive environments wherever you go. Your emotional stability and agreeable nature make you an excellent team player and mediator in conflicts.",
    recommendations: [
      "Consider roles in counseling, human resources, or team leadership",
      "Use your empathy to build strong professional and personal relationships",
      "Practice setting healthy boundaries while maintaining your supportive nature"
    ],
    criteria: (scores: PersonalityScores) => scores.agreeableness >= 4 && scores.neuroticism <= 2
  },
  {
    name: "The Energizer",
    description: "You thrive in social situations and have a natural ability to motivate and inspire others. Your outgoing personality combined with emotional resilience makes you a powerful force for positive change in any environment.",
    recommendations: [
      "Pursue careers in sales, marketing, or public speaking",
      "Take on roles that involve team motivation and inspiration",
      "Use your energy to build networks and create opportunities for others"
    ],
    criteria: (scores: PersonalityScores) => scores.extraversion >= 4 && scores.neuroticism <= 2
  },
  {
    name: "The Analyst",
    description: "You have a systematic approach to life with strong analytical abilities. Your combination of organization and openness to new ideas makes you excellent at problem-solving and strategic thinking.",
    recommendations: [
      "Excel in research, data analysis, or strategic planning roles",
      "Develop expertise in areas that require both creativity and precision",
      "Use your analytical skills to mentor others in logical decision-making"
    ],
    criteria: (scores: PersonalityScores) => scores.conscientiousness >= 4 && scores.openness >= 3
  },
  {
    name: "The Steady Achiever",
    description: "You are reliable, organized, and emotionally stable. Your consistent approach to tasks and ability to remain calm under pressure makes you a valuable team member and trusted colleague.",
    recommendations: [
      "Take on project management or operations roles where reliability is key",
      "Develop leadership skills to guide teams through challenging periods",
      "Use your stability to mentor others who may struggle with organization"
    ],
    criteria: (scores: PersonalityScores) => scores.conscientiousness >= 4 && scores.neuroticism <= 2
  },
  {
    name: "The Explorer",
    description: "You have a deep curiosity about the world and enjoy discovering new experiences. Your openness to ideas and social nature makes you excellent at connecting diverse concepts and people.",
    recommendations: [
      "Pursue careers that involve travel, research, or cultural exchange",
      "Engage in continuous learning and skill development",
      "Use your curiosity to bridge different communities and ideas"
    ],
    criteria: (scores: PersonalityScores) => scores.openness >= 4 && scores.extraversion >= 3
  }
];

// Default type for cases where no specific criteria match
export const defaultPersonalityType: PersonalityType = {
  name: "The Balanced Individual",
  description: "You demonstrate a well-rounded personality with balanced traits across different dimensions. This gives you the flexibility to adapt to various situations and work well with diverse groups of people.",
  recommendations: [
    "Leverage your adaptability to excel in diverse work environments",
    "Focus on developing your strongest traits while maintaining balance",
    "Use your balanced perspective to facilitate communication between different personality types"
  ],
  criteria: () => true
};