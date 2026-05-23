export const SEASON_LENGTH_WEEKS = 15;

export const DIFFICULTY_LEVELS = ["easy", "medium", "hard"] as const;
export type DifficultyLevel = (typeof DIFFICULTY_LEVELS)[number];

export const DIFFICULTY_WEIGHTS: Record<DifficultyLevel, number> = {
  easy: 20,
  medium: 30,
  hard: 50,
};

export const SCORE_SOURCE_WEIGHTS = {
  ai: 0.7,
  community: 0.3,
} as const;
