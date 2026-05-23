"use client";

import { cn } from "@/lib/utils";

interface SponsorTickerStripProps {
  messages: string[];
  className?: string;
}

export function SponsorTickerStrip({ messages, className }: SponsorTickerStripProps) {
  const doubled = [...messages, ...messages];

  return (
    <div className={cn("relative overflow-hidden border-y border-border/50 bg-muted/20 py-2.5", className)}>
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex-shrink-0 text-[10px] uppercase tracking-widest text-muted-foreground/50 font-medium">
            Sponsored
          </span>
          <div className="flex-1 overflow-hidden">
            <div className="animate-ticker flex items-center gap-8 whitespace-nowrap">
              {doubled.map((msg, i) => (
                <span key={i} className="text-xs text-muted-foreground font-medium flex items-center gap-3">
                  <span className="text-border">·</span>
                  {msg}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
