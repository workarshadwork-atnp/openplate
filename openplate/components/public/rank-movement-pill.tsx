import { cn } from "@/lib/utils";

interface RankMovementPillProps {
  movement: number;
  className?: string;
}

export function RankMovementPill({ movement, className }: RankMovementPillProps) {
  if (movement === 0) {
    return (
      <span className={cn("text-xs text-muted-foreground", className)}>—</span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center text-xs font-bold",
        movement > 0 ? "text-emerald-400" : "text-red-400",
        className
      )}
    >
      {movement > 0 ? `▲${movement}` : `▼${Math.abs(movement)}`}
    </span>
  );
}
