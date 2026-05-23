"use client";

import { cn } from "@/lib/utils";
import { CTAButton } from "@/components/global/cta-button";
import { useEffect, useState } from "react";
import { CohortCapBlock } from "@/components/public/cohort-cap-block";
import type { Season1CohortStatus } from "@/lib/cohort/types";

interface HeroStripProps {
  seasonName: string;
  weekNumber: number;
  totalWeeks: number;
  weekTitle: string;
  weekTheme: string;
  deadlineISO: string;
  cohort?: Season1CohortStatus | null;
  className?: string;
}

export function HeroStrip({
  seasonName,
  weekNumber,
  totalWeeks,
  weekTitle,
  weekTheme,
  deadlineISO,
  cohort,
  className,
}: HeroStripProps) {
  const { days, hours, minutes, seconds } = useCountdown(deadlineISO);

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-border bg-gradient-to-br from-background via-card to-background",
        className
      )}
    >
      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,116,44,0.08)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(232,135,42,0.05)_0%,_transparent_50%)]" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8 py-10 lg:py-16">
        {cohort ? (
          <div className="mb-6 lg:mb-8">
            <CohortCapBlock cohort={cohort} />
          </div>
        ) : null}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          {/* Left: season and challenge info */}
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                LIVE
              </span>
              <span className="text-sm text-muted-foreground">
                {seasonName} · Week {weekNumber} of {totalWeeks}
              </span>
            </div>

            <h1 className="text-event-header text-foreground">
              {weekTitle}
            </h1>

            <p className="text-sm text-muted-foreground max-w-lg leading-relaxed">
              {weekTheme}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <CTAButton href="/join" size="lg" variant="primary">
                Join Season 1
              </CTAButton>
              <CTAButton href="/challenge" size="lg" variant="outlineGlow">
                See This Week&apos;s Brief
              </CTAButton>
            </div>
          </div>

          {/* Right: countdown */}
          <div className="flex-shrink-0">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3 lg:text-right">
              Submission deadline
            </p>
            <div className="flex items-center gap-3">
              <CountdownUnit value={days} label="Days" />
              <Separator />
              <CountdownUnit value={hours} label="Hours" />
              <Separator />
              <CountdownUnit value={minutes} label="Min" />
              <Separator />
              <CountdownUnit value={seconds} label="Sec" />
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-8 lg:mt-12">
          <div className="flex items-center justify-between text-metadata mb-2">
            <span>Season progress</span>
            <span>Week {weekNumber} / {totalWeeks}</span>
          </div>
          <div className="h-1 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary/80 to-accent transition-all duration-500"
              style={{ width: `${(weekNumber / totalWeeks) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <p className="text-metric-number text-foreground min-w-[3rem]">
        {String(value).padStart(2, "0")}
      </p>
      <p className="text-[10px] text-muted-foreground mt-0.5">{label}</p>
    </div>
  );
}

function Separator() {
  return <span className="text-lg text-muted-foreground/30 font-light">:</span>;
}

function useCountdown(targetISO: string) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const diff = Math.max(0, new Date(targetISO).getTime() - now);
  const totalSeconds = Math.floor(diff / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}
