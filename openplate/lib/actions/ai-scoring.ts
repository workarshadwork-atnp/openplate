"use server";

import { createServiceRoleClient } from "@/lib/supabase/server";

export interface AiScoringRequest {
  submission_id: string;
  image_urls: string[];
  title: string;
  concept: string;
  ingredients: string[];
  difficulty: string;
  challenge_brief: string;
}

export interface AiScoringResult {
  challenge_adherence: number;
  visual_execution: number;
  plating_quality: number;
  creativity: number;
  coherence: number;
  ingredient_logic: number;
  difficulty_fulfillment: number;
  overall: number;
  confidence: number;
}

export async function requestAiScoring(input: AiScoringRequest): Promise<{ data?: AiScoringResult; error?: string }> {
  const supabase = await createServiceRoleClient();

  const { data: existing } = await supabase
    .from("ai_scores")
    .select("id")
    .eq("submission_id", input.submission_id)
    .maybeSingle();

  if (existing) return { error: "Already scored" };

  // Placeholder: In production, call your multimodal AI provider here
  // The contract is: send images + text → get back 7 dimension scores + overall + confidence
  const placeholder: AiScoringResult = {
    challenge_adherence: 0,
    visual_execution: 0,
    plating_quality: 0,
    creativity: 0,
    coherence: 0,
    ingredient_logic: 0,
    difficulty_fulfillment: 0,
    overall: 0,
    confidence: 0,
  };

  const { error } = await supabase.from("ai_scores").insert({
    submission_id: input.submission_id,
    challenge_adherence: placeholder.challenge_adherence,
    visual_execution: placeholder.visual_execution,
    plating_quality: placeholder.plating_quality,
    creativity: placeholder.creativity,
    coherence: placeholder.coherence,
    ingredient_logic: placeholder.ingredient_logic,
    difficulty_fulfillment: placeholder.difficulty_fulfillment,
    overall: placeholder.overall,
    confidence: placeholder.confidence,
    provider: "pending",
  });

  if (error) return { error: error.message };

  await supabase
    .from("submissions")
    .update({ status: "scoring" })
    .eq("id", input.submission_id);

  return { data: placeholder };
}

export async function persistAiScore(submissionId: string, result: AiScoringResult) {
  const supabase = await createServiceRoleClient();

  const { error } = await supabase
    .from("ai_scores")
    .upsert({
      submission_id: submissionId,
      ...result,
      provider: "openai",
    }, { onConflict: "submission_id" });

  if (error) return { error: error.message };

  await supabase
    .from("submissions")
    .update({ ai_score: result.overall })
    .eq("id", submissionId);

  return { success: true };
}
