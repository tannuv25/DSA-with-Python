export const difficultyLevels = ["Easy", "Medium", "Hard", "Complex"] as const;

export const questionDifficultyLevels = [...difficultyLevels, "Unrated"] as const;

export type Difficulty = (typeof questionDifficultyLevels)[number];

export type Question = {
  id: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  topics: string[];
  platform: string;
  originalUrl: string;
  companies?: string[];
  acceptanceRate?: number;
};

export type Topic = {
  name: string;
  slug: string;
  description: string;
  icon: string;
};

export type Company = {
  name: string;
  slug: string;
  monogram: string;
  description: string;
  accent: string;
};
