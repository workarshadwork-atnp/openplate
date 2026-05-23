"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";

function getTrustWeight(trustLevel: string): number {
  switch (trustLevel) {
    case "verified": return 1.5;
    case "standard": return 1.0;
    case "new": return 0.5;
    case "suspicious": return 0.1;
    default: return 1.0;
  }
}

export async function castVote(input: {
  submission_id: string;
  plating: number;
  creativity: number;
  appetite_appeal: number;
  challenge_fit: number;
}) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Must be signed in to vote" };

  // Block self-voting
  const { data: submission } = await supabase
    .from("submissions")
    .select("user_id")
    .eq("id", input.submission_id)
    .single();

  if (!submission) return { error: "Submission not found" };
  if (submission.user_id === user.id) return { error: "Cannot vote on your own submission" };

  // Check existing vote
  const { data: existing } = await supabase
    .from("community_votes")
    .select("id")
    .eq("submission_id", input.submission_id)
    .eq("voter_id", user.id)
    .maybeSingle();

  if (existing) return { error: "Already voted on this submission" };

  // Get voter trust level
  const { data: voterProfile } = await supabase
    .from("profiles")
    .select("trust_level")
    .eq("id", user.id)
    .single();

  const trustWeight = getTrustWeight(voterProfile?.trust_level ?? "new");

  // Validate scores 1-5
  const scores = [input.plating, input.creativity, input.appetite_appeal, input.challenge_fit];
  if (scores.some(s => s < 1 || s > 5 || !Number.isInteger(s))) {
    return { error: "Scores must be integers between 1 and 5" };
  }

  const { error } = await supabase.from("community_votes").insert({
    submission_id: input.submission_id,
    voter_id: user.id,
    plating: input.plating,
    creativity: input.creativity,
    appetite_appeal: input.appetite_appeal,
    challenge_fit: input.challenge_fit,
    trust_weight: trustWeight,
  });

  if (error) return { error: error.message };
  return { success: true };
}

export async function getMyVote(submissionId: string) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("community_votes")
    .select("*")
    .eq("submission_id", submissionId)
    .eq("voter_id", user.id)
    .maybeSingle();

  return data;
}

export async function castGuestVote(input: {
  submission_id: string;
  client_key: string;
  plating: number;
  creativity: number;
  appetite_appeal: number;
  challenge_fit: number;
}) {
  const supabase = await createServerSupabaseClient();

  if (!input.client_key || input.client_key.length < 8) {
    return { error: "Invalid rating session" };
  }

  const { data: submission } = await supabase
    .from("submissions")
    .select("id")
    .eq("id", input.submission_id)
    .maybeSingle();

  if (!submission) return { error: "Submission not found" };

  const scores = [
    input.plating,
    input.creativity,
    input.appetite_appeal,
    input.challenge_fit,
  ];
  if (scores.some((s) => s < 1 || s > 5 || !Number.isInteger(s))) {
    return { error: "Scores must be integers between 1 and 5" };
  }

  const { error } = await supabase.from("guest_community_votes").insert({
    submission_id: input.submission_id,
    client_key: input.client_key,
    plating: input.plating,
    creativity: input.creativity,
    appetite_appeal: input.appetite_appeal,
    challenge_fit: input.challenge_fit,
    trust_weight: 1.0,
  });

  if (error) {
    if (error.code === "23505") {
      return { error: "Already rated this plate from this device" };
    }
    return { error: error.message };
  }
  return { success: true };
}

export async function getGuestVote(
  submissionId: string,
  clientKey: string,
) {
  if (!clientKey) return null;
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("guest_community_votes")
    .select("*")
    .eq("submission_id", submissionId)
    .eq("client_key", clientKey)
    .maybeSingle();

  return data;
}

export async function getVoteSummary(submissionId: string) {
  const supabase = await createServerSupabaseClient();
  const [authVotes, guestVotes] = await Promise.all([
    supabase
      .from("community_votes")
      .select("plating, creativity, appetite_appeal, challenge_fit, trust_weight")
      .eq("submission_id", submissionId),
    supabase
      .from("guest_community_votes")
      .select("plating, creativity, appetite_appeal, challenge_fit, trust_weight")
      .eq("submission_id", submissionId),
  ]);

  const votes = [
    ...((authVotes.data ?? []) as {
      plating: number;
      creativity: number;
      appetite_appeal: number;
      challenge_fit: number;
      trust_weight: number;
    }[]),
    ...((guestVotes.data ?? []) as {
      plating: number;
      creativity: number;
      appetite_appeal: number;
      challenge_fit: number;
      trust_weight: number;
    }[]),
  ];

  if (votes.length === 0) return null;

  let totalWeight = 0;
  let wPlating = 0;
  let wCreativity = 0;
  let wAppetite = 0;
  let wFit = 0;

  for (const v of votes) {
    const w = Number(v.trust_weight);
    totalWeight += w;
    wPlating += v.plating * w;
    wCreativity += v.creativity * w;
    wAppetite += v.appetite_appeal * w;
    wFit += v.challenge_fit * w;
  }

  if (totalWeight === 0) return null;

  return {
    count: votes.length,
    plating: wPlating / totalWeight,
    creativity: wCreativity / totalWeight,
    appetite_appeal: wAppetite / totalWeight,
    challenge_fit: wFit / totalWeight,
    average: (wPlating + wCreativity + wAppetite + wFit) / (4 * totalWeight),
  };
}
