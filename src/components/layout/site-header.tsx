"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { cx } from "@/lib/utils";

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-mark" href="/" aria-label={`${siteConfig.name}, home`}>
          <span className="site-mark__glyph" aria-hidden="true">
            H
          </span>
          <span className="site-mark__name">{siteConfig.name}</span>
        </Link>

        <div className="site-status" aria-label={`Current status: ${siteConfig.status}`}>
          <span className="site-status__dot" aria-hidden="true" />
          <span>{siteConfig.status}</span>
        </div>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {siteConfig.navigation.map((item, index) => {
            const active = isCurrent(pathname, item.href);
            return (
              <Link
                key={item.href}
                className={cx("nav-link", active && "nav-link--active")}
                href={item.href}
                aria-current={active ? "page" : undefined}
              >
                <span className="nav-link__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          className="mobile-nav-trigger"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={cx("mobile-nav", open && "mobile-nav--open")}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        {siteConfig.navigation.map((item, index) => {
          const active = isCurrent(pathname, item.href);
          return (
            <Link
              key={item.href}
              className={cx("mobile-nav__link", active && "mobile-nav__link--active")}
              href={item.href}
              tabIndex={open ? 0 : -1}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
