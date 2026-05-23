import type { Season1CohortStatus } from "@/lib/cohort/types";
import { cn } from "@/lib/utils";
import { cohortSeason1Copy } from "@/data/cohort-season1";

interface CohortCapBlockProps {
  cohort: Season1CohortStatus;
  className?: string;
}

/**
 * Premium editorial cohort fill — not a SaaS-style counter.
 */
export function CohortCapBlock({ cohort, className }: CohortCapBlockProps) {
  const full = !cohort.competitorRegistrationOpen;
  const pct = Math.min(100, Math.round(cohort.fillRatio * 100));

  return (
    <div
      className={cn(
        "rounded-lg border bg-card/60 px-4 py-3 backdrop-blur-sm sm:px-5",
        full
          ? "border-accent/35 bg-gradient-to-br from-accent/[0.07] to-transparent"
          : "border-border/80",
        className,
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div className="min-w-0 space-y-1">
          <p
            className={cn(
              "font-mono text-sm tabular-nums tracking-tight text-foreground sm:text-base",
              full && "text-muted-foreground",
            )}
          >
            {cohort.claimedLabel}
          </p>
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            {full
              ? cohortSeason1Copy.fullHeadline
              : cohort.statusLine}
          </p>
          {!full && (
            <p className="text-xs text-muted-foreground/90 leading-snug max-w-prose">
              {cohortSeason1Copy.openStatus}
            </p>
          )}
          {full && (
            <p className="text-xs text-muted-foreground leading-snug max-w-prose">
              {cohortSeason1Copy.fullSubline}
            </p>
          )}
        </div>
        <div className="w-full sm:max-w-[200px] sm:flex-shrink-0">
          <div className="flex justify-between text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5">
            <span>Fill</span>
            <span className="tabular-nums">{pct}%</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full transition-[width] duration-700 ease-out",
                full
                  ? "w-full bg-muted-foreground/40"
                  : "bg-gradient-to-r from-primary/90 to-accent",
              )}
              style={{ width: full ? "100%" : `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
