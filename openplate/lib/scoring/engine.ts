type Difficulty = "easy" | "medium" | "hard";

const AI_WEIGHT = 0.7;
const COMMUNITY_WEIGHT = 0.3;

const DIFFICULTY_POINTS: Record<Difficulty, number> = {
  easy: 20,
  medium: 30,
  hard: 50,
};

/** Normalize a score on a 1-5 scale to 0-1 */
function normalize(score: number | null, max = 5): number {
  if (score === null || score <= 0) return 0;
  return Math.min(score / max, 1);
}

/** Compute final score for a single submission */
export function computeSubmissionScore(
  aiScore: number | null,
  communityScore: number | null,
  difficulty: Difficulty
): number {
  const aiNorm = normalize(aiScore);
  const commNorm = normalize(communityScore);
  const combined = aiNorm * AI_WEIGHT + commNorm * COMMUNITY_WEIGHT;
  return Math.round(combined * DIFFICULTY_POINTS[difficulty] * 100) / 100;
}

/** Compute a user's total weekly score from their submissions */
export function computeWeeklyScore(
  submissions: Array<{
    ai_score: number | null;
    community_score: number | null;
    difficulty: Difficulty;
  }>
): number {
  let total = 0;
  for (const sub of submissions) {
    total += computeSubmissionScore(sub.ai_score, sub.community_score, sub.difficulty);
  }
  return Math.round(total * 100) / 100;
}

/** Compute trust-weighted community average from votes */
export function computeCommunityAverage(
  votes: Array<{
    plating: number;
    creativity: number;
    appetite_appeal: number;
    challenge_fit: number;
    trust_weight: number;
  }>
): number | null {
  if (votes.length === 0) return null;
  let totalWeight = 0;
  let weightedSum = 0;
  for (const v of votes) {
    const avg = (v.plating + v.creativity + v.appetite_appeal + v.challenge_fit) / 4;
    weightedSum += avg * v.trust_weight;
    totalWeight += v.trust_weight;
  }
  if (totalWeight === 0) return null;
  return Math.round((weightedSum / totalWeight) * 100) / 100;
}
