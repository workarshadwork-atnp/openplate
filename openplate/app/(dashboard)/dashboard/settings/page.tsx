"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Toggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "relative inline-flex h-6 w-10 flex-shrink-0 rounded-full transition-colors",
        enabled ? "bg-primary" : "bg-muted"
      )}
      aria-pressed={enabled}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 rounded-full bg-foreground transition-transform mt-1",
          enabled ? "translate-x-5 ml-0" : "translate-x-1"
        )}
      />
    </button>
  );
}

export default function DashboardSettingsPage() {
  const { user, profile, signOut } = useAuth();
  const [notifications, setNotifications] = useState({
    weekly: true,
    scores: true,
    leaderboard: false,
  });
  const [privacy, setPrivacy] = useState({
    profilePublic: true,
    showScores: true,
    showCountry: false,
  });

  return (
    <div className="p-4 lg:p-8 max-w-2xl space-y-6">
      <div>
        <h1 className="text-section-header text-foreground mb-1">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your account preferences
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-sm font-bold text-foreground mb-4">Account</h2>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Email</span>
            <span className="text-foreground text-right">{user?.email ?? profile?.email ?? "—"}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Username</span>
            <span className="text-foreground">@{profile?.handle || "—"}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Member since</span>
            <span className="text-foreground">Season 1</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-sm font-bold text-foreground mb-4">Notifications</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-foreground">Weekly challenge alerts</p>
              <p className="text-metadata">
                Get notified when new challenges drop
              </p>
            </div>
            <Toggle
              enabled={notifications.weekly}
              onToggle={() =>
                setNotifications((p) => ({ ...p, weekly: !p.weekly }))
              }
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-foreground">Score updates</p>
              <p className="text-metadata">
                Get notified when your scores are published
              </p>
            </div>
            <Toggle
              enabled={notifications.scores}
              onToggle={() =>
                setNotifications((p) => ({ ...p, scores: !p.scores }))
              }
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-foreground">Leaderboard movement</p>
              <p className="text-metadata">Get notified of rank changes</p>
            </div>
            <Toggle
              enabled={notifications.leaderboard}
              onToggle={() =>
                setNotifications((p) => ({
                  ...p,
                  leaderboard: !p.leaderboard,
                }))
              }
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-sm font-bold text-foreground mb-4">Privacy</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-foreground">Public profile</p>
              <p className="text-metadata">
                Allow others to view your chef profile
              </p>
            </div>
            <Toggle
              enabled={privacy.profilePublic}
              onToggle={() =>
                setPrivacy((p) => ({ ...p, profilePublic: !p.profilePublic }))
              }
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-foreground">Show scores on profile</p>
              <p className="text-metadata">
                Display competition scores publicly
              </p>
            </div>
            <Toggle
              enabled={privacy.showScores}
              onToggle={() =>
                setPrivacy((p) => ({ ...p, showScores: !p.showScores }))
              }
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-foreground">Show country</p>
              <p className="text-metadata">
                Display your country on the leaderboard
              </p>
            </div>
            <Toggle
              enabled={privacy.showCountry}
              onToggle={() =>
                setPrivacy((p) => ({ ...p, showCountry: !p.showCountry }))
              }
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-destructive/30 bg-card p-6 space-y-5">
        <h2 className="text-sm font-bold text-foreground mb-4">Danger Zone</h2>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-border">
          <div>
            <p className="text-sm text-foreground">Sign out</p>
            <p className="text-metadata">Sign out of your account</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => void signOut()}>
            Sign out
          </Button>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm text-foreground">Delete account</p>
            <p className="text-metadata">
              Permanently remove your profile and submissions (coming soon)
            </p>
          </div>
          <Button variant="outline" size="sm" disabled>
            Delete account
          </Button>
        </div>
      </div>
    </div>
  );
}
