"use server";

import {
  createServerSupabaseClient,
  createServiceRoleClient,
} from "@/lib/supabase/server";

export type JoinIntent = "competitor" | "viewer";

/**
 * Applies join intent after a new account exists (session required).
 * Competitor intent uses a service-role check + atomic-style season update; falls back to viewer if full.
 */
export async function applyJoinIntentAfterSignUp(intent: JoinIntent) {
  const userClient = await createServerSupabaseClient();
  const {
    data: { user },
  } = await userClient.auth.getUser();
  if (!user) return { ok: false as const, error: "Not signed in", role: "viewer" as const };

  if (intent === "viewer") {
    await userClient
      .from("profiles")
      .update({ account_role: "viewer", updated_at: new Date().toISOString() })
      .eq("id", user.id);
    return { ok: true as const, role: "viewer" as const, cohortFull: false };
  }

  const admin = await createServiceRoleClient();
  const { data: season, error: seasonErr } = await admin
    .from("seasons")
    .select("id, competitor_cap, competitor_count, competitor_registration_open")
    .eq("is_active", true)
    .maybeSingle();

  if (seasonErr || !season) {
    await admin
      .from("profiles")
      .update({ account_role: "viewer", updated_at: new Date().toISOString() })
      .eq("id", user.id);
    return { ok: true as const, role: "viewer" as const, cohortFull: true };
  }

  const cap = season.competitor_cap ?? 0;
  const count = season.competitor_count ?? 0;
  if (
    !season.competitor_registration_open ||
    count >= cap
  ) {
    await admin
      .from("profiles")
      .update({ account_role: "viewer", updated_at: new Date().toISOString() })
      .eq("id", user.id);
    return { ok: true as const, role: "viewer" as const, cohortFull: true };
  }

  const nextCount = count + 1;
  const stillOpen = nextCount < cap;

  const { data: updated, error: upErr } = await admin
    .from("seasons")
    .update({
      competitor_count: nextCount,
      competitor_registration_open: stillOpen,
    })
    .eq("id", season.id)
    .eq("competitor_count", count)
    .select("id")
    .maybeSingle();

  if (upErr || !updated) {
    await admin
      .from("profiles")
      .update({ account_role: "viewer", updated_at: new Date().toISOString() })
      .eq("id", user.id);
    return { ok: true as const, role: "viewer" as const, cohortFull: true };
  }

  await admin
    .from("profiles")
    .update({ account_role: "competitor", updated_at: new Date().toISOString() })
    .eq("id", user.id);

  return { ok: true as const, role: "competitor" as const, cohortFull: false };
}
