import Link from "next/link";
import { siteConfig } from "@/config/site";

const footerLinks = {
  platform: [
    { label: "Feed", href: "/feed" },
    { label: "Challenges", href: "/challenge" },
    { label: "Leaderboard", href: "/leaderboard" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center">
                <span className="text-xs font-black text-primary-foreground">OP</span>
              </div>
              <span className="text-sm font-bold tracking-tight text-foreground">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Platform links */}
          <div>
            <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
              Platform
            </h3>
            <ul className="space-y-2">
              {footerLinks.platform.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
              Company
            </h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Compete CTA */}
          <div>
            <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
              Enter the competition
            </h3>
            <p className="text-xs text-muted-foreground mb-3">
              For chefs, aspiring chefs, and serious cooks ready for structured competitive cooking.
            </p>
            <Link
              href="/join"
              className="inline-flex items-center h-8 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
            >
              Join Season 1
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            A global culinary competition platform
          </p>
        </div>
      </div>
    </footer>
  );
}
