import type { QuizAnswer, PersonalityScores, PersonalityResult, UserIdentity } from '@/types/personality';
import type { Language } from '@/lib/translations';
import { personalityQuestions, personalityTypes, defaultPersonalityType } from './personality-data';
import { personalityTypesTranslated, defaultPersonalityTypeTranslated } from '@/lib/personality-data-translated';
import { translations } from '@/lib/translations';

export function calculatePersonalityScores(answers: QuizAnswer[]): PersonalityScores {
  const scores: PersonalityScores = {
    openness: 0,
    conscientiousness: 0,
    extraversion: 0,
    agreeableness: 0,
    neuroticism: 0
  };

  const dimensionCounts: Record<keyof PersonalityScores, number> = {
    openness: 0,
    conscientiousness: 0,
    extraversion: 0,
    agreeableness: 0,
    neuroticism: 0
  };

  answers.forEach((answer: QuizAnswer) => {
    const question = personalityQuestions.find((q) => q.id === answer.questionId);
    if (!question) return;

    let adjustedScore = answer.score;
    
    // Reverse scoring for reversed questions
    if (question.reversed) {
      adjustedScore = 6 - answer.score; // Convert 1-5 scale to 5-1
    }

    scores[question.dimension] += adjustedScore;
    dimensionCounts[question.dimension]++;
  });

  // Calculate averages for each dimension
  Object.keys(scores).forEach((dimension) => {
    const dim = dimension as keyof PersonalityScores;
    if (dimensionCounts[dim] > 0) {
      scores[dim] = scores[dim] / dimensionCounts[dim];
    }
  });

  return scores;
}

export function determinePersonalityType(scores: PersonalityScores, identity?: UserIdentity): PersonalityResult {
  // Find the first personality type that matches the criteria
  const matchingType = personalityTypes.find((type) => type.criteria(scores));
  
  // Use the matching type or default if none match
  const personalityType = matchingType || defaultPersonalityType;

  return {
    scores,
    primaryType: personalityType.name,
    description: personalityType.description,
    recommendations: personalityType.recommendations,
    identity
  };
}

export function getPersonalityInsights(scores: PersonalityScores): string[] {
  const insights: string[] = [];

  if (scores.openness >= 4) {
    insights.push("You show high creativity and openness to new experiences.");
  } else if (scores.openness <= 2) {
    insights.push("You prefer structured and familiar approaches to tasks.");
  }

  if (scores.conscientiousness >= 4) {
    insights.push("You demonstrate excellent organization and attention to detail.");
  } else if (scores.conscientiousness <= 2) {
    insights.push("You may benefit from developing stronger organizational habits.");
  }

  if (scores.extraversion >= 4) {
    insights.push("You thrive in social situations and gain energy from others.");
  } else if (scores.extraversion <= 2) {
    insights.push("You prefer quieter environments and smaller social groups.");
  }

  if (scores.agreeableness >= 4) {
    insights.push("You have a strong focus on cooperation and helping others.");
  } else if (scores.agreeableness <= 2) {
    insights.push("You tend to be direct and competitive in your approach.");
  }

  if (scores.neuroticism >= 4) {
    insights.push("You may experience stress more intensely than others.");
  } else if (scores.neuroticism <= 2) {
    insights.push("You demonstrate excellent emotional stability and resilience.");
  }

  return insights;
}

export function determinePersonalityTypeTranslated(scores: PersonalityScores, identity: UserIdentity | undefined, language: Language): PersonalityResult {
  const personalityTypes = personalityTypesTranslated[language];
  const defaultPersonalityType = defaultPersonalityTypeTranslated[language];
  
  // Find the first personality type that matches the criteria
  for (const type of personalityTypes) {
    if (type.criteria(scores)) {
      return {
        scores,
        primaryType: type.name,
        description: type.description,
        recommendations: type.recommendations,
        identity
      };
    }
  }

  // Return default type if no specific criteria match
  return {
    scores,
    primaryType: defaultPersonalityType.name,
    description: defaultPersonalityType.description,
    recommendations: defaultPersonalityType.recommendations,
    identity
  };
}

export function getPersonalityInsightsTranslated(scores: PersonalityScores, language: Language): string[] {
  const insights: string[] = [];
  const t = translations[language];
  
  if (scores.openness >= 4) {
    insights.push(t.personality.insights.highOpenness);
  } else if (scores.openness <= 2) {
    insights.push(t.personality.insights.lowOpenness);
  }
  
  if (scores.conscientiousness >= 4) {
    insights.push(t.personality.insights.highConscientiousness);
  } else if (scores.conscientiousness <= 2) {
    insights.push(t.personality.insights.lowConscientiousness);
  }
  
  if (scores.extraversion >= 4) {
    insights.push(t.personality.insights.highExtraversion);
  } else if (scores.extraversion <= 2) {
    insights.push(t.personality.insights.lowExtraversion);
  }
  
  if (scores.agreeableness >= 4) {
    insights.push(t.personality.insights.highAgreeableness);
  } else if (scores.agreeableness <= 2) {
    insights.push(t.personality.insights.lowAgreeableness);
  }
  
  if (scores.neuroticism >= 4) {
    insights.push(t.personality.insights.highNeuroticism);
  } else if (scores.neuroticism <= 2) {
    insights.push(t.personality.insights.lowNeuroticism);
  }
  
  return insights;
}