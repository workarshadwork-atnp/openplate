import Link from "next/link";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  href?: string;
  linkText?: string;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  href,
  linkText = "View all",
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex items-end justify-between gap-4 mb-6", className)}>
      <div>
        <h2 className="text-section-header text-foreground">{title}</h2>
        {subtitle && (
          <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className={cn(
            "flex-shrink-0 inline-flex items-center rounded-lg border border-accent/40 bg-card/90 px-3.5 py-2 text-xs font-semibold text-foreground shadow-[0_0_20px_-10px_rgba(232,135,42,0.45)] ring-1 ring-accent/20",
            "transition-all hover:border-accent/70 hover:bg-muted/50 hover:text-primary hover:shadow-[0_0_28px_-8px_rgba(232,135,42,0.55)]",
          )}
        >
          {linkText}
          <span className="ml-1.5 opacity-80" aria-hidden>
            →
          </span>
        </Link>
      )}
    </div>
  );
}
