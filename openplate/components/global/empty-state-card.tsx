import { cn } from "@/lib/utils";

interface EmptyStateCardProps {
  message: string;
  icon?: React.ReactNode;
  className?: string;
}

export function EmptyStateCard({ message, icon, className }: EmptyStateCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-dashed border-border bg-card/50 p-10 flex flex-col items-center justify-center text-center",
        className
      )}
    >
      {icon && <div className="text-muted-foreground/40 mb-3">{icon}</div>}
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );
}
