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
        <div>
          <span>Have a question, idea, or hard problem?</span>
          <p>Let&apos;s make something <em>intelligent.</em></p>
          <a className="footer-email" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email} <span aria-hidden="true">↗</span>
          </a>
        </div>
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
        <span>© 2026 HOÀNG</span>
        <span>DESIGNED AS A LIVING RESEARCH RECORD</span>
        <span>HO CHI MINH CITY · UTC+7</span>
      </div>
    </footer>
  );
}
