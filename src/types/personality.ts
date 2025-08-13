export interface PersonalityQuestion {
  id: number;
  text: string;
  dimension: PersonalityDimension;
  reversed?: boolean;
}

export type PersonalityDimension = 'openness' | 'conscientiousness' | 'extraversion' | 'agreeableness' | 'neuroticism';

export interface QuizAnswer {
  questionId: number;
  score: number;
}

export interface PersonalityScores {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
}

export interface UserIdentity {
  name: string;
  age: number;
  gender: string;
}

export interface PersonalityResult {
  scores: PersonalityScores;
  primaryType: string;
  description: string;
  recommendations: string[];
  identity?: UserIdentity;
}

export interface PersonalityType {
  name: string;
  description: string;
  recommendations: string[];
  criteria: (scores: PersonalityScores) => boolean;
}