export const siteConfig = {
  name: "Hoàng",
  shortName: "H.",
  title: "Hoàng — AI, mathematics, and systems",
  description:
    "A computer science portfolio and technical notebook about artificial intelligence, natural language processing, mathematical foundations, and experiments from first principles.",
  url: "https://2teachis2learn.io.vn",
  locale: "en_US",
  email: "minhhoang2712006@gmail.com",
  github: "https://github.com/hoangthejason/PORTFOLIO",
  cv: "/cv",
  status: "Building biomedical NLP systems",
  version: "v0.2.0",
  lastUpdated: "2026-08-10",
  navigation: [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/blog", label: "Blog" },
    { href: "/lab", label: "Lab" },
    { href: "/about", label: "About" },
    { href: "/now", label: "Now" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
