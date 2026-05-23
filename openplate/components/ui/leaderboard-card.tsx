import { cn } from "@/lib/utils";
import Link from "next/link";

interface LeaderboardCardProps {
  rank: number;
  chef: string;
  handle?: string;
  country: string;
  score: number;
  previousRank: number;
  badge: "top-10" | "rising" | null;
  className?: string;
}

export function LeaderboardCard({
  rank,
  chef,
  handle,
  country,
  score,
  previousRank,
  badge,
  className,
}: LeaderboardCardProps) {
  const movement = previousRank - rank;

  const inner = (
    <div
      className={cn(
        "flex items-center gap-4 rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:bg-muted/50",
        rank <= 3 && "border-accent/20",
        className
      )}
    >
      <div className={cn(
        "flex-shrink-0 w-8 text-center font-bold",
        rank <= 3 ? "text-lg text-primary" : "text-sm text-muted-foreground"
      )}>
        {rank}
      </div>

      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
        {chef.charAt(0)}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate">{chef}</p>
        <p className="text-metadata">{country}</p>
      </div>

      {badge && (
        <span className={cn(
          "flex-shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full hidden sm:inline-flex",
          badge === "top-10" && "bg-primary/15 text-primary",
          badge === "rising" && "bg-emerald-500/15 text-emerald-400"
        )}>
          {badge === "top-10" ? "Top 10" : "Rising"}
        </span>
      )}

      <div className="flex-shrink-0 text-right">
        <p className="text-sm font-bold text-foreground tabular-nums">{score}</p>
      </div>

      <div className="flex-shrink-0 w-10 text-right">
        {movement !== 0 ? (
          <span className={cn(
            "text-xs font-bold",
            movement > 0 ? "text-emerald-400" : "text-red-400"
          )}>
            {movement > 0 ? `▲${movement}` : `▼${Math.abs(movement)}`}
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </div>
    </div>
  );

  if (handle) {
    return <Link href={`/chef/${handle}`} className="block">{inner}</Link>;
  }
  return inner;
}
