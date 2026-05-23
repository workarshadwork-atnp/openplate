/**
 * Season 1 — capped cohort (product rule). Single source for cap and copy.
 * Live counts come from {@link getSeason1CohortStatus} / DB; cap value stays here.
 */

export const SEASON_1_COMPETITOR_CAP = 100_000 as const;

export const cohortSeason1Copy = {
  /** Shown when capacity remains */
  fillingLive: "Season 1 cohort filling live",
  /** Shown when registration is open but near cap could add urgency — keep neutral for now */
  openStatus: "Capped global cohort — competitor entry is limited",
  /** Full closed state — headline */
  fullHeadline: "Cohort full — see you next season",
  /** Full closed state — subline */
  fullSubline:
    "Competitor registration for Season 1 is closed. You can still join to explore, follow, and vote.",
  /** Join page — competitor path title when open */
  joinCompetitorTitle: "Join as a competitor",
  joinCompetitorBody:
    "Occupy one of the 100,000 Season 1 competitor slots. Complete onboarding to enter the trials.",
  /** Join page — viewer path */
  joinViewerTitle: "Join as a viewer & voter",
  joinViewerBody:
    "No competitor slot required. Browse the feed, follow talent, and score plates.",
  /** When cap blocks competitor signup */
  competitorClosedBanner:
    "Season 1 competitor roster is full. You can still create an account to explore and vote, or return for the next season.",
} as const;
