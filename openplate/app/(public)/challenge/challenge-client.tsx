"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { MetricCard } from "@/components/ui/metric-card";
import { ChallengeCard } from "@/components/ui/challenge-card";
import { SubmissionCard } from "@/components/ui/submission-card";
import { SponsorTickerStrip } from "@/components/global/sponsor-ticker-strip";
import { CTAButton } from "@/components/global/cta-button";

function combinedScore(ai: number, community: number) {
  return Math.round(ai * 0.7 + community * 0.3);
}

function useCountdown(targetISO: string) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const diff = Math.max(0, new Date(targetISO).getTime() - now);
  const totalSeconds = Math.floor(diff / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <p className="text-metric-number text-foreground min-w-[3rem]">
        {String(value).padStart(2, "0")}
      </p>
      <p className="text-[10px] text-muted-foreground mt-0.5">{label}</p>
    </div>
  );
}

function Separator() {
  return (
    <span className="text-lg text-muted-foreground/30 font-light">:</span>
  );
}

export type ChallengePageSeason = {
  id: string;
  name: string;
  tagline: string;
  currentWeek: number;
  totalWeeks: number;
  weekTitle: string;
  weekTheme: string;
  weekId: string | null;
  deadlineISO: string;
  totalChefs: number;
  totalSubmissions: number;
  countriesRepresented: number;
};

export type ChallengeBrief = {
  id: string;
  difficulty: "easy" | "medium" | "hard";
  title: string;
  brief: string;
  points: number;
  submissionCount: number;
};

/** Feed-shaped submission (mock-compatible / getFeedSubmissions). */
export type ChallengeFeedSubmission = {
  id: string;
  title: string;
  chef: string;
  country: string;
  difficulty: "easy" | "medium" | "hard";
  challengeTag: string;
  aiScore: number;
  communityScore: number;
  rank: number;
  previousRank: number;
  createdAt: string;
};

export function ChallengeClient({
  season,
  challenges,
  submissions,
  sponsorMessages,
  constraintText,
  whyItFeelsHard,
}: {
  season: ChallengePageSeason;
  challenges: ChallengeBrief[];
  submissions: ChallengeFeedSubmission[];
  sponsorMessages: string[];
  constraintText?: string;
  whyItFeelsHard?: string;
}) {
  const deadlineISO = season.deadlineISO;
  const { days, hours, minutes, seconds } = useCountdown(deadlineISO);

  const topSubmissions = useMemo(() => {
    return [...submissions]
      .sort(
        (a, b) =>
          combinedScore(b.aiScore, b.communityScore) -
          combinedScore(a.aiScore, a.communityScore)
      )
      .slice(0, 6);
  }, [submissions]);

  return (
    <div className="min-h-screen bg-background">
      <section
        className={cn(
          "relative overflow-hidden border-b border-border",
          "bg-gradient-to-br from-background via-card to-background"
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,116,44,0.12)_0%,_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(232,135,42,0.06)_0%,_transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                  LIVE
                </span>
                <span className="text-sm text-muted-foreground">
                  {season.name} · Week {season.currentWeek} of{" "}
                  {season.totalWeeks}
                </span>
              </div>

              <h1 className="text-event-header text-foreground max-w-3xl">
                {season.weekTitle}
              </h1>

              <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                {season.weekTheme}
              </p>

              <p className="text-metadata text-accent pt-1">
                Submissions are open — scoring runs through the deadline below.
                All three dishes required.
              </p>
            </div>

            <div className="flex-shrink-0 lg:pl-8">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3 lg:text-right">
                Submission deadline
              </p>
              <div className="flex items-center gap-3">
                <CountdownUnit value={days} label="Days" />
                <Separator />
                <CountdownUnit value={hours} label="Hours" />
                <Separator />
                <CountdownUnit value={minutes} label="Min" />
                <Separator />
                <CountdownUnit value={seconds} label="Sec" />
              </div>
            </div>
          </div>

          <div className="mt-10">
            <div className="flex items-center justify-between text-metadata mb-2">
              <span>Week intensity</span>
              <span>
                Week {season.currentWeek} / {season.totalWeeks}
              </span>
            </div>
            <div className="h-1 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary/80 to-accent transition-all duration-500"
                style={{
                  width: `${(season.currentWeek / season.totalWeeks) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <MetricCard label="Total entries" value="3,091" />
          <MetricCard label="Participating chefs" value="1,847" />
          <MetricCard label="Countries competing" value="58" />
        </div>

        <div className="mt-12">
          <h2 className="text-section-header text-foreground mb-2">
            This week&apos;s challenges
          </h2>
          <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
            All three tiers are mandatory every week. Easy earns 20, Medium
            earns 30, Hard earns 50. Missing the Hard dish costs you 50 points
            automatically.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {challenges.map((ch) => (
              <ChallengeCard
                key={ch.id}
                difficulty={ch.difficulty}
                title={ch.title}
                brief={ch.brief}
                points={ch.points}
                submissionCount={ch.submissionCount}
              />
            ))}
          </div>
        </div>

        {(constraintText || whyItFeelsHard) && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {constraintText && (
              <div className="rounded-xl border border-accent/25 bg-accent/5 p-5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2">
                  Weekly constraint
                </p>
                <p className="text-sm text-foreground leading-relaxed">
                  {constraintText}
                </p>
              </div>
            )}
            {whyItFeelsHard && (
              <div className="rounded-xl border border-border bg-card p-5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">
                  Why this week is intense
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {whyItFeelsHard}
                </p>
              </div>
            )}
          </div>
        )}

        <SponsorTickerStrip
          messages={sponsorMessages}
          className="my-10 rounded-lg border border-border/80"
        />

        <div>
          <h2 className="text-section-header text-foreground mb-2">
            Top submissions this week
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            Ranked by combined AI and community score — view full breakdowns.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topSubmissions.map((s) => (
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
        </div>

        <div className="mt-14 rounded-2xl border border-accent/25 bg-gradient-to-br from-card via-card to-muted/30 p-8 lg:p-10 text-center">
          <h2 className="text-section-header text-foreground">
            Your plate belongs in this lineup
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-lg mx-auto">
            Lock your entries before the deadline. All three tiers required —
            no late edits after submission lock.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <CTAButton href="/join" size="lg" variant="primary">
              Enter the Challenge
            </CTAButton>
            <CTAButton href="/feed" size="lg" variant="outlineGlow">
              Explore the Feed
            </CTAButton>
          </div>
        </div>
      </div>
    </div>
  );
}
