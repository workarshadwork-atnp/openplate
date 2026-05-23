import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string | number;
  trend?: { value: number; label?: string };
  className?: string;
}

export function MetricCard({ label, value, trend, className }: MetricCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-5",
        className
      )}
    >
      <p className="text-label text-muted-foreground">{label}</p>
      <p className="text-metric-number mt-1 text-foreground">{value}</p>
      {trend && (
        <p
          className={cn(
            "mt-2 text-xs font-medium",
            trend.value > 0 ? "text-emerald-400" : trend.value < 0 ? "text-red-400" : "text-muted-foreground"
          )}
        >
          {trend.value > 0 ? "+" : ""}
          {trend.value}
          {trend.label && ` ${trend.label}`}
        </p>
      )}
    </div>
  );
}
