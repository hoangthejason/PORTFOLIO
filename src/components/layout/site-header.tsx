"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { cx } from "@/lib/utils";

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    headerRef.current?.setAttribute("data-client-ready", "true");
  }, []);

  useEffect(() => {
    if (!open) {
      document.body.style.removeProperty("overflow");
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.removeProperty("overflow");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  }

  return (
    <header ref={headerRef} className="site-header" data-client-ready="false">
      <div className="site-header__inner">
        <Link className="site-mark" href="/" aria-label={`${siteConfig.name}, home`}>
          <strong>{siteConfig.name.toLocaleUpperCase("vi")}</strong>
          <span>AI / ML RESEARCHER</span>
        </Link>

        <div className="site-header__actions">
          <nav className="desktop-nav" aria-label="Primary navigation">
            {siteConfig.navigation.map((item) => {
              const active = isCurrent(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  className={cx("nav-link", active && "nav-link--active")}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            className="theme-toggle"
            type="button"
            aria-label="Toggle color theme"
            onClick={toggleTheme}
          >
            <Moon className="theme-toggle__moon" size={16} aria-hidden="true" />
            <Sun className="theme-toggle__sun" size={16} aria-hidden="true" />
          </button>

          <button
            className="mobile-nav-trigger"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-navigation"
          className="mobile-nav mobile-nav--open"
          aria-label="Mobile navigation"
        >
          <div className="mobile-nav__links">
            {siteConfig.navigation.map((item, index) => {
              const active = isCurrent(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  className={cx("mobile-nav__link", active && "mobile-nav__link--active")}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mobile-nav__footer">
            <span>HO CHI MINH CITY · UTC+7</span>
            <a href={`mailto:${siteConfig.email}`}>LET&apos;S TALK ↗</a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
