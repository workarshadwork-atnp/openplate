"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Tabs } from "@/components/ui/tabs";
import { MetricCard } from "@/components/ui/metric-card";
import { LeaderboardCard } from "@/components/ui/leaderboard-card";
import { SponsorTickerStrip } from "@/components/global/sponsor-ticker-strip";

interface LeaderboardEntry {
  rank: number;
  chef: string;
  handle: string;
  country: string;
  region?: string;
  score: number;
  previousRank: number;
  badge?: "top-10" | "rising" | null;
}

interface LeaderboardClientProps {
  season: {
    name: string;
    currentWeek: number;
    totalWeeks: number;
    weekTitle: string;
    totalChefs: number;
    totalSubmissions: number;
    countriesRepresented: number;
  };
  initialLeaderboard: LeaderboardEntry[];
  sponsorMessages: string[];
}

const SCOPE_TABS = [
  { id: "global", label: "Global" },
  { id: "country", label: "Country" },
  { id: "region", label: "Region" },
] as const;

const TIME_TABS = [
  { id: "week", label: "This Week" },
  { id: "season", label: "Season" },
] as const;

export function LeaderboardClient({
  season,
  initialLeaderboard,
  sponsorMessages,
}: LeaderboardClientProps) {
  const [scope, setScope] = useState<string>("global");
  const [timeScope, setTimeScope] = useState<string>("week");
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const uniqueCountries = useMemo(
    () => [...new Set(initialLeaderboard.map((e) => e.country).filter(Boolean))].sort(),
    [initialLeaderboard]
  );

  const uniqueRegions = useMemo(
    () => [...new Set(initialLeaderboard.map((e) => e.region).filter((r): r is string => !!r))].sort(),
    [initialLeaderboard]
  );

  const filtered = useMemo(() => {
    let list = [...initialLeaderboard];
    if (scope === "country" && selectedCountry) {
      list = list.filter((e) => e.country === selectedCountry);
    } else if (scope === "region" && selectedRegion) {
      list = list.filter((e) => e.region === selectedRegion);
    }
    return list.sort((a, b) => a.rank - b.rank);
  }, [initialLeaderboard, scope, selectedCountry, selectedRegion]);

  const topMovers = useMemo(
    () =>
      initialLeaderboard
        .filter((e) => e.previousRank - e.rank >= 3)
        .sort((a, b) => (b.previousRank - b.rank) - (a.previousRank - a.rank))
        .slice(0, 5),
    [initialLeaderboard]
  );

  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-6 lg:py-10">
        <div className="mb-8">
          <h1 className="text-event-header text-foreground">Leaderboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Week {season.currentWeek}/{season.totalWeeks} · {season.weekTitle} · {season.name}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-8">
          <MetricCard label="Total chefs" value={season.totalChefs.toLocaleString()} />
          <MetricCard label="Submissions" value={season.totalSubmissions.toLocaleString()} />
          <MetricCard label="Countries" value={season.countriesRepresented} />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
          <Tabs tabs={[...SCOPE_TABS]} defaultTab="global" variant="pill" onTabChange={setScope} />
          <Tabs tabs={[...TIME_TABS]} defaultTab="week" variant="pill" onTabChange={setTimeScope} />
        </div>

        {scope === "country" && uniqueCountries.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {uniqueCountries.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCountry(selectedCountry === c ? null : c)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded-md border transition-colors",
                  selectedCountry === c
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-border"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {scope === "region" && uniqueRegions.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {uniqueRegions.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setSelectedRegion(selectedRegion === r ? null : r)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded-md border transition-colors",
                  selectedRegion === r
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-border"
                )}
              >
                {r}
              </button>
            ))}
          </div>
        )}

        <SponsorTickerStrip
          messages={sponsorMessages}
          className="mb-8 -mx-4 md:mx-0 rounded-lg border border-border overflow-hidden"
        />

        {topMovers.length > 0 && (
          <div className="mb-8 rounded-xl border border-accent/30 bg-accent/5 p-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-3">
              Biggest movers
            </p>
            <div className="space-y-2">
              {topMovers.map((m) => (
                <div key={m.handle} className="flex items-center justify-between text-sm">
                  <span className="text-foreground font-medium">{m.chef}</span>
                  <span className="text-emerald-400 font-bold tabular-nums">
                    ↑ {m.previousRank - m.rank} positions
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          {filtered.length > 0 ? (
            filtered.map((entry) => (
              <LeaderboardCard
                key={`${entry.handle}-${entry.rank}`}
                rank={entry.rank}
                chef={entry.chef}
                handle={entry.handle}
                country={entry.country}
                score={entry.score}
                previousRank={entry.previousRank}
                badge={entry.badge ?? null}
              />
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-border bg-card/40 px-6 py-14 text-center">
              <p className="text-sm text-muted-foreground">
                No entries for this filter. Try Global or select a different country/region.
              </p>
            </div>
          )}
        </div>

        <p className="text-metadata text-center text-muted-foreground mt-8">
          {timeScope === "week" ? "Weekly" : "Season"} standings · {season.name}
        </p>
      </div>
    </div>
  );
}
