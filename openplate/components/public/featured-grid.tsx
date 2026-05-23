import { cn } from "@/lib/utils";
import { MetricCard } from "@/components/ui/metric-card";

interface FeaturedGridProps {
  totalChefs: number;
  totalSubmissions: number;
  countriesRepresented: number;
  weekTitle: string;
  topChef: string;
  topCountry: string;
  className?: string;
}

export function FeaturedGrid({
  totalChefs,
  totalSubmissions,
  countriesRepresented,
  weekTitle,
  topChef,
  topCountry,
  className,
}: FeaturedGridProps) {
  return (
    <div className={cn("grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4", className)}>
      <MetricCard
        label="Active Chefs"
        value={totalChefs.toLocaleString()}
        trend={{ value: 142, label: "this week" }}
      />
      <MetricCard
        label="Submissions"
        value={totalSubmissions.toLocaleString()}
        trend={{ value: 891, label: "this week" }}
      />
      <MetricCard
        label="Countries"
        value={countriesRepresented}
      />

      {/* Featured highlight card */}
      <div className="rounded-xl border border-accent/20 bg-card p-5 flex flex-col justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-accent font-semibold mb-1">
            This Week
          </p>
          <p className="text-sm font-bold text-foreground leading-tight">
            {weekTitle}
          </p>
        </div>
        <div className="mt-3 pt-3 border-t border-border">
          <p className="text-metadata">
            #1 {topChef} · {topCountry}
          </p>
        </div>
      </div>
    </div>
  );
}
