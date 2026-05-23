export type Season1CohortSource = "database" | "env_override" | "fallback";

/** Snapshot for hero, join, and any cohort UI. */
export type Season1CohortStatus = {
  cap: number;
  claimed: number;
  remaining: number;
  fillRatio: number;
  competitorRegistrationOpen: boolean;
  claimedLabel: string;
  statusLine: string;
  visualState: "closed" | "filling" | "open";
  source: Season1CohortSource;
};
