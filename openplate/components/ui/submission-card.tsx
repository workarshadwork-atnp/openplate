import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface SubmissionCardProps {
  id?: string;
  title: string;
  chef: string;
  country: string;
  difficulty: "easy" | "medium" | "hard";
  challengeTag: string;
  aiScore: number;
  communityScore: number;
  rank: number;
  previousRank: number;
  createdAt: string;
  className?: string;
}

export function SubmissionCard({
  id,
  title,
  chef,
  country,
  difficulty,
  challengeTag,
  aiScore,
  communityScore,
  rank,
  previousRank,
  createdAt,
  className,
}: SubmissionCardProps) {
  const movement = previousRank - rank;
  const combinedScore = Math.round(aiScore * 0.7 + communityScore * 0.3);

  const content = (
    <div
      className={cn(
        "group rounded-xl border border-border bg-card overflow-hidden card-hover",
        className
      )}
    >
      {/* Image placeholder */}
      <div className="aspect-[4/3] bg-muted relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/40">
          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div className="absolute top-2 left-2">
          <Badge variant={difficulty}>{difficulty}</Badge>
        </div>
        <div className="absolute top-2 right-2">
          <RankPill rank={rank} movement={movement} />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-sm text-foreground leading-tight line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-metadata mt-1">
            {chef} · {country}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ScorePill label="AI" score={aiScore} />
            <ScorePill label="Community" score={communityScore} />
          </div>
          <span className="text-xs font-bold text-foreground">{combinedScore}</span>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-border">
          <span className="text-metadata">{challengeTag} · {createdAt}</span>
          <span className="text-xs font-medium text-accent group-hover:text-primary transition-colors">
            {id ? "View →" : "Vote"}
          </span>
        </div>
      </div>
    </div>
  );

  if (id) {
    return <Link href={`/submission/${id}`} className="block">{content}</Link>;
  }

  return content;
}

function ScorePill({ label, score }: { label: string; score: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-metadata">{label}</span>
      <span className="text-xs font-bold text-foreground">{score}</span>
    </div>
  );
}

function RankPill({ rank, movement }: { rank: number; movement: number }) {
  return (
    <div className="flex items-center gap-1 rounded-full bg-background/80 backdrop-blur-sm px-2 py-0.5">
      <span className="text-xs font-bold text-foreground">#{rank}</span>
      {movement !== 0 && (
        <span
          className={cn(
            "text-[10px] font-bold",
            movement > 0 ? "text-emerald-400" : "text-red-400"
          )}
        >
          {movement > 0 ? `▲${movement}` : `▼${Math.abs(movement)}`}
        </span>
      )}
    </div>
  );
}
