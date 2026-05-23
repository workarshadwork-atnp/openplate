import { cn } from "@/lib/utils";

interface SponsorCardProps {
  message: string;
  className?: string;
}

export function SponsorCard({ message, className }: SponsorCardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border/50 bg-muted/30 px-4 py-3 text-center",
        className
      )}
    >
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60 block mb-1">
        Sponsored
      </span>
      <p className="text-xs text-muted-foreground font-medium">{message}</p>
    </div>
  );
}
