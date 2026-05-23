"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { updateProfile } from "@/lib/actions/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const countries = [
  "Argentina",
  "Australia",
  "Brazil",
  "Canada",
  "China",
  "Colombia",
  "France",
  "Germany",
  "India",
  "Indonesia",
  "Italy",
  "Japan",
  "Mexico",
  "Nigeria",
  "Portugal",
  "South Korea",
  "Spain",
  "Sweden",
  "UAE",
  "United Kingdom",
  "United States",
];

const regionMap: Record<string, string> = {
  Argentina: "Americas",
  Australia: "Oceania",
  Brazil: "Americas",
  Canada: "Americas",
  China: "Asia",
  Colombia: "Americas",
  France: "Europe",
  Germany: "Europe",
  India: "Asia",
  Indonesia: "Asia",
  Italy: "Europe",
  Japan: "Asia",
  Mexico: "Americas",
  Nigeria: "Africa",
  Portugal: "Europe",
  "South Korea": "Asia",
  Spain: "Europe",
  Sweden: "Europe",
  UAE: "Middle East",
  "United Kingdom": "Europe",
  "United States": "Americas",
};

export default function DashboardProfilePage() {
  const { profile, refreshProfile } = useAuth();
  const [form, setForm] = useState({
    displayName: profile?.display_name ?? "",
    country: profile?.country ?? "",
    bio: profile?.bio ?? "",
    instagramHandle: profile?.instagram_handle ?? "",
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!profile) return;
    setForm({
      displayName: profile.display_name ?? "",
      country: profile.country ?? "",
      bio: profile.bio ?? "",
      instagramHandle: profile.instagram_handle ?? "",
    });
  }, [profile]);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
    setSaveError(null);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaveError(null);
    const result = await updateProfile({
      display_name: form.displayName,
      country: form.country,
      region: regionMap[form.country] ?? profile?.region ?? "",
      bio: form.bio,
      instagram_handle: form.instagramHandle,
    });
    setSaving(false);
    if (result.error) {
      setSaveError(result.error);
      return;
    }
    await refreshProfile();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const regionLabel =
    form.country !== ""
      ? (regionMap[form.country] ?? profile?.region ?? "—")
      : (profile?.region ?? "—");

  return (
    <div className="p-4 lg:p-8 max-w-2xl">
      <h1 className="text-section-header text-foreground mb-1">Edit Profile</h1>
      <p className="text-sm text-muted-foreground mb-8">
        Update your public competition profile
      </p>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="rounded-xl border border-border bg-card p-6 space-y-5">
          <div className="flex items-center gap-4 pb-4 border-b border-border">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-xl font-bold text-muted-foreground flex-shrink-0">
              {form.displayName ? form.displayName.charAt(0).toUpperCase() : "?"}
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {form.displayName || "Your Name"}
              </p>
              <p className="text-metadata">@{profile?.handle || "..."}</p>
              <button
                type="button"
                className="text-xs text-accent hover:text-primary mt-1 transition-colors"
              >
                Change photo
              </button>
            </div>
          </div>

          <div className="border-b border-border pb-5 space-y-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Basics
            </h2>
            <Input
              id="displayName"
              label="Display Name"
              value={form.displayName}
              onChange={(e) => update("displayName", e.target.value)}
              required
            />

            <div>
              <label className="text-label text-muted-foreground mb-1.5 block">
                Username
              </label>
              <div className="flex h-10 w-full rounded-lg border border-input bg-muted/30 px-3 py-2 text-sm text-muted-foreground items-center">
                @{profile?.handle || "..."}
              </div>
              <p className="text-[10px] text-muted-foreground/50 mt-1">
                Username cannot be changed
              </p>
            </div>
          </div>

          <div className="border-b border-border pb-5 space-y-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Location
            </h2>
            <div>
              <label
                htmlFor="country"
                className="text-label text-muted-foreground mb-1.5 block"
              >
                Country
              </label>
              <select
                id="country"
                value={form.country}
                onChange={(e) => update("country", e.target.value)}
                className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
              >
                <option value="">Select country</option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-label text-muted-foreground mb-1.5 block">
                Region
              </label>
              <div className="flex h-10 w-full rounded-lg border border-border bg-muted/20 px-3 py-2 text-sm text-muted-foreground items-center">
                {regionLabel}
              </div>
              <p className="text-[10px] text-muted-foreground/50 mt-1">
                Set automatically from your country
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              About
            </h2>
            <div>
              <label
                htmlFor="bio"
                className="text-label text-muted-foreground mb-1.5 block"
              >
                Bio
              </label>
              <textarea
                id="bio"
                rows={3}
                className="flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors resize-none"
                placeholder="Your cooking story..."
                value={form.bio}
                onChange={(e) => update("bio", e.target.value)}
                maxLength={200}
              />
              <p className="text-[10px] text-muted-foreground/50 mt-1 text-right">
                {form.bio.length}/200
              </p>
            </div>

            <Input
              id="instagram"
              label="Instagram Handle (optional)"
              placeholder="@yourinstagram"
              value={form.instagramHandle}
              onChange={(e) => update("instagramHandle", e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={saving}>
              {saving ? "Saving…" : saved ? "Saved!" : "Save Changes"}
            </Button>
            {saved && (
              <span className="text-xs text-emerald-400 font-medium">
                Profile updated
              </span>
            )}
          </div>
          {saveError ? (
            <p className="text-sm text-destructive" role="alert">
              {saveError}
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
