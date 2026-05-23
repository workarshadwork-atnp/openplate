import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ChallengeCardProps {
  difficulty: "easy" | "medium" | "hard";
  title: string;
  brief: string;
  points: number;
  submissionCount: number;
  className?: string;
}

export function ChallengeCard({
  difficulty,
  title,
  brief,
  points,
  submissionCount,
  className,
}: ChallengeCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-5 card-hover flex flex-col",
        difficulty === "hard" && "border-accent/30",
        className
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <Badge variant={difficulty}>{difficulty}</Badge>
        <span className="text-xs font-bold text-muted-foreground">{points} pts</span>
      </div>

      <h3 className="text-sm font-bold text-foreground mb-2">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed flex-1">{brief}</p>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
        <span className="text-metadata">{submissionCount.toLocaleString()} entries</span>
        <button type="button" className="text-xs font-semibold text-accent hover:text-primary transition-colors">
          Compete →
        </button>
      </div>
    </div>
  );
}
