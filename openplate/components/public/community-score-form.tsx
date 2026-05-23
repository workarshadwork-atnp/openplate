"use client";

import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { castGuestVote, castVote, getGuestVote, getMyVote } from "@/lib/actions/voting";
import { getOrCreateGuestVoteKey } from "@/lib/guest-vote-key";
import type { CommunityVote } from "@/types/database";

const DIMENSIONS = [
  { id: "plating", label: "Plating" },
  { id: "creativity", label: "Creativity" },
  { id: "appetite", label: "Appetite Appeal" },
  { id: "challenge", label: "Challenge Fit" },
] as const;

type DimensionId = (typeof DIMENSIONS)[number]["id"];

type VoteRow = {
  plating: number;
  creativity: number;
  appetite_appeal: number;
  challenge_fit: number;
};

function scoresFromVote(vote: VoteRow): Record<DimensionId, number> {
  return {
    plating: vote.plating,
    creativity: vote.creativity,
    appetite: vote.appetite_appeal,
    challenge: vote.challenge_fit,
  };
}

export function CommunityScoreForm({
  submissionId,
  className,
}: {
  submissionId: string;
  className?: string;
}) {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [guestKey, setGuestKey] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<DimensionId, number | null>>({
    plating: null,
    creativity: null,
    appetite: null,
    challenge: null,
  });
  const [existingVote, setExistingVote] = useState<VoteRow | null>(null);
  const [voteCheckLoading, setVoteCheckLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setGuestKey(getOrCreateGuestVoteKey());
  }, []);

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated && !guestKey) return;

    let cancelled = false;
    setVoteCheckLoading(true);

    (async () => {
      if (isAuthenticated) {
        const vote = (await getMyVote(submissionId)) as CommunityVote | null;
        if (cancelled) return;
        if (vote) {
          const row: VoteRow = {
            plating: vote.plating,
            creativity: vote.creativity,
            appetite_appeal: vote.appetite_appeal,
            challenge_fit: vote.challenge_fit,
          };
          setExistingVote(row);
          setScores(scoresFromVote(row));
        } else {
          setExistingVote(null);
        }
      } else if (guestKey) {
        const vote = await getGuestVote(submissionId, guestKey);
        if (cancelled) return;
        if (vote) {
          const row: VoteRow = {
            plating: vote.plating,
            creativity: vote.creativity,
            appetite_appeal: vote.appetite_appeal,
            challenge_fit: vote.challenge_fit,
          };
          setExistingVote(row);
          setScores(scoresFromVote(row));
        } else {
          setExistingVote(null);
        }
      }
      setVoteCheckLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [submissionId, authLoading, isAuthenticated, guestKey]);

  const allRated = DIMENSIONS.every((d) => scores[d.id] !== null);
  const readOnly = existingVote !== null || success;

  const setDimensionScore = useCallback(
    (id: DimensionId, value: number) => {
      if (readOnly) return;
      setScores((prev) => ({ ...prev, [id]: value }));
    },
    [readOnly],
  );

  async function handleSubmit() {
    if (!allRated || readOnly) return;
    setError(null);
    setSubmitting(true);

    const payload = {
      submission_id: submissionId,
      plating: scores.plating!,
      creativity: scores.creativity!,
      appetite_appeal: scores.appetite!,
      challenge_fit: scores.challenge!,
    };

    const result = isAuthenticated
      ? await castVote(payload)
      : await castGuestVote({
          ...payload,
          client_key: guestKey ?? "",
        });

    setSubmitting(false);
    if ("error" in result && result.error) {
      setError(result.error);
      return;
    }
    setSuccess(true);
    setExistingVote({
      plating: payload.plating,
      creativity: payload.creativity,
      appetite_appeal: payload.appetite_appeal,
      challenge_fit: payload.challenge_fit,
    });
  }

  if (authLoading || voteCheckLoading) {
    return (
      <div
        className={cn(
          "rounded-xl border border-border bg-card p-5 md:p-6",
          className,
        )}
      >
        <div className="mb-5">
          <h3 className="text-section-header text-foreground">Rate this plate</h3>
          <p className="text-metadata mt-2 text-muted-foreground">Loading…</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-5 md:p-6",
        className,
      )}
    >
      <div className="mb-5">
        <h3 className="text-section-header text-foreground">Rate this plate</h3>
        <p className="text-sm text-muted-foreground mt-1">
          {readOnly ? (
            <>
              You&apos;ve rated this plate. Thanks for helping shape the community
              leaderboard.
            </>
          ) : (
            <>
              Score each dimension from 1–5. No account required — your vote is
              counted once per dish
              {isAuthenticated ? " for your account" : " on this device"}.
            </>
          )}
        </p>
      </div>

      <div className="space-y-5">
        {DIMENSIONS.map((dim) => (
          <div key={dim.id}>
            <p className="text-label text-muted-foreground mb-2">{dim.label}</p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => {
                const active =
                  scores[dim.id] !== null && n <= scores[dim.id]!;
                const selected = scores[dim.id] === n;
                if (readOnly) {
                  return (
                    <div
                      key={n}
                      aria-hidden
                      className={cn(
                        "h-9 w-9 rounded-full border text-xs font-bold flex items-center justify-center",
                        active
                          ? "border-primary bg-primary/20 text-primary"
                          : "border-border bg-muted/50 text-muted-foreground",
                        selected && "ring-2 ring-primary/40 ring-offset-2 ring-offset-card",
                      )}
                    >
                      {n}
                    </div>
                  );
                }
                return (
                  <button
                    key={n}
                    type="button"
                    aria-label={`${dim.label} score ${n} of 5`}
                    onClick={() => setDimensionScore(dim.id, n)}
                    className={cn(
                      "h-9 w-9 rounded-full border text-xs font-bold transition-all",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                      active
                        ? "border-primary bg-primary/20 text-primary"
                        : "border-border bg-muted/50 text-muted-foreground hover:border-border hover:text-foreground",
                      selected && "ring-2 ring-primary/40 ring-offset-2 ring-offset-card",
                    )}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {!readOnly && (
        <button
          type="button"
          disabled={!allRated || submitting || (!isAuthenticated && !guestKey)}
          onClick={handleSubmit}
          className={cn(
            "mt-6 w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors",
            allRated && !submitting && (isAuthenticated || guestKey)
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "cursor-not-allowed bg-muted text-muted-foreground",
          )}
        >
          {submitting ? "Submitting…" : "Submit Rating"}
        </button>
      )}

      {error && (
        <p className="text-metadata mt-3 text-center text-destructive" role="alert">
          {error}
        </p>
      )}
      {success && !error && (
        <p className="text-metadata mt-3 text-center text-emerald-600 dark:text-emerald-400">
          Rating saved. Thank you!
        </p>
      )}
    </div>
  );
}
