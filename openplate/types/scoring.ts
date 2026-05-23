export interface AiScore {
  challengeAdherence: number;
  visualExecution: number;
  platingQuality: number;
  creativity: number;
  coherence: number;
  ingredientLogic: number;
  difficultyFulfillment: number;
  total: number;
}

export interface CommunityScore {
  plating: number;
  creativity: number;
  appetiteAppeal: number;
  challengeFit: number;
  total: number;
}

export interface WeeklyScore {
  easyScore: number;
  mediumScore: number;
  hardScore: number;
  weightedTotal: number;
}

export interface LeaderboardEntry {
  rank: number;
  previousRank: number | null;
  userId: string;
  displayName: string;
  country: string;
  score: number;
  movement: number;
}
