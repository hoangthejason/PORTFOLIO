export const siteConfig = {
  name: "Hoàng",
  shortName: "H.",
  title: "Hoàng — AI researcher and engineer",
  description:
    "The portfolio of Hoàng, a Computer Science student building AI systems across biomedical NLP, information retrieval, video understanding, and mathematical foundations.",
  url: "https://2teachis2learn.io.vn",
  locale: "en_US",
  email: "minhhoang2712006@gmail.com",
  github: "https://github.com/hoangthejason/PORTFOLIO",
  cv: "/cv",
  status: "Building biomedical NLP systems",
  version: "v0.2.0",
  lastUpdated: "2026-08-10",
  navigation: [
    { href: "/projects", label: "Work" },
    { href: "/blog", label: "Notes" },
    { href: "/lab", label: "Lab" },
    { href: "/about", label: "About" },
    { href: "/now", label: "Now" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
