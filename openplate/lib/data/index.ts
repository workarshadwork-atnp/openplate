import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  mockSeason,
  mockChallenges,
  mockSubmissions,
  mockLeaderboard,
  mockSponsorMessages,
} from "@/lib/mock-data";

export async function getActiveSeason() {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: season } = await supabase
      .from("seasons")
      .select("*")
      .eq("is_active", true)
      .single();

    if (!season) return mockSeasonData();

    const { data: week } = await supabase
      .from("weeks")
      .select("*")
      .eq("season_id", season.id)
      .eq("is_active", true)
      .single();

    const { count: totalChefs } = await supabase
      .from("profiles")
      .select("id", { count: "exact", head: true })
      .neq("handle", "");

    const { count: totalSubmissions } = await supabase
      .from("submissions")
      .select("id", { count: "exact", head: true })
      .neq("status", "draft");

    const { data: countries } = await supabase
      .from("profiles")
      .select("country")
      .neq("country", "");

    const uniqueCountries = new Set(countries?.map((c) => c.country) ?? []);

    return {
      id: season.id,
      name: season.name,
      tagline: season.tagline,
      currentWeek: week?.week_number ?? 1,
      totalWeeks: season.total_weeks,
      weekTitle: week?.title ?? "",
      weekTheme: week?.theme ?? "",
      weekId: week?.id ?? null,
      deadlineISO: week?.deadline ?? new Date().toISOString(),
      totalChefs: totalChefs ?? 0,
      totalSubmissions: totalSubmissions ?? 0,
      countriesRepresented: uniqueCountries.size,
    };
  } catch {
    return mockSeasonData();
  }
}

function mockSeasonData() {
  return {
    ...mockSeason,
    weekId: null as string | null,
  };
}

export async function getWeekChallenges(weekId: string | null) {
  if (!weekId) return mockChallenges;
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from("challenge_briefs")
      .select("*")
      .eq("week_id", weekId)
      .order("points", { ascending: true });

    if (!data || data.length === 0) return mockChallenges;
    return data.map((ch) => ({
      id: ch.id,
      difficulty: ch.difficulty as "easy" | "medium" | "hard",
      title: ch.title,
      brief: ch.brief,
      points: ch.points,
      submissionCount: 0,
    }));
  } catch {
    return mockChallenges;
  }
}

export async function getFeedSubmissions(limit = 30) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from("submissions")
      .select(`
        id, title, concept, ingredients, ai_score, community_score, final_score, rank, previous_rank, status, created_at,
        profiles!submissions_user_id_fkey(display_name, handle, country, region),
        challenge_briefs!submissions_challenge_id_fkey(difficulty, title, points)
      `)
      .neq("status", "draft")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (!data || data.length === 0) return mockSubmissions;

    return data.map((s) => {
      const prof = s.profiles as unknown as { display_name: string; handle: string; country: string; region: string } | null;
      const brief = s.challenge_briefs as unknown as { difficulty: string; title: string; points: number } | null;
      return {
        id: s.id,
        title: s.title,
        chef: prof?.display_name ?? "Unknown Chef",
        handle: prof?.handle ?? "",
        country: prof?.country ?? "",
        region: prof?.region ?? "",
        imageUrl: "",
        difficulty: (brief?.difficulty ?? "easy") as "easy" | "medium" | "hard",
        challengeTag: brief?.title ?? "",
        aiScore: s.ai_score ?? 0,
        communityScore: s.community_score ?? 0,
        rank: s.rank ?? 0,
        previousRank: s.previous_rank ?? 0,
        createdAt: s.created_at,
        concept: s.concept ?? "",
        ingredients: s.ingredients ?? [],
        substitutions: "",
        intended: "",
        changed: "",
        platingDescription: "",
      };
    });
  } catch {
    return mockSubmissions;
  }
}

export async function getLeaderboardData(weekId: string | null, scope: "global" | "country" | "region" = "global", scopeValue = "", limit = 50) {
  if (!weekId) return mockLeaderboard;
  try {
    const supabase = await createServerSupabaseClient();
    let query = supabase
      .from("leaderboard_entries")
      .select(`
        *,
        profiles!leaderboard_entries_user_id_fkey(display_name, handle, country, region, is_verified)
      `)
      .eq("week_id", weekId)
      .eq("scope", scope)
      .order("rank", { ascending: true })
      .limit(limit);

    if (scopeValue) {
      query = query.eq("scope_value", scopeValue);
    }

    const { data } = await query;
    if (!data || data.length === 0) return mockLeaderboard;

    return data.map((entry) => {
      const prof = entry.profiles as unknown as { display_name: string; handle: string; country: string; region: string; is_verified: boolean } | null;
      return {
        rank: entry.rank,
        chef: prof?.display_name ?? "Unknown",
        handle: prof?.handle ?? "",
        country: prof?.country ?? "",
        region: prof?.region ?? "",
        score: Number(entry.score),
        previousRank: entry.previous_rank ?? entry.rank,
        badge: entry.rank <= 10 ? ("top-10" as const) : undefined,
      };
    });
  } catch {
    return mockLeaderboard;
  }
}

export { mockSponsorMessages };
