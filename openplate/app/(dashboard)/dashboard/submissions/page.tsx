"use client";

import { SubmissionCard } from "@/components/ui/submission-card";
import { SectionHeader } from "@/components/global/section-header";
import { Button } from "@/components/ui/button";
import { mockSubmissions } from "@/lib/mock-data";

export default function DashboardSubmissionsPage() {
  const userSubmissions = mockSubmissions.slice(0, 3);

  return (
    <div className="p-4 lg:p-8 max-w-4xl space-y-8">
      <div>
        <h1 className="text-section-header text-foreground mb-1">
          Your Entries
        </h1>
        <p className="text-sm text-muted-foreground">
          Track and review your competition entries
        </p>
      </div>

      <div className="rounded-xl border border-dashed border-border bg-card/50 p-10 text-center">
        <div className="text-muted-foreground/30 mb-4">
          <svg
            className="w-12 h-12 mx-auto"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
        </div>
        <h3 className="text-sm font-bold text-foreground mb-1">
          No entries this week
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Lock your entries before the deadline — all three tiers required
        </p>
        <Button>Submit Entry</Button>
      </div>

      <div>
        <SectionHeader
          title="Past Submissions"
          subtitle="Your previous competition entries"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {userSubmissions.map((sub) => (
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
      </div>
    </div>
  );
}
