import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { MetricCard } from "@/components/ui/metric-card";
import { SubmissionCard } from "@/components/ui/submission-card";
import { SectionHeader } from "@/components/global/section-header";
import { RankMovementPill } from "@/components/public/rank-movement-pill";
import { getProfileByHandle } from "@/lib/actions/profile";
import { getChefProfile } from "@/lib/mock-profile";
import { mockLeaderboard, mockSeason, mockSubmissions } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default async function ChefProfilePage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle: rawHandle } = await params;
  const handle = rawHandle.trim().toLowerCase();

  const realProfile = await getProfileByHandle(handle);
  const mockProf = getChefProfile(handle);

  if (!realProfile && !mockProf) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto flex max-w-lg flex-col items-center justify-center px-4 py-24 text-center">
          <p className="text-metadata text-muted-foreground">
            OpenPlate · Competitor registry
          </p>
          <h1 className="text-event-header text-foreground mt-4">
            Chef not found
          </h1>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
            We couldn&apos;t match that handle to a Season 1 competitor. Handles
            are case-insensitive and must match a registered profile.
          </p>
          <Link
            href="/leaderboard"
            className="mt-8 text-sm font-medium text-accent hover:text-primary transition-colors"
          >
            ← Back to leaderboard
          </Link>
        </div>
      </div>
    );
  }

  const profile = {
    displayName: realProfile?.display_name ?? mockProf?.displayName ?? "",
    handle: realProfile?.handle ?? mockProf?.handle ?? handle,
    country: realProfile?.country ?? mockProf?.country ?? "",
    region: realProfile?.region ?? mockProf?.region ?? "",
    bio: realProfile?.bio ?? mockProf?.bio ?? "",
    instagramHandle: realProfile?.instagram_handle ?? mockProf?.instagramHandle ?? "",
    isVerified: realProfile?.is_verified ?? mockProf?.isVerified ?? false,
    seasonScore: mockProf?.seasonScore ?? 0,
    globalRank: mockProf?.globalRank ?? 0,
    previousRank: mockProf?.previousRank ?? 0,
    weeklyStreak: mockProf?.weeklyStreak ?? 0,
    consistencyRate: mockProf?.consistencyRate ?? 0,
  };

  const leaderboardRow = mockLeaderboard.find((e) => e.handle === profile.handle);
  const rank = leaderboardRow?.rank ?? profile.globalRank;
  const previousRank = leaderboardRow?.previousRank ?? profile.previousRank;
  const rankMovement = previousRank - rank;

  const chefSubmissions = mockSubmissions.filter((s) => s.handle === profile.handle);

  const initial = profile.displayName.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className="min-h-screen bg-background">
      {/* Full-width hero */}
      <header className="relative w-full overflow-hidden border-b border-border">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(232,135,42,0.12),transparent_55%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-muted/40 via-background/80 to-background"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary/[0.06] via-transparent to-accent/[0.04]"
          aria-hidden
        />

        <div className="relative mx-auto max-w-5xl px-4 py-10 md:py-14 lg:px-6">
          <p className="text-metadata text-muted-foreground">
            {mockSeason.name} · Week {mockSeason.currentWeek} of{" "}
            {mockSeason.totalWeeks}
          </p>

          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-start md:gap-10">
            <div
              className={cn(
                "flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-2 border-border bg-muted",
                "text-4xl font-bold tracking-tight text-primary md:h-36 md:w-36 md:text-5xl"
              )}
              aria-hidden
            >
              {initial}
            </div>

            <div className="min-w-0 flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-2 gap-y-2">
                <h1 className="text-event-header text-foreground">
                  {profile.displayName}
                </h1>
                {profile.isVerified && (
                  <Badge variant="accent" className="uppercase tracking-wide">
                    Verified
                  </Badge>
                )}
              </div>

              <p className="text-lg font-medium text-muted-foreground">
                @{profile.handle}
              </p>

              <p className="text-label text-muted-foreground">
                {profile.country}
                <span className="text-border mx-2">·</span>
                {profile.region}
              </p>

              <div>
                <span className="text-label text-accent">
                  Season 1 Competitor
                </span>
              </div>

              {profile.instagramHandle ? (
                <a
                  href={`https://instagram.com/${profile.instagramHandle.replace(/^@/, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex text-sm font-medium text-accent hover:text-primary transition-colors"
                >
                  Instagram @{profile.instagramHandle.replace(/^@/, "")} ↗
                </a>
              ) : null}

              <p className="text-sm text-foreground/90 leading-relaxed max-w-2xl border-l-2 border-accent/40 pl-4">
                {profile.bio}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Centered content */}
      <div className="mx-auto max-w-5xl px-4 py-10 lg:px-6 lg:py-12">
        <section aria-labelledby="chef-stats-heading">
          <h2 id="chef-stats-heading" className="sr-only">
            Competition statistics
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            <MetricCard label="Season score" value={profile.seasonScore} />
            <MetricCard
              label="Global rank"
              value={`#${rank}`}
              trend={{
                value: rankMovement,
                label: "vs last period",
              }}
            />
            <MetricCard
              label="Weekly streak"
              value={`${profile.weeklyStreak} wk`}
            />
            <MetricCard
              label="Consistency rate"
              value={`${profile.consistencyRate}%`}
            />
          </div>
        </section>

        <section className="mt-12" aria-label="Recent submissions">
          <SectionHeader
            title="Recent submissions"
            subtitle="Official plates entered for the current season"
          />
          {chefSubmissions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card/40 px-6 py-14 text-center">
              <p className="text-section-header text-foreground">
                No submissions yet
              </p>
              <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto leading-relaxed">
                This competitor hasn&apos;t posted a plate to the public feed.
                Check back as the season progresses.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {chefSubmissions.map((s) => (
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
        </section>

        <section
          className="mt-12 rounded-xl border border-border bg-card p-5 sm:p-6"
          aria-labelledby="ranking-context-heading"
        >
          <h2
            id="ranking-context-heading"
            className="text-section-header text-foreground"
          >
            Leaderboard position
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Season standings among {mockSeason.totalChefs.toLocaleString()}{" "}
            registered competitors worldwide.
          </p>
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <div>
                <p className="text-label text-muted-foreground">Current rank</p>
                <p className="text-metric-number text-foreground">#{rank}</p>
              </div>
              <div>
                <p className="text-label text-muted-foreground">Previous</p>
                <p className="text-metric-number text-muted-foreground">
                  #{previousRank}
                </p>
              </div>
              <div>
                <p className="text-label text-muted-foreground">Movement</p>
                <p className="mt-1 flex items-center gap-2">
                  <RankMovementPill movement={rankMovement} />
                  <span className="text-metadata text-muted-foreground">
                    {rankMovement === 0
                      ? "Holding position"
                      : rankMovement > 0
                        ? "Climbed in the field"
                        : "Slipped in the field"}
                  </span>
                </p>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/50 px-4 py-3 sm:text-right">
              <p className="text-label text-muted-foreground">Season total</p>
              <p className="text-metric-number text-primary">
                {leaderboardRow?.score ?? profile.seasonScore}
              </p>
              <p className="text-metadata text-muted-foreground mt-0.5">points</p>
            </div>
          </div>
        </section>

        <div className="mt-12 pb-8 border-t border-border pt-8">
          <Link
            href="/leaderboard"
            className="text-sm font-medium text-accent hover:text-primary transition-colors"
          >
            ← Back to leaderboard
          </Link>
        </div>
      </div>
    </div>
  );
}
