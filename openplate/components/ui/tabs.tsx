"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

interface TabsProps {
  tabs: { id: string; label: string }[];
  defaultTab?: string;
  onTabChange?: (tabId: string) => void;
  variant?: "pill" | "underline";
  className?: string;
}

export function Tabs({
  tabs,
  defaultTab,
  onTabChange,
  variant = "pill",
  className,
}: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab ?? tabs[0]?.id);

  if (variant === "underline") {
    return (
      <div
        className={cn(
          "flex gap-1 overflow-x-auto scrollbar-none -mx-4 px-4 md:mx-0 md:px-0",
          className
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveTab(tab.id);
              onTabChange?.(tab.id);
            }}
            className={cn(
              "flex-shrink-0 px-3 py-2 text-sm font-medium transition-colors border-b-2 whitespace-nowrap",
              activeTab === tab.id
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex gap-1 rounded-lg bg-muted/50 p-1 overflow-x-auto scrollbar-none -mx-4 px-4 md:mx-0 md:px-0 md:rounded-lg md:bg-muted/50 md:p-1",
        className
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => {
            setActiveTab(tab.id);
            onTabChange?.(tab.id);
          }}
          className={cn(
            "flex-shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap",
            activeTab === tab.id
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
