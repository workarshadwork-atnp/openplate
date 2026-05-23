import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  variant?: "card" | "row" | "hero";
  className?: string;
}

export function LoadingSkeleton({ variant = "card", className }: LoadingSkeletonProps) {
  if (variant === "hero") {
    return <div className={cn("animate-shimmer rounded-xl h-48 lg:h-64", className)} />;
  }
  if (variant === "row") {
    return <div className={cn("animate-shimmer rounded-lg h-14", className)} />;
  }
  return <div className={cn("animate-shimmer rounded-xl h-64", className)} />;
}
