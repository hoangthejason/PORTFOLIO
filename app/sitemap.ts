import type { MetadataRoute } from "next";
import { getAllBlogPostSummaries } from "@/lib/content";
import { getAllProjects } from "@/lib/projects";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "/", priority: 1, frequency: "weekly" as const },
    { path: "/projects", priority: 0.9, frequency: "monthly" as const },
    { path: "/blog", priority: 0.9, frequency: "weekly" as const },
    { path: "/lab", priority: 0.85, frequency: "monthly" as const },
    { path: "/about", priority: 0.7, frequency: "yearly" as const },
    { path: "/now", priority: 0.75, frequency: "monthly" as const },
    { path: "/cv", priority: 0.65, frequency: "monthly" as const },
  ].map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: new Date("2026-07-28T00:00:00Z"),
    changeFrequency: route.frequency,
    priority: route.priority,
  }));

  const articles = getAllBlogPostSummaries().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(`${post.updated ?? post.date}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: post.featured ? 0.85 : 0.75,
  }));

  const projects = getAllProjects().map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    lastModified: new Date(`${project.updated}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority:
      project.slug === "clinical-entity-recognition-linking" ? 0.85 : 0.75,
  }));

  return [...staticRoutes, ...articles, ...projects];
}
