"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import {
  mockSeason,
  mockChallenges,
  mockSubmissions,
  mockLeaderboard,
  mockSponsorMessages,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/global/section-header";
import { ChallengeCard } from "@/components/ui/challenge-card";
import { LeaderboardCard } from "@/components/ui/leaderboard-card";
import { SubmissionCard } from "@/components/ui/submission-card";
import { SponsorCard } from "@/components/ui/sponsor-card";

const FALLBACK_STATS = {
  seasonScore: 156,
  globalRank: 42,
  previousRank: 48,
  weeklyStreak: 2,
  consistencyRate: 55,
  submissions: [] as string[],
};

export default function DashboardPage() {
  const { profile } = useAuth();

  const seasonScore = FALLBACK_STATS.seasonScore;
  const globalRank = FALLBACK_STATS.globalRank;
  const previousRank = FALLBACK_STATS.previousRank;
  const weeklyStreak = FALLBACK_STATS.weeklyStreak;
  const consistencyRate = FALLBACK_STATS.consistencyRate;
  const submissionIds = FALLBACK_STATS.submissions;

  const displayName = profile?.display_name ?? "Chef";
  const country = profile?.country ?? "—";
  const publicHandle = profile?.handle || "demochef";

  const seasonProgressPct = Math.min(
    100,
    Math.round((mockSeason.currentWeek / mockSeason.totalWeeks) * 100)
  );

  const mySubmissions = mockSubmissions.filter((s) => s.handle === (profile?.handle ?? ""));
  const recentMine = mySubmissions.slice(0, 2);
  const leaderboardTop5 = mockLeaderboard.slice(0, 5);

  const weeklyRankGain = previousRank - globalRank;
  const submittedThisWeekCount = submissionIds.length;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-5 lg:py-8">
        {/* Cockpit grid */}
        <div className="grid gap-5 lg:grid-cols-[280px_1fr_280px] lg:items-start">
          {/* ── Left: identity + season + stats + sponsor ── */}
          <aside className="space-y-4 lg:sticky lg:top-4">
            <div className="rounded-xl border border-border bg-card p-4 card-hover">
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-muted text-base font-bold text-muted-foreground">
                  {displayName.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-foreground truncate">{displayName}</p>
                  <p className="text-metadata truncate">@{publicHandle}</p>
                  <p className="text-metadata mt-1">{country}</p>
                  <Link
                    href={`/chef/${publicHandle}`}
                    className="mt-3 inline-block text-xs font-semibold text-accent hover:text-primary transition-colors"
                  >
                    Public profile →
                  </Link>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-label text-muted-foreground">Season progress</p>
              <p className="text-metric-number mt-1 text-foreground">
                Week {mockSeason.currentWeek}
                <span className="text-muted-foreground text-sm font-normal">
                  {" "}
                  / {mockSeason.totalWeeks}
                </span>
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-primary transition-all"
                  style={{ width: `${seasonProgressPct}%` }}
                />
              </div>
              <p className="text-metadata mt-2">{mockSeason.name}</p>
            </div>

            <div className="rounded-xl border border-border bg-card px-4 py-3">
              <p className="text-label text-muted-foreground mb-3">Personal stats</p>
              <ul className="space-y-0 divide-y divide-border">
                <li className="flex items-center justify-between py-2 first:pt-0">
                  <span className="text-metadata">Season score</span>
                  <span className="text-metric-number text-foreground tabular-nums">{seasonScore}</span>
                </li>
                <li className="flex items-center justify-between py-2">
                  <span className="text-metadata">Global rank</span>
                  <span className="text-metric-number text-foreground tabular-nums">#{globalRank}</span>
                </li>
                <li className="flex items-center justify-between py-2">
                  <span className="text-metadata">Streak</span>
                  <span className="text-metric-number text-foreground tabular-nums">{weeklyStreak} wk</span>
                </li>
                <li className="flex items-center justify-between py-2 last:pb-0">
                  <span className="text-metadata">Consistency</span>
                  <span className="text-metric-number text-foreground tabular-nums">{consistencyRate}%</span>
                </li>
              </ul>
            </div>

            <SponsorCard message={mockSponsorMessages[0] ?? ""} className="py-2.5 px-3" />
          </aside>

          {/* ── Center: challenges + submission + CTA + recent ── */}
          <section className="space-y-6 min-w-0">
            <div>
              <SectionHeader
                title="This week's challenge"
                subtitle={`${mockSeason.weekTitle} · ${mockChallenges.reduce((a, c) => a + c.points, 0)} pts on the line`}
                href="/dashboard/challenge"
                linkText="Briefing"
              />
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {mockChallenges.map((ch) => (
                  <ChallengeCard
                    key={ch.id}
                    difficulty={ch.difficulty}
                    title={ch.title}
                    brief={ch.brief}
                    points={ch.points}
                    submissionCount={ch.submissionCount}
                    className="p-4"
                  />
                ))}
              </div>
            </div>

            <div
              className={cn(
                "rounded-xl border p-4",
                submittedThisWeekCount > 0 ? "border-border bg-card" : "border-accent/25 bg-card/80"
              )}
            >
              <p className="text-section-header text-sm text-foreground">Submission status</p>
              {submittedThisWeekCount === 0 ? (
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  You haven&apos;t submitted this week yet. Lock in your plate before the deadline to stay in
                  the running.
                </p>
              ) : (
                <p className="text-sm text-muted-foreground mt-2">
                  Logged{" "}
                  <span className="font-semibold text-foreground">
                    {submittedThisWeekCount} submission{submittedThisWeekCount === 1 ? "" : "s"}
                  </span>{" "}
                  for this week.
                </p>
              )}
              <p className="text-metadata mt-2">Deadline · {new Date(mockSeason.deadlineISO).toLocaleString()}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-muted/20 px-4 py-4">
              <div>
                <p className="text-sm font-semibold text-foreground">Ready to compete?</p>
                <p className="text-metadata mt-0.5">Upload your dishes, concept notes, and required media before the deadline.</p>
              </div>
              <Link
                href="/dashboard/submissions"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Submit Entry
              </Link>
            </div>

            <div>
              <SectionHeader title="Recent submissions" href="/dashboard/submissions" linkText="All submissions" />
              {recentMine.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border bg-card/40 px-4 py-8 text-center">
                  <p className="text-sm text-muted-foreground">No entries yet. Your first competition submission shows up here.</p>
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {recentMine.map((s) => (
                    <SubmissionCard
                      key={s.id}
                      id={s.id}
                      title={s.title}
                      chef={s.chef}
                      country={s.country}
                      difficulty={s.difficulty}
                      challengeTag={s.challengeTag}
                      aiScore={s.aiScore}
                      communityScore={s.communityScore}
                      rank={s.rank}
                      previousRank={s.previousRank}
                      createdAt={s.createdAt}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* ── Right: leaderboard + sponsor + highlight ── */}
          <aside className="space-y-4 lg:sticky lg:top-4">
            <div>
              <SectionHeader
                title="Live standings"
                subtitle="Global · Season 1"
                href="/leaderboard"
                linkText="Full board"
                className="mb-4"
              />
              <div className="flex flex-col gap-2">
                {leaderboardTop5.map((row) => (
                  <LeaderboardCard
                    key={row.handle}
                    rank={row.rank}
                    chef={row.chef}
                    handle={row.handle}
                    country={row.country}
                    score={row.score}
                    previousRank={row.previousRank}
                    badge={row.badge}
                    className="px-3 py-2.5"
                  />
                ))}
              </div>
            </div>

            <SponsorCard message={mockSponsorMessages[3] ?? ""} className="py-2.5 px-3" />

            <div className="rounded-xl border border-accent/35 bg-accent/5 p-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-accent">Highlights</p>
              {weeklyRankGain > 0 ? (
                <p className="mt-2 text-sm font-semibold text-foreground leading-snug">
                  Your biggest gain this week:{" "}
                  <span className="text-accent">+{weeklyRankGain} positions</span>
                </p>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground leading-snug">
                  Hold the line at <span className="font-semibold text-foreground">#{globalRank}</span>. Next week
                  is another shot at the ladder.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
