import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { SubmissionCard } from "@/components/ui/submission-card";
import { SectionHeader } from "@/components/global/section-header";
import { RankMovementPill } from "@/components/public/rank-movement-pill";
import { CommunityScoreForm } from "@/components/public/community-score-form";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  getSubmissionById,
  mockSubmissions,
  type MockSubmission,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type RealSubmissionRow = {
  id: string;
  title: string;
  concept: string | null;
  ingredients: string[] | null;
  substitutions: string | null;
  intended: string | null;
  changed: string | null;
  plating_description: string | null;
  ai_score: number | null;
  community_score: number | null;
  final_score: number | null;
  rank: number | null;
  previous_rank: number | null;
  status: string;
  created_at: string;
  profiles: {
    display_name: string;
    handle: string;
    country: string;
    region: string;
  } | null;
  challenge_briefs: {
    difficulty: string;
    title: string;
    week_id: string;
  } | null;
};

function mapRealToMock(row: RealSubmissionRow): MockSubmission {
  const prof = row.profiles;
  const brief = row.challenge_briefs;
  return {
    id: row.id,
    title: row.title,
    chef: prof?.display_name ?? "Unknown Chef",
    handle: prof?.handle ?? "",
    country: prof?.country ?? "",
    region: prof?.region ?? "",
    difficulty: (brief?.difficulty ?? "easy") as "easy" | "medium" | "hard",
    challengeTag: brief?.title ?? "",
    aiScore: row.ai_score ?? 0,
    communityScore: row.community_score ?? 0,
    rank: row.rank ?? 0,
    previousRank: row.previous_rank ?? 0,
    imageUrl: "/placeholder-dish.jpg",
    createdAt: row.created_at,
    concept: row.concept ?? undefined,
    ingredients: row.ingredients ?? undefined,
    substitutions: row.substitutions || undefined,
    intended: row.intended || undefined,
    changed: row.changed || undefined,
    platingDescription: row.plating_description || undefined,
  };
}

function combinedScore(ai: number, community: number) {
  return Math.round(ai * 0.7 + community * 0.3);
}

function PlaceholderImageIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("w-16 h-16 md:w-20 md:h-20", className)}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  );
}

