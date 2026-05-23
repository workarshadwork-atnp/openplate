import { cn } from "@/lib/utils";
import Link from "next/link";

interface CTAButtonProps {
  href?: string;
  children: React.ReactNode;
  size?: "default" | "lg";
  /** Primary = solid + warm glow; outlineGlow = always-visible bordered CTA with accent halo */
  variant?: "primary" | "outlineGlow";
  className?: string;
}

export function CTAButton({
  href,
  children,
  size = "default",
  variant = "primary",
  className,
}: CTAButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center font-semibold transition-all duration-200",
    size === "default" && "h-10 px-5 text-sm rounded-lg",
    size === "lg" && "h-12 px-8 text-base rounded-lg",
    variant === "primary" &&
      "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_26px_-8px_rgba(212,116,44,0.55)] ring-1 ring-primary/35 hover:shadow-[0_0_32px_-6px_rgba(212,116,44,0.65)]",
    variant === "outlineGlow" &&
      "border border-accent/45 bg-card/90 text-foreground shadow-[0_0_24px_-10px_rgba(232,135,42,0.4)] ring-1 ring-accent/25 hover:bg-muted/70 hover:border-accent/60 hover:shadow-[0_0_32px_-8px_rgba(232,135,42,0.5)]",
    className,
  );

  if (href) {
    return <Link href={href} className={classes}>{children}</Link>;
  }
  return <button className={classes}>{children}</button>;
}
