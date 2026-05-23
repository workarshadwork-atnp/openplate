"use client";

const STORAGE_KEY = "openplate_guest_vote_key";

/** Stable per-browser key for guest community scoring (no sign-in). */
export function getOrCreateGuestVoteKey(): string {
  if (typeof window === "undefined") return "";
  try {
    let k = window.localStorage.getItem(STORAGE_KEY);
    if (!k) {
      k =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `gv_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
      window.localStorage.setItem(STORAGE_KEY, k);
    }
    return k;
  } catch {
    return "";
  }
}
