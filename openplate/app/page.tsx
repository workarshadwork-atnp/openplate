import { TopNav } from "@/components/global/top-nav";
import { Footer } from "@/components/global/footer";
import { HeroStrip } from "@/components/public/hero-strip";
import { FeaturedGrid } from "@/components/public/featured-grid";
import { SponsorTickerStrip } from "@/components/global/sponsor-ticker-strip";
import { SectionHeader } from "@/components/global/section-header";
import { SubmissionCard } from "@/components/ui/submission-card";
import { LeaderboardCard } from "@/components/ui/leaderboard-card";
import { ChallengeCard } from "@/components/ui/challenge-card";
import { SpotlightCard } from "@/components/public/spotlight-card";
import {
  getActiveSeason,
  getWeekChallenges,
  getFeedSubmissions,
  getLeaderboardData,
  mockSponsorMessages,
} from "@/lib/data";
import { mockSpotlightChefs } from "@/lib/mock-data";
import { getSeason1CohortStatus } from "@/lib/cohort/get-season1-cohort-status";

export default async function HomePage() {
  const [season, cohort] = await Promise.all([
    getActiveSeason(),
    getSeason1CohortStatus(),
  ]);
  const challenges = await getWeekChallenges(season.weekId);
  const submissions = await getFeedSubmissions(6);
  const leaderboard = await getLeaderboardData(season.weekId, "global", "", 10);

  return (
    <>
      <TopNav />

      <main className="flex-1">
        {/* 1. Hero / Live Season Strip */}
        <HeroStrip
          seasonName={season.name}
          weekNumber={season.currentWeek}
          totalWeeks={season.totalWeeks}
          weekTitle={season.weekTitle}
          weekTheme={season.weekTheme}
          deadlineISO={season.deadlineISO}
          cohort={cohort}
        />

        {/* 2. Featured Live Grid */}
        <section className="mx-auto max-w-7xl px-4 lg:px-8 py-8 lg:py-12">
          <SectionHeader
            title="Live Competition"
            subtitle="Real-time activity across the global field"
          />
          <FeaturedGrid
            totalChefs={season.totalChefs}
            totalSubmissions={season.totalSubmissions}
            countriesRepresented={season.countriesRepresented}
            weekTitle={season.weekTitle}
            topChef={leaderboard[0]?.chef ?? "—"}
            topCountry={leaderboard[0]?.country ?? "—"}
          />
        </section>

        {/* 3. Sponsor Ticker Strip */}
        <SponsorTickerStrip messages={mockSponsorMessages} />

        {/* 4. Live Feed Preview */}
        <section className="mx-auto max-w-7xl px-4 lg:px-8 py-8 lg:py-12">
          <SectionHeader
            title="Live Feed"
            subtitle="Latest entries from competitors worldwide"
            href="/feed"
            linkText="See what's next"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {submissions.slice(0, 6).map((sub) => (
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
        </section>

        {/* 5. Sponsor Ticker Strip */}
        <SponsorTickerStrip messages={[...mockSponsorMessages].reverse()} />

        {/* 6. Leaderboard Preview */}
        <section className="mx-auto max-w-7xl px-4 lg:px-8 py-8 lg:py-12">
          <SectionHeader
            title="Global Leaderboard"
            subtitle="Top ranked competitors this season"
            href="/leaderboard"
          />
          <div className="space-y-2">
            {leaderboard.slice(0, 10).map((entry) => (
              <LeaderboardCard
                key={entry.rank}
                rank={entry.rank}
                chef={entry.chef}
                handle={entry.handle}
                country={entry.country}
                score={entry.score}
                previousRank={entry.previousRank}
                badge={entry.badge ?? null}
              />
            ))}
          </div>
        </section>

        {/* 7. Weekly Challenge Preview */}
        <section className="mx-auto max-w-7xl px-4 lg:px-8 py-8 lg:py-12">
          <SectionHeader
            title="This Week's Challenge"
            subtitle={`Week ${season.currentWeek} — ${season.weekTitle}`}
            href="/challenge"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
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
        </section>

        {/* 8. Sponsor Ticker Strip */}
        <SponsorTickerStrip messages={mockSponsorMessages} />

        {/* 9. Chef Spotlight / Rising Chefs */}
        <section className="mx-auto max-w-7xl px-4 lg:px-8 py-8 lg:py-12">
          <SectionHeader
            title="Competitor Spotlight"
            subtitle="Top movers, rising talent, and comeback stories"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {mockSpotlightChefs.map((chef) => (
              <SpotlightCard
                key={chef.handle}
                name={chef.name}
                country={chef.country}
                rank={chef.rank}
                weeklyGain={chef.weeklyGain}
                tag={chef.tag}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