export default async function SubmissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let submission: MockSubmission | undefined;
  let related: MockSubmission[] = [];

  try {
    const supabase = await createServerSupabaseClient();
    const { data: realSub } = await supabase
      .from("submissions")
      .select(
        `
    id, title, concept, ingredients, substitutions, intended, changed, plating_description,
    ai_score, community_score, final_score, rank, previous_rank, status, created_at,
    profiles!submissions_user_id_fkey(display_name, handle, country, region),
    challenge_briefs!submissions_challenge_id_fkey(difficulty, title, week_id)
  `,
      )
      .eq("id", id)
      .neq("status", "draft")
      .maybeSingle();

    if (realSub) {
      const row = realSub as unknown as RealSubmissionRow;
      submission = mapRealToMock(row);
      const brief = row.challenge_briefs;

      if (brief?.week_id && brief?.difficulty) {
        const { data: briefRows } = await supabase
          .from("challenge_briefs")
          .select("id")
          .eq("week_id", brief.week_id)
          .eq("difficulty", brief.difficulty as "easy" | "medium" | "hard");

        const challengeIds =
          (briefRows as { id: string }[] | null)?.map((b) => b.id) ?? [];

        if (challengeIds.length > 0) {
          const { data: relatedRows } = await supabase
            .from("submissions")
            .select(
              `
            id, title, concept, ingredients, substitutions, intended, changed, plating_description,
            ai_score, community_score, final_score, rank, previous_rank, status, created_at,
            profiles!submissions_user_id_fkey(display_name, handle, country, region),
            challenge_briefs!submissions_challenge_id_fkey(difficulty, title, week_id)
          `,
            )
            .in("challenge_id", challengeIds)
            .neq("id", id)
            .neq("status", "draft")
            .limit(3);

          if (relatedRows && relatedRows.length > 0) {
            related = relatedRows.map((r) =>
              mapRealToMock(r as unknown as RealSubmissionRow),
            );
          }
        }
      }
    }
  } catch {
    // fall back to mock below
  }

  if (!submission) {
    submission = getSubmissionById(id);
  }

  if (related.length === 0 && submission) {
    related = mockSubmissions
      .filter(
        (s) =>
          s.id !== submission!.id && s.difficulty === submission!.difficulty,
      )
      .slice(0, 3);
  }

  if (!submission) {
    return (
      <div className="bg-background min-h-screen flex flex-col items-center justify-center px-4 py-16">
        <div className="max-w-md text-center space-y-4 rounded-xl border border-border bg-card p-8">
          <h1 className="text-section-header text-foreground">
            Submission not found
          </h1>
          <p className="text-sm text-muted-foreground">
            This plate isn&apos;t in the preview dataset, or the link may be
            outdated.
          </p>
          <Link
            href="/feed"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Back to feed
          </Link>
        </div>
      </div>
    );
  }

  const movement = submission.previousRank - submission.rank;
  const combined = combinedScore(submission.aiScore, submission.communityScore);

  return (
    <div className="bg-background min-h-screen pb-16">
      <div className="border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 py-4">
          <Link
            href="/feed"
            className="text-xs font-medium text-muted-foreground hover:text-accent transition-colors inline-flex items-center gap-1"
          >
            ← Back to feed
          </Link>
        </div>
      </div>

      {/* Full-width hero */}
      <div className="w-full border-b border-border bg-muted/30">
        <div className="relative aspect-[16/9] max-h-[min(70vh,720px)] mx-auto max-w-7xl flex items-center justify-center bg-muted overflow-hidden">
          <div className="absolute inset-0 animate-shimmer opacity-25 pointer-events-none" />
          <div className="relative flex flex-col items-center gap-3 text-muted-foreground/50">
            <PlaceholderImageIcon />
            <span className="text-metadata uppercase tracking-widest">
              Hero plate · preview
            </span>
          </div>
        </div>
      </div>

      {/* Narrow content column */}
      <div className="mx-auto max-w-3xl px-4 lg:px-8 py-8 lg:py-10 space-y-10">
        <header className="space-y-4">
          <h1 className="text-event-header text-foreground">{submission.title}</h1>

          <div className="rounded-xl border border-border bg-card p-4 md:p-5">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-foreground">
                  {submission.chef}
                </p>
                <Link
                  href={`/chef/${submission.handle}`}
                  className="text-sm font-medium text-accent hover:text-primary transition-colors"
                >
                  @{submission.handle}
                </Link>
                <p className="text-metadata mt-2 text-muted-foreground">
                  {submission.country}
                  {submission.region ? ` · ${submission.region}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant={submission.difficulty}>{submission.difficulty}</Badge>
                <Badge variant="outline">{submission.challengeTag}</Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-lg border border-border bg-card px-3 py-3">
              <p className="text-label text-muted-foreground">AI score</p>
              <p className="text-metric-number text-foreground">
                {submission.aiScore}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card px-3 py-3">
              <p className="text-label text-muted-foreground">Community</p>
              <p className="text-metric-number text-foreground">
                {submission.communityScore}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card px-3 py-3">
              <p className="text-label text-muted-foreground">Combined</p>
              <p className="text-metric-number text-primary">{combined}</p>
            </div>
            <div className="rounded-lg border border-border bg-card px-3 py-3">
              <p className="text-label text-muted-foreground">Rank</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="text-metric-number text-foreground">
                  #{submission.rank}
                </span>
                <RankMovementPill movement={movement} className="translate-y-0.5" />
              </div>
            </div>
          </div>
        </header>

        <section>
          <h2 className="text-section-header text-foreground mb-2">Concept</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {submission.concept ??
              "No written concept for this preview entry — explore scores, ingredients, and plating notes below."}
          </p>
        </section>

        <section>
          <h2 className="text-section-header text-foreground mb-3">
            Ingredients
          </h2>
          {submission.ingredients && submission.ingredients.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {submission.ingredients.map((ing) => (
                <Badge key={ing} variant="default" className="font-normal">
                  {ing}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Ingredient list not included in this preview entry.
            </p>
          )}
        </section>

        {submission.substitutions && (
          <section>
            <h2 className="text-section-header text-foreground mb-2">
              Substitutions
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {submission.substitutions}
            </p>
          </section>
        )}

        {submission.intended && (
          <section>
            <h2 className="text-section-header text-foreground mb-2">
              What was intended
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {submission.intended}
            </p>
          </section>
        )}

        {submission.changed && (
          <section>
            <h2 className="text-section-header text-foreground mb-2">
              What changed
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {submission.changed}
            </p>
          </section>
        )}

        {submission.platingDescription && (
          <section>
            <h2 className="text-section-header text-foreground mb-2">
              Plating
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {submission.platingDescription}
            </p>
          </section>
        )}

        <section>
          <h2 className="text-section-header text-foreground mb-3">
            Process gallery
          </h2>
          <div className="grid grid-cols-3 gap-2 md:gap-3">
            {(["Prep", "Process", "Final"] as const).map((label) => (
              <div
                key={label}
                className="aspect-[4/3] rounded-lg border border-border bg-muted flex flex-col items-center justify-center gap-1 text-muted-foreground/40"
              >
                <PlaceholderImageIcon className="w-8 h-8 md:w-10 md:h-10" />
                <span className="text-[10px] uppercase tracking-wider text-metadata">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <CommunityScoreForm submissionId={submission.id} />
      </div>

      {/* Related — full width */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8 pt-4 border-t border-border">
        <SectionHeader
          title="More from this challenge"
          subtitle={`Same difficulty (${submission.difficulty}) — explore nearby plates`}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {related.length > 0 ? (
            related.map((sub) => (
              <SubmissionCard
                key={sub.id}
                id={sub.id}
                title={sub.title}
                chef={sub.chef}
                country={sub.country}
                difficulty={sub.difficulty}
                challengeTag={sub.challengeTag}
                aiScore={sub.aiScore}
                communityScore={sub.communityScore}
                rank={sub.rank}
                previousRank={sub.previousRank}
                createdAt={sub.createdAt}
              />
            ))
          ) : (
            <p className="text-sm text-muted-foreground col-span-full">
              No related submissions in the preview set.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
