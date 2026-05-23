import { getActiveSeason, getFeedSubmissions, mockSponsorMessages } from "@/lib/data";
import { FeedClient } from "./feed-client";

export default async function FeedPage() {
  const [season, submissions] = await Promise.all([
    getActiveSeason(),
    getFeedSubmissions(50),
  ]);

  return (
    <FeedClient
      season={season}
      submissions={submissions}
      sponsorMessages={mockSponsorMessages}
    />
  );
}
