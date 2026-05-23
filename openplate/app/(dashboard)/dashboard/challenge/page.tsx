"use client";

import { ChallengeCard } from "@/components/ui/challenge-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  mockSeason,
  mockChallenges,
  mockConstraint,
} from "@/lib/mock-data";

export default function DashboardChallengePage() {
  return (
    <div className="p-4 lg:p-8 max-w-4xl space-y-8">
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h1 className="text-section-header text-foreground">
            Week {mockSeason.currentWeek}: {mockSeason.weekTitle}
          </h1>
          <Badge variant="accent">LIVE</Badge>
        </div>
        <p className="text-sm text-muted-foreground">{mockSeason.weekTheme}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {mockChallenges.map((ch) => (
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

      {mockConstraint && (
        <div className="rounded-xl border border-accent/25 bg-accent/5 p-5">
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2">
            Weekly constraint
          </p>
          <p className="text-sm text-foreground leading-relaxed">
            {mockConstraint}
          </p>
        </div>
      )}

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-sm font-bold text-foreground mb-4">
          Your Entry Status
        </h2>
        <p className="text-xs text-muted-foreground mb-4">
          All three tiers are mandatory. Missing a dish scores zero for that tier.
        </p>
        <div className="space-y-3">
          {mockChallenges.map((ch) => (
            <div
              key={ch.id}
              className="flex items-center justify-between py-2 border-b border-border last:border-0 gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Badge variant={ch.difficulty}>{ch.difficulty}</Badge>
                <span className="text-sm text-foreground truncate">
                  {ch.title}
                </span>
              </div>
              <span className="text-xs text-muted-foreground flex-shrink-0">
                Not submitted
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Button>Submit Entry</Button>
        </div>
      </div>
    </div>
  );
}
