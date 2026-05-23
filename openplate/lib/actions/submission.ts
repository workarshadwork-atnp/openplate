"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function createSubmission(input: {
  challenge_id: string;
  title: string;
  concept: string;
  ingredients: string[];
  substitutions: string;
  intended: string;
  changed: string;
  plating_description: string;
}) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { data: existing } = await supabase
    .from("submissions")
    .select("id")
    .eq("user_id", user.id)
    .eq("challenge_id", input.challenge_id)
    .maybeSingle();

  if (existing) return { error: "You already submitted for this challenge" };

  const { data, error } = await supabase
    .from("submissions")
    .insert({
      user_id: user.id,
      challenge_id: input.challenge_id,
      title: input.title,
      concept: input.concept,
      ingredients: input.ingredients,
      substitutions: input.substitutions,
      intended: input.intended,
      changed: input.changed,
      plating_description: input.plating_description,
      status: "submitted",
    })
    .select()
    .single();

  if (error) return { error: error.message };
  return { data };
}

export async function uploadSubmissionMedia(submissionId: string, file: File) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const ext = file.name.split(".").pop() ?? "jpg";
  const path = `${user.id}/${submissionId}/${Date.now()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("submissions")
    .upload(path, file);

  if (uploadError) return { error: uploadError.message };

  const { data: urlData } = supabase.storage.from("submissions").getPublicUrl(path);

  const { error: insertError } = await supabase
    .from("submission_media")
    .insert({
      submission_id: submissionId,
      url: urlData.publicUrl,
      media_type: "image",
    });

  if (insertError) return { error: insertError.message };
  return { url: urlData.publicUrl };
}

export async function getSubmissionById(id: string) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("submissions")
    .select(`
      *,
      profiles!submissions_user_id_fkey(display_name, handle, country, region, avatar_url),
      challenge_briefs!submissions_challenge_id_fkey(difficulty, title, points, week_id),
      submission_media(id, url, media_type, sort_order),
      ai_scores(*)
    `)
    .eq("id", id)
    .single();
  return data;
}

export async function getSubmissionsByWeek(weekId: string, limit = 50) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("submissions")
    .select(`
      *,
      profiles!submissions_user_id_fkey(display_name, handle, country, region),
      challenge_briefs!submissions_challenge_id_fkey(difficulty, title, points, week_id)
    `)
    .eq("challenge_briefs.week_id", weekId)
    .neq("status", "draft")
    .order("created_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}

export async function getMySubmissions() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data } = await supabase
    .from("submissions")
    .select(`
      *,
      challenge_briefs!submissions_challenge_id_fkey(difficulty, title, points, week_id)
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });
  return data ?? [];
}
