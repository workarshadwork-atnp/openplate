"use client";

import { cn } from "@/lib/utils";
import { publicNavItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";
import { useState } from "react";

export function TopNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile, isAuthenticated, isLoading, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center">
            <span className="text-xs font-black text-primary-foreground">OP</span>
          </div>
          <span className="text-sm font-bold tracking-tight text-foreground hidden sm:block">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {publicNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-muted/50"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {isLoading ? (
            <div className="h-8 w-20 animate-pulse rounded-lg bg-muted" />
          ) : isAuthenticated ? (
            <>
              <Link
                href="/dashboard"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Dashboard
              </Link>
              <Link
                href={`/chef/${profile?.handle || "demochef"}`}
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 transition-colors hover:bg-muted/50"
              >
                <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                  {profile?.display_name?.charAt(0) || "?"}
                </div>
                <span className="text-xs font-medium text-foreground">
                  {profile?.display_name || "Chef"}
                </span>
              </Link>
              <button
                type="button"
                onClick={() => void signOut()}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/join"
                className="inline-flex items-center h-8 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
              >
                Compete
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1 p-2"
          aria-label="Toggle menu"
        >
          <span className={cn(
            "block h-0.5 w-5 bg-foreground transition-transform",
            mobileOpen && "translate-y-1.5 rotate-45"
          )} />
          <span className={cn(
            "block h-0.5 w-5 bg-foreground transition-opacity",
            mobileOpen && "opacity-0"
          )} />
          <span className={cn(
            "block h-0.5 w-5 bg-foreground transition-transform",
            mobileOpen && "-translate-y-1.5 -rotate-45"
          )} />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="flex flex-col p-4 gap-1">
            {publicNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-border flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 text-sm text-foreground font-medium hover:bg-muted/50 rounded-md transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href={`/chef/${profile?.handle || "demochef"}`}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors"
                  >
                    My Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      void signOut();
                    }}
                    className="px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors text-left"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/sign-in"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors text-center"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/join"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center h-10 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Compete
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
