"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { Season1CohortStatus } from "@/lib/cohort/types";
import { cohortSeason1Copy } from "@/data/cohort-season1";
import type { JoinIntent } from "@/lib/actions/cohort-enrollment";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-4 w-4 animate-spin", className)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

export function JoinPageClient({
  cohort,
}: {
  cohort: Season1CohortStatus;
}) {
  const { signUp, signInWithGoogle, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [joinIntent, setJoinIntent] = useState<JoinIntent>(
    cohort.competitorRegistrationOpen ? "competitor" : "viewer",
  );
  const [enrollNote, setEnrollNote] = useState<string | null>(null);

  const trimmed = email.trim();
  const invalid = touched && trimmed.length > 0 && !emailOk(trimmed);
  const passwordTooShort = password.length > 0 && password.length < 6;
  const busy = isLoading || submitting;
  const competitorLocked = !cohort.competitorRegistrationOpen;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    setAuthError(null);
    setEnrollNote(null);
    if (!trimmed || !emailOk(trimmed) || password.length < 6) return;
    const intent: JoinIntent =
      competitorLocked ? "viewer" : joinIntent;
    if (intent === "competitor" && competitorLocked) {
      setAuthError(
        "Competitor registration is closed for Season 1. Choose viewer & voter or return next season.",
      );
      return;
    }
    setSubmitting(true);
    try {
      const result = await signUp(trimmed, password, { joinIntent: intent });
      if (result.error) setAuthError(result.error);
      else if (result.joinIntentForcedToViewer && joinIntent === "competitor") {
        setEnrollNote(
          "Competitor roster filled while creating your account — you were enrolled as a viewer. You can still explore and vote.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogle(j: JoinIntent) {
    setAuthError(null);
    setEnrollNote(null);
    await signInWithGoogle({
      joinIntent: competitorLocked ? "viewer" : j,
    });
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-8 shadow-[0_24px_80px_-32px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.03]">
      <div className="mb-6 border-b border-border/80 pb-6">
        <p className="text-metadata mb-2 font-medium uppercase tracking-[0.2em] text-accent">
          Season 1 — World Kitchen Trials
        </p>
        <h1 className="text-event-header text-foreground">Create your account</h1>
        <p className="text-label mt-2 text-muted-foreground">
          {siteConfig.description}
        </p>
      </div>

      <div className="mb-6 rounded-lg border border-border/80 bg-muted/20 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-2">
          Cohort status
        </p>
        <p className="font-mono text-sm tabular-nums text-foreground">
          {cohort.claimedLabel}
        </p>
        <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
          {competitorLocked
            ? cohortSeason1Copy.competitorClosedBanner
            : cohortSeason1Copy.openStatus}
        </p>
      </div>

      <fieldset className="mb-6 space-y-3">
        <legend className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-3 block">
          How do you want to join?
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={competitorLocked}
            onClick={() => setJoinIntent("competitor")}
            className={cn(
              "rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              joinIntent === "competitor" && !competitorLocked
                ? "border-primary/60 bg-primary/10"
                : "border-border bg-card/40 hover:border-border",
              competitorLocked && "opacity-50 cursor-not-allowed",
            )}
          >
            <p className="text-sm font-semibold text-foreground">
              {cohortSeason1Copy.joinCompetitorTitle}
            </p>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              {cohortSeason1Copy.joinCompetitorBody}
            </p>
            {competitorLocked && (
              <p className="text-[11px] text-accent mt-2 font-medium">
                Unavailable — cohort full
              </p>
            )}
          </button>
          <button
            type="button"
            onClick={() => setJoinIntent("viewer")}
            className={cn(
              "rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              joinIntent === "viewer" || competitorLocked
                ? "border-primary/60 bg-primary/10"
                : "border-border bg-card/40 hover:border-border",
            )}
          >
            <p className="text-sm font-semibold text-foreground">
              {cohortSeason1Copy.joinViewerTitle}
            </p>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              {cohortSeason1Copy.joinViewerBody}
            </p>
          </button>
        </div>
      </fieldset>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            id="email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
            required
            autoComplete="email"
            autoFocus
            aria-invalid={invalid}
            className={cn(
              invalid && "border-destructive/60 focus-visible:ring-destructive/40",
            )}
          />
          {invalid && (
            <p className="text-metadata mt-1.5 text-red-400/90" role="alert">
              Enter a valid email address.
            </p>
          )}
        </div>
        <div>
          <Input
            id="password"
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password"
            minLength={6}
          />
          {passwordTooShort && (
            <p className="text-metadata mt-1.5 text-red-400/90" role="alert">
              Password must be at least 6 characters.
            </p>
          )}
        </div>
        {authError && (
          <p
            className="text-metadata rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-red-400/90"
            role="alert"
          >
            {authError}
          </p>
        )}
        {enrollNote && (
          <p
            className="text-metadata rounded-lg border border-accent/30 bg-accent/5 px-3 py-2 text-foreground"
            role="status"
          >
            {enrollNote}
          </p>
        )}
        <Button type="submit" className="w-full gap-2 font-semibold" disabled={busy}>
          {busy ? (
            <>
              <Spinner />
              Creating account…
            </>
          ) : (
            "Create account"
          )}
        </Button>
      </form>

      <div className="relative my-7">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="text-metadata bg-card px-4 uppercase tracking-wider text-muted-foreground">
            or
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <Button
          type="button"
          variant="outline"
          className="w-full gap-2 border-border/80 font-medium hover:border-border hover:bg-muted/40"
          onClick={() => void handleGoogle("competitor")}
          disabled={busy || competitorLocked}
        >
          Continue with Google — competitor path
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full gap-2 border-border/80 font-medium hover:border-border hover:bg-muted/40"
          onClick={() => void handleGoogle("viewer")}
          disabled={busy}
        >
          Continue with Google — viewer & voter
        </Button>
      </div>

      <p className="text-label mt-8 text-center text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-primary transition-colors hover:text-accent hover:underline"
        >
          Sign in
        </Link>
      </p>

      <p className="text-metadata mt-5 text-center text-muted-foreground/65">
        By creating an account you agree to our Terms and Privacy Policy.
      </p>
    </div>
  );
}
