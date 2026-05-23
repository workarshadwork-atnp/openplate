import { cn } from "@/lib/utils";

interface SubmissionDetailPanelProps {
  className?: string;
}

export function SubmissionDetailPanel({ className }: SubmissionDetailPanelProps) {
  return (
    <div className={cn("rounded-xl border border-border bg-card p-6", className)}>
      <p className="text-muted-foreground text-sm">Submission detail panel — Phase 2</p>
    </div>
  );
}
