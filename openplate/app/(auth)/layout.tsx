import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(212,116,44,0.12)_0%,transparent_55%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(232,135,42,0.04)_0%,transparent_45%)]" aria-hidden />

      <Link
        href="/"
        className="text-metadata absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground sm:left-6 sm:top-6"
      >
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to home
      </Link>

      <div className="relative z-[1] w-full max-w-md space-y-10">
        <div className="text-center">
          <Link href="/" className="group mb-4 inline-flex flex-col items-center gap-3">
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-primary/20 opacity-0 blur-md transition-opacity group-hover:opacity-100" />
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-primary shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]">
                <span className="text-sm font-black tracking-tight text-primary-foreground">OP</span>
              </div>
            </div>
            <div>
              <h2 className="text-section-header text-foreground">{siteConfig.name}</h2>
              <p className="text-label mt-1.5 text-muted-foreground">{siteConfig.tagline}</p>
            </div>
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
