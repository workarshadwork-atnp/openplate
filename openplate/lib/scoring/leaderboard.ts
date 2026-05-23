"use server";

import { createServiceRoleClient } from "@/lib/supabase/server";
import { computeWeeklyScore } from "@/lib/scoring/engine";

export async function generateLeaderboard(weekId: string) {
  const supabase = await createServiceRoleClient();

  const { data: submissions } = await supabase
    .from("submissions")
    .select(`
      id, user_id, ai_score, community_score,
      challenge_briefs!inner(difficulty, week_id),
      profiles!inner(handle, country, region)
    `)
    .eq("challenge_briefs.week_id", weekId)
    .in("status", ["scored", "submitted"]);

  if (!submissions || submissions.length === 0) return { error: "No submissions found" };

  const userScores = new Map<string, {
    userId: string;
    country: string;
    region: string;
    weeklyScore: number;
    subs: Array<{ ai_score: number | null; community_score: number | null; difficulty: "easy" | "medium" | "hard" }>;
  }>();

  for (const sub of submissions) {
    const profile = sub.profiles as unknown as { handle: string; country: string; region: string };
    const brief = sub.challenge_briefs as unknown as { difficulty: "easy" | "medium" | "hard"; week_id: string };

    if (!userScores.has(sub.user_id)) {
      userScores.set(sub.user_id, {
        userId: sub.user_id,
        country: profile.country,
        region: profile.region,
        weeklyScore: 0,
        subs: [],
      });
    }
    userScores.get(sub.user_id)!.subs.push({
      ai_score: sub.ai_score,
      community_score: sub.community_score,
      difficulty: brief.difficulty,
    });
  }

  for (const entry of userScores.values()) {
    entry.weeklyScore = computeWeeklyScore(entry.subs);
  }

  const { data: prevWeek } = await supabase
    .from("weeks")
    .select("id, week_number")
    .eq("id", weekId)
    .single();

  let previousRanks = new Map<string, number>();
  if (prevWeek && prevWeek.week_number > 1) {
    const { data: prevWeekRow } = await supabase
      .from("weeks")
      .select("id")
      .eq("week_number", prevWeek.week_number - 1)
      .single();

    if (prevWeekRow) {
      const { data: prevEntries } = await supabase
        .from("leaderboard_entries")
        .select("user_id, rank")
        .eq("week_id", prevWeekRow.id)
        .eq("scope", "global");

      if (prevEntries) {
        for (const e of prevEntries) previousRanks.set(e.user_id, e.rank);
      }
    }
  }

  const sorted = Array.from(userScores.values()).sort((a, b) => b.weeklyScore - a.weeklyScore);

  await supabase.from("leaderboard_entries").delete().eq("week_id", weekId);

  const entries: Array<{
    week_id: string;
    user_id: string;
    scope: "global" | "country" | "region";
    scope_value: string;
    rank: number;
    previous_rank: number | null;
    score: number;
  }> = [];

  sorted.forEach((entry, i) => {
    entries.push({
      week_id: weekId,
      user_id: entry.userId,
      scope: "global",
      scope_value: "",
      rank: i + 1,
      previous_rank: previousRanks.get(entry.userId) ?? null,
      score: entry.weeklyScore,
    });
  });

  const byCountry = new Map<string, typeof sorted>();
  for (const entry of sorted) {
    const list = byCountry.get(entry.country) ?? [];
    list.push(entry);
    byCountry.set(entry.country, list);
  }
  for (const [country, list] of byCountry) {
    list.forEach((entry, i) => {
      entries.push({
        week_id: weekId,
        user_id: entry.userId,
        scope: "country",
        scope_value: country,
        rank: i + 1,
        previous_rank: null,
        score: entry.weeklyScore,
      });
    });
  }

  const byRegion = new Map<string, typeof sorted>();
  for (const entry of sorted) {
    const list = byRegion.get(entry.region) ?? [];
    list.push(entry);
    byRegion.set(entry.region, list);
  }
  for (const [region, list] of byRegion) {
    list.forEach((entry, i) => {
      entries.push({
        week_id: weekId,
        user_id: entry.userId,
        scope: "region",
        scope_value: region,
        rank: i + 1,
        previous_rank: null,
        score: entry.weeklyScore,
      });
    });
  }

  if (entries.length > 0) {
    const { error } = await supabase.from("leaderboard_entries").insert(entries);
    if (error) return { error: error.message };
  }

  return { success: true, count: entries.length };
}

export async function getLeaderboard(weekId: string, scope: "global" | "country" | "region", scopeValue = "", limit = 50) {
  const supabase = await createServiceRoleClient();

  let query = supabase
    .from("leaderboard_entries")
    .select(`
      *,
      profiles!leaderboard_entries_user_id_fkey(display_name, handle, country, region, avatar_url, is_verified)
    `)
    .eq("week_id", weekId)
    .eq("scope", scope)
    .order("rank", { ascending: true })
    .limit(limit);

  if (scopeValue) {
    query = query.eq("scope_value", scopeValue);
  }

  const { data } = await query;
  return data ?? [];
}
