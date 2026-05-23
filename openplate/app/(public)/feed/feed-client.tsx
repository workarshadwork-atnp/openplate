"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Tabs } from "@/components/ui/tabs";
import { SectionHeader } from "@/components/global/section-header";
import { SponsorTickerStrip } from "@/components/global/sponsor-ticker-strip";
import { SubmissionCard } from "@/components/ui/submission-card";
import { MetricCard } from "@/components/ui/metric-card";
import { cn } from "@/lib/utils";
import type { MockSubmission } from "@/lib/mock-data";

interface Season {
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
}

interface FeedClientProps {
  season: Season;
  submissions: MockSubmission[];
  sponsorMessages: string[];
}

const FEED_TABS = [
  { id: "live", label: "Live" },
  { id: "trending", label: "Trending" },
  { id: "top-week", label: "Top This Week" },
  { id: "rising", label: "Rising Chefs" },
  { id: "country", label: "Country" },
  { id: "global", label: "Global" },
  { id: "hard-mode", label: "Hard Mode" },
] as const;

const FILTER_LABELS: Record<(typeof FEED_TABS)[number]["id"], string> = {
  live: "Live — newest first",
  trending: "Trending — by combined score",
  "top-week": "Top this week — top 10 ranks",
  rising: "Rising chefs — rank up 3+ spots",
  country: "Country — Europe spotlight",
  global: "Global — all submissions",
  "hard-mode": "Hard mode — signature challenge only",
};

function combinedScore(s: MockSubmission) {
  return Math.round(s.aiScore * 0.7 + s.communityScore * 0.3);
}

function filterSubmissions(
  tabId: string,
  allSubmissions: MockSubmission[],
): MockSubmission[] {
  switch (tabId) {
    case "live":
      return [...allSubmissions].sort(
        (a, b) =>
          parseInt(b.id.replace("sub-", ""), 10) -
          parseInt(a.id.replace("sub-", ""), 10),
      );
    case "trending":
      return [...allSubmissions].sort(
        (a, b) => combinedScore(b) - combinedScore(a),
      );
    case "top-week":
      return [...allSubmissions]
        .filter((s) => s.rank <= 10)
        .sort((a, b) => a.rank - b.rank);
    case "rising":
      return [...allSubmissions]
        .filter((s) => s.previousRank - s.rank >= 3)
        .sort(
          (a, b) =>
            b.previousRank - b.rank - (a.previousRank - a.rank),
        );
    case "country":
      return allSubmissions.filter((s) => s.region === "Europe");
    case "global":
      return [...allSubmissions];
    case "hard-mode":
      return allSubmissions.filter((s) => s.difficulty === "hard");
    default:
      return [...allSubmissions];
  }
}

export function FeedClient({ season, submissions, sponsorMessages }: FeedClientProps) {
  const [activeTab, setActiveTab] = useState<string>("live");

  const filtered = useMemo(
    () => filterSubmissions(activeTab, submissions),
    [activeTab, submissions],
  );
  const firstRow = filtered.slice(0, 6);
  const rest = filtered.slice(6);

  const filterLabel =
    FILTER_LABELS[activeTab as keyof typeof FILTER_LABELS] ?? "All";

  const uniqueChefCount = new Set(submissions.map((s) => s.handle)).size;

  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-6 lg:py-10">
        <div className="mb-2">
          <Link
            href="/"
            className="text-xs font-medium text-muted-foreground hover:text-accent transition-colors"
          >
            ← Home
          </Link>
        </div>

        <SectionHeader
          title="Competition feed"
          subtitle="Live plates, scores, and momentum — filter the stream to match how you browse."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-8">
          <MetricCard
            label="Submissions (season)"
            value={season.totalSubmissions.toLocaleString()}
            trend={{ value: 12, label: "this week" }}
          />
          <MetricCard
            label="Active chefs"
            value={season.totalChefs.toLocaleString()}
          />
          <MetricCard
            label="Countries represented"
            value={season.countriesRepresented}
          />
        </div>

        <div className="rounded-xl border border-border bg-card/40 p-4 md:p-5 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
            <div>
              <p className="text-label text-muted-foreground">Browse by lens</p>
              <p className="text-sm text-foreground mt-0.5 font-medium">
                {filtered.length} result{filtered.length !== 1 ? "s" : ""}
                <span className="text-muted-foreground font-normal">
                  {" "}
                  · {filterLabel}
                </span>
              </p>
            </div>
            <span className="text-metadata text-muted-foreground">
              Week {season.currentWeek}/{season.totalWeeks} ·{" "}
              {season.weekTitle}
            </span>
          </div>
          <Tabs
            tabs={[...FEED_TABS]}
            defaultTab="live"
            variant="underline"
            onTabChange={setActiveTab}
            className="pb-1"
          />
        </div>

        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5",
          )}
        >
          {firstRow.map((sub) => (
            <SubmissionCard
              key={sub.id}
              id={sub.id}
              title={sub.title}
              chef={sub.chef}
              country={sub.country}
              difficulty={sub.difficulty}
              challengeTag={sub.challengeTag}
              aiScore={sub.aiScore}
              communityScore={sub.communityScore}
              rank={sub.rank}
              previousRank={sub.previousRank}
              createdAt={sub.createdAt}
            />
          ))}
        </div>

        {filtered.length > 6 ? (
          <>
            <SponsorTickerStrip
              messages={sponsorMessages}
              className="my-6 md:my-8 -mx-4 md:mx-0 rounded-lg border border-border overflow-hidden"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {rest.map((sub) => (
                <SubmissionCard
                  key={sub.id}
                  id={sub.id}
                  title={sub.title}
                  chef={sub.chef}
                  country={sub.country}
                  difficulty={sub.difficulty}
                  challengeTag={sub.challengeTag}
                  aiScore={sub.aiScore}
                  communityScore={sub.communityScore}
                  rank={sub.rank}
                  previousRank={sub.previousRank}
                  createdAt={sub.createdAt}
                />
              ))}
            </div>
          </>
        ) : (
          filtered.length > 0 && (
            <SponsorTickerStrip
              messages={sponsorMessages}
              className="mt-6 md:mt-8 -mx-4 md:mx-0 rounded-lg border border-border overflow-hidden"
            />
          )
        )}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 py-16 text-center">
            <p className="text-foreground font-medium">No plates in this view</p>
            <p className="text-sm text-muted-foreground mt-1">
              Try another lens — some filters have fewer entries early in the season.
            </p>
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            className="rounded-lg border border-border bg-card px-6 py-2.5 text-sm font-semibold text-foreground card-hover"
          >
            Load more
          </button>
        </div>

        <p className="text-metadata text-center text-muted-foreground mt-3">
          {uniqueChefCount} unique chefs in this preview dataset · Season{" "}
          {season.name}
        </p>
      </div>
    </div>
  );
}
