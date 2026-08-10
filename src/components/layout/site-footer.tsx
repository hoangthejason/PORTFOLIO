import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const links = [
  { label: "GitHub", href: siteConfig.github },
  { label: "Email", href: `mailto:${siteConfig.email}` },
  { label: "CV", href: siteConfig.cv },
  { label: "RSS", href: "/rss.xml" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <p>
          Notes, systems, and small experiments toward a more precise
          understanding of machine intelligence.
        </p>
        <nav aria-label="Footer navigation">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {link.label}
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      </div>
      <div className="site-footer__meta">
        <span>Last updated {siteConfig.lastUpdated}</span>
        <span>{siteConfig.version}</span>
        <span>Ho Chi Minh City · UTC+7</span>
      </div>
    </footer>
  );
}
