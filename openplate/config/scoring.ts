export const scoringConfig = {
  sourceWeights: {
    ai: 0.7,
    community: 0.3,
  },
  difficultyWeights: {
    easy: 20,
    medium: 30,
    hard: 50,
  },
  communityDimensions: ["plating", "creativity", "appetiteAppeal", "challengeFit"] as const,
  aiDimensions: [
    "challengeAdherence",
    "visualExecution",
    "platingQuality",
    "creativity",
    "coherence",
    "ingredientLogic",
    "difficultyFulfillment",
  ] as const,
};
