import { getActiveSeason, getLeaderboardData, mockSponsorMessages } from "@/lib/data";
import { LeaderboardClient } from "./leaderboard-client";

export default async function LeaderboardPage() {
  const season = await getActiveSeason();
  const leaderboard = await getLeaderboardData(season.weekId);

  return (
    <LeaderboardClient
      season={season}
      initialLeaderboard={leaderboard}
      sponsorMessages={mockSponsorMessages}
    />
  );
}
