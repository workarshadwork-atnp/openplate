import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  name: string;
  country: string;
  rank: number;
  weeklyGain: number;
  tag: "Top Chef" | "Rising Star" | "Biggest Mover" | "Comeback";
  className?: string;
}

export function SpotlightCard({
  name,
  country,
  rank,
  weeklyGain,
  tag,
  className,
}: SpotlightCardProps) {
  const tagColors: Record<string, string> = {
    "Top Chef": "bg-primary/15 text-primary",
    "Rising Star": "bg-emerald-500/15 text-emerald-400",
    "Biggest Mover": "bg-sky-500/15 text-sky-400",
    Comeback: "bg-violet-500/15 text-violet-400",
  };

  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-5 card-hover",
        className
      )}
    >
      {/* Avatar placeholder */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-sm font-bold text-muted-foreground flex-shrink-0">
          {name.charAt(0)}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">{name}</p>
          <p className="text-metadata">{country}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span
          className={cn(
            "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full",
            tagColors[tag] ?? "bg-muted text-muted-foreground"
          )}
        >
          {tag}
        </span>
        <div className="text-right">
          <p className="text-xs font-bold text-foreground">#{rank}</p>
          <p className="text-[10px] font-semibold text-emerald-400">
            +{weeklyGain} this week
          </p>
        </div>
      </div>
    </div>
  );
}
