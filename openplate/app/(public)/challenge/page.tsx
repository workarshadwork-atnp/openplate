import {
  getActiveSeason,
  getWeekChallenges,
  getFeedSubmissions,
  mockSponsorMessages,
} from "@/lib/data";
import { mockConstraint, mockWhyItFeelsHard } from "@/lib/mock-data";
import { ChallengeClient } from "./challenge-client";

export default async function ChallengePage() {
  const season = await getActiveSeason();
  const challenges = await getWeekChallenges(season.weekId);
  const submissions = await getFeedSubmissions(6);
  return (
    <ChallengeClient
      season={season}
      challenges={challenges}
      submissions={submissions}
      sponsorMessages={mockSponsorMessages}
      constraintText={mockConstraint}
      whyItFeelsHard={mockWhyItFeelsHard}
    />
  );
}
