"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const countries = [
  "Argentina",
  "Australia",
  "Brazil",
  "Canada",
  "China",
  "Colombia",
  "France",
  "Germany",
  "India",
  "Indonesia",
  "Italy",
  "Japan",
  "Mexico",
  "Nigeria",
  "Portugal",
  "South Korea",
  "Spain",
  "Sweden",
  "UAE",
  "United Kingdom",
  "United States",
];

const regionMap: Record<string, string> = {
  Argentina: "Americas",
  Australia: "Oceania",
  Brazil: "Americas",
  Canada: "Americas",
  China: "Asia",
  Colombia: "Americas",
  France: "Europe",
  Germany: "Europe",
  India: "Asia",
  Indonesia: "Asia",
  Italy: "Europe",
  Japan: "Asia",
  Mexico: "Americas",
  Nigeria: "Africa",
  Portugal: "Europe",
  "South Korea": "Asia",
  Spain: "Europe",
  Sweden: "Europe",
  UAE: "Middle East",
  "United Kingdom": "Europe",
  "United States": "Americas",
};

function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-5 w-5 animate-spin", className)}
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

export default function OnboardingPage() {
  const { user, profile, needsOnboarding, refreshProfile, isLoading, isAuthenticated } = useAuth();
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const [form, setForm] = useState({
    displayName: "",
    handle: "",
    country: "",
    bio: "",
    instagramHandle: "",
  });
  const [handleAvailable, setHandleAvailable] = useState<boolean | null>(null);
  const [checkingHandle, setCheckingHandle] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.replace("/join");
    if (!isLoading && isAuthenticated && profile?.handle) router.replace("/dashboard");
  }, [isLoading, isAuthenticated, profile, router]);

  useEffect(() => {
    setHandleAvailable(null);
    if (form.handle.length < 3) return;

    setCheckingHandle(true);
    const t = setTimeout(async () => {
      const { data } = await supabase
        .from("profiles")
        .select("id")
        .eq("handle", form.handle)
        .maybeSingle();
      const taken = !!data && data.id !== user?.id;
      setHandleAvailable(!taken);
      setCheckingHandle(false);
    }, 400);

    return () => clearTimeout(t);
  }, [form.handle, supabase, user?.id]);

  function update(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !form.displayName || !form.handle || !form.country) return;
    if (handleAvailable === false) return;

    setSubmitting(true);
    setSubmitError(null);

    const handle = form.handle.toLowerCase().replace(/[^a-z0-9_]/g, "");
    const { error } = await supabase
      .from("profiles")
      .update({
        display_name: form.displayName,
        handle,
        country: form.country,
        region: regionMap[form.country] ?? "Other",
        bio: form.bio,
        instagram_handle: form.instagramHandle,
      })
      .eq("id", user.id);

    if (error) {
      setSubmitError(
        error.code === "23505"
          ? "That handle is already taken. Try another."
          : error.message,
      );
      setSubmitting(false);
      return;
    }

    await refreshProfile();
    router.push("/dashboard");
  }

  if (isLoading || !user) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 text-muted-foreground">
        <Spinner className="text-accent" />
        <p className="text-label">Loading your pass…</p>
      </div>
    );
  }

  const canSubmit =
    Boolean(form.displayName) &&
    form.handle.length >= 3 &&
    Boolean(form.country) &&
    handleAvailable !== false &&
    !submitting;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-[0_24px_80px_-32px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.03]">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(212,116,44,0.14)_0%,transparent_70%)]"
        aria-hidden
      />

      <div className="relative">
        <p className="text-metadata mb-2 font-medium uppercase tracking-[0.2em] text-accent">Chef profile</p>
        <h1 className="text-event-header text-foreground">Set up your profile</h1>
        <p className="text-label mt-2 max-w-prose text-muted-foreground">
          Represent your kitchen on {siteConfig.name}. You can refine this before your first submission.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Input
            id="displayName"
            label="Display name"
            placeholder="Chef Kenji"
            value={form.displayName}
            onChange={(e) => update("displayName", e.target.value)}
            required
            autoFocus
          />

          <div>
            <label htmlFor="handle" className="text-label mb-1.5 block text-muted-foreground">
              Username
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                @
              </span>
              <input
                id="handle"
                className="flex h-10 w-full rounded-lg border border-input bg-background py-2 pl-7 pr-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="yourhandle"
                value={form.handle}
                onChange={(e) =>
                  update("handle", e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))
                }
                required
                minLength={3}
                maxLength={24}
                autoComplete="username"
              />
            </div>
            {form.handle.length >= 3 && (
              <p
                className={cn(
                  "text-metadata mt-1.5",
                  checkingHandle
                    ? "text-muted-foreground"
                    : handleAvailable
                      ? "font-medium text-emerald-400"
                      : handleAvailable === false
                        ? "font-medium text-red-400"
                        : "text-muted-foreground",
                )}
              >
                {checkingHandle
                  ? "Checking handle…"
                  : handleAvailable
                    ? "✓ Available on the leaderboard"
                    : handleAvailable === false
                      ? "✗ Handle is already taken"
                      : "Checking handle…"}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="country" className="text-label mb-1.5 block text-muted-foreground">
              Country
            </label>
            <select
              id="country"
              value={form.country}
              onChange={(e) => update("country", e.target.value)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              required
            >
              <option value="">Select your country</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {form.country ? (
              <p className="text-metadata mt-1.5 text-muted-foreground/80">
                Region: <span className="text-foreground/90">{regionMap[form.country] ?? "Other"}</span>
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="bio" className="text-label mb-1.5 block text-muted-foreground">
              Bio <span className="text-muted-foreground/50">(optional)</span>
            </label>
            <textarea
              id="bio"
              rows={3}
              className="flex w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="Fire, fermentation, family recipes — what defines your plate?"
              value={form.bio}
              onChange={(e) => update("bio", e.target.value)}
              maxLength={200}
            />
            <p className="text-metadata mt-1 text-right text-muted-foreground/50">{form.bio.length}/200</p>
          </div>

          <Input
            id="instagram"
            label="Instagram handle (optional)"
            placeholder="@yourinstagram"
            value={form.instagramHandle}
            onChange={(e) => update("instagramHandle", e.target.value)}
          />

          <div>
            <p className="text-label mb-1.5 text-muted-foreground">
              Profile photo <span className="text-muted-foreground/50">(optional)</span>
            </p>
            <div className="flex items-center gap-4 rounded-xl border border-border/80 bg-muted/30 p-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-muted text-lg font-bold text-muted-foreground ring-2 ring-background">
                {form.displayName ? form.displayName.charAt(0).toUpperCase() : "?"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-metadata text-muted-foreground">JPG or PNG, square crops look best.</p>
                <button
                  type="button"
                  className="text-metadata mt-2 inline-flex items-center rounded-lg border border-border px-3 py-1.5 font-semibold text-accent transition-colors hover:border-accent/40 hover:text-primary"
                >
                  Upload photo
                </button>
              </div>
            </div>
          </div>

          {submitError && (
            <p className="text-metadata rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-red-400/90" role="alert">
              {submitError}
            </p>
          )}

          <Button type="submit" className="w-full gap-2 font-semibold" size="lg" disabled={!canSubmit}>
            {submitting ? (
              <>
                <Spinner className="h-4 w-4" />
                Saving…
              </>
            ) : (
              "Complete profile & enter"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
