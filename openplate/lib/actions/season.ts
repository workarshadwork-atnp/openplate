"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function getActiveSeason() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("seasons")
    .select("*")
    .eq("is_active", true)
    .single();
  return data;
}

export async function getActiveWeek() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("weeks")
    .select("*, seasons!inner(*)")
    .eq("is_active", true)
    .eq("seasons.is_active", true)
    .single();
  return data;
}

export async function getWeekChallenges(weekId: string) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("challenge_briefs")
    .select("*")
    .eq("week_id", weekId)
    .order("points", { ascending: true });
  return data ?? [];
}

export async function getSeasonStats() {
  const supabase = await createServerSupabaseClient();
  const { count: totalChefs } = await supabase.from("profiles").select("id", { count: "exact", head: true });
  const { count: totalSubmissions } = await supabase.from("submissions").select("id", { count: "exact", head: true }).neq("status", "draft");
  const { data: countries } = await supabase.from("profiles").select("country").neq("country", "");

  const uniqueCountries = new Set(countries?.map(c => c.country) ?? []);

  return {
    totalChefs: totalChefs ?? 0,
    totalSubmissions: totalSubmissions ?? 0,
    countriesRepresented: uniqueCountries.size,
  };
}
