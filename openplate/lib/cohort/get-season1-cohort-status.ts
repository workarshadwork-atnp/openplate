import "server-only";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  SEASON_1_COMPETITOR_CAP,
  cohortSeason1Copy,
} from "@/data/cohort-season1";
import type { Season1CohortStatus } from "@/lib/cohort/types";

export type { Season1CohortStatus, Season1CohortSource } from "@/lib/cohort/types";

function formatClaimedLine(claimed: number, cap: number) {
  return `${claimed.toLocaleString()} / ${cap.toLocaleString()} competitor spots claimed`;
}

/**
 * Public cohort snapshot for Season 1. Single abstraction for hero, join, and nav.
 *
 * Resolution order:
 * 1. `NEXT_PUBLIC_SEASON1_CLAIMED_OVERRIDE` (optional) — forces display count for demos/staging.
 * 2. Active `seasons` row: competitor_cap, competitor_count, competitor_registration_open.
 * 3. Fallback: cap from {@link SEASON_1_COMPETITOR_CAP}, claimed 0, registration open.
 */
export async function getSeason1CohortStatus(): Promise<Season1CohortStatus> {
  const cap = SEASON_1_COMPETITOR_CAP;
  const overrideRaw = process.env.NEXT_PUBLIC_SEASON1_CLAIMED_OVERRIDE?.trim();
  if (overrideRaw !== undefined && overrideRaw !== "") {
    const claimed = Math.min(
      cap,
      Math.max(0, Number.parseInt(overrideRaw, 10) || 0),
    );
    const remaining = Math.max(0, cap - claimed);
    const fillRatio = cap > 0 ? claimed / cap : 0;
    const competitorRegistrationOpen = claimed < cap;
    return {
      cap,
      claimed,
      remaining,
      fillRatio,
      competitorRegistrationOpen,
      claimedLabel: formatClaimedLine(claimed, cap),
      statusLine: competitorRegistrationOpen
        ? cohortSeason1Copy.fillingLive
        : cohortSeason1Copy.fullHeadline,
      visualState: competitorRegistrationOpen ? "filling" : "closed",
      source: "env_override",
    };
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data: row } = await supabase
      .from("seasons")
      .select(
        "competitor_cap, competitor_count, competitor_registration_open",
      )
      .eq("is_active", true)
      .maybeSingle();

    if (row) {
      const dbCap = row.competitor_cap ?? cap;
      const claimed = Math.min(
        dbCap,
        Math.max(0, row.competitor_count ?? 0),
      );
      const remaining = Math.max(0, dbCap - claimed);
      const fillRatio = dbCap > 0 ? claimed / dbCap : 0;
      const open =
        row.competitor_registration_open !== null
          ? row.competitor_registration_open
          : claimed < dbCap;

      return {
        cap: dbCap,
        claimed,
        remaining,
        fillRatio,
        competitorRegistrationOpen: open && claimed < dbCap,
        claimedLabel: formatClaimedLine(claimed, dbCap),
        statusLine: open
          ? cohortSeason1Copy.fillingLive
          : cohortSeason1Copy.fullHeadline,
        visualState: open ? "filling" : "closed",
        source: "database",
      };
    }
  } catch {
    // fall through — e.g. migration not applied yet
  }

  const claimed = 0;
  return {
    cap,
    claimed,
    remaining: cap,
    fillRatio: 0,
    competitorRegistrationOpen: true,
    claimedLabel: formatClaimedLine(claimed, cap),
    statusLine: cohortSeason1Copy.fillingLive,
    visualState: "open",
    source: "fallback",
  };
}
