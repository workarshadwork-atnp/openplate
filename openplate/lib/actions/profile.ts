"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function checkHandleAvailable(handle: string): Promise<boolean> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from("profiles").select("id").eq("handle", handle).maybeSingle();
  return !data;
}

export async function updateProfile(formData: {
  display_name: string;
  handle?: string;
  country: string;
  region: string;
  bio: string;
  instagram_handle: string;
}) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const updates: Record<string, unknown> = {
    display_name: formData.display_name,
    country: formData.country,
    region: formData.region,
    bio: formData.bio,
    instagram_handle: formData.instagram_handle,
    updated_at: new Date().toISOString(),
  };

  if (formData.handle) {
    const available = await checkHandleAvailable(formData.handle);
    if (!available) {
      const { data: current } = await supabase.from("profiles").select("handle").eq("id", user.id).single();
      if (current?.handle !== formData.handle) {
        return { error: "Handle already taken" };
      }
    }
    updates.handle = formData.handle;
  }

  const { error } = await supabase.from("profiles").update(updates).eq("id", user.id);
  if (error) return { error: error.message };
  return { success: true };
}

export async function getProfile(userId: string) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from("profiles").select("*").eq("id", userId).single();
  return data;
}

export async function getProfileByHandle(handle: string) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from("profiles").select("*").eq("handle", handle).single();
  return data;
}
