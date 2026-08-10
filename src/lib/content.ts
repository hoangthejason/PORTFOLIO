import matter from "gray-matter";

import { blogContent } from "@/generated/blog-content";
import { calculateReadingTime } from "@/lib/reading-time";
import type {
  ArticleNeighbors,
  BlogFrontmatter,
  BlogPost,
  BlogPostSummary,
  TableOfContentsItem,
} from "@/types/content";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/u;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;
let cachedPosts: BlogPost[] | undefined;

type FrontmatterRecord = Record<string, unknown>;

export function getAllBlogPosts(options: { includeDrafts?: boolean } = {}): BlogPost[] {
  const posts = loadBlogPosts();
  return (
    options.includeDrafts ? posts : posts.filter((post) => !post.draft)
  ).slice();
}

export function getAllBlogPostSummaries(
  options: { includeDrafts?: boolean } = {},
): BlogPostSummary[] {
  return getAllBlogPosts(options).map(({ content, ...summary }) => {
    void content;
    return summary;
  });
}

export function getBlogPost(slug: string): BlogPost | undefined {
  if (!SLUG_PATTERN.test(slug)) {
    return undefined;
  }
  return getAllBlogPosts().find((post) => post.slug === slug);
}

export const getPostBySlug = getBlogPost;

export function getFeaturedBlogPosts(limit?: number): BlogPostSummary[] {
  const featured = getAllBlogPostSummaries().filter((post) => post.featured);
  return typeof limit === "number" ? featured.slice(0, limit) : featured;
}

export function getAllBlogTags(): string[] {
  const tags = new Set(getAllBlogPostSummaries().flatMap((post) => post.tags));
  return [...tags].sort((a, b) => a.localeCompare(b));
}

export function getAdjacentPosts(slug: string): ArticleNeighbors {
  const posts = getAllBlogPostSummaries();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index < 0) {
    return {};
  }

  return {
    // The index is newest-first: "previous" moves backward in publication time.
    previous: posts[index + 1],
    next: posts[index - 1],
  };
}

export function getRelatedPosts(slug: string, limit = 3): BlogPostSummary[] {
  const posts = getAllBlogPostSummaries();
  const current = posts.find((post) => post.slug === slug);
  if (!current) {
    return [];
  }

  const currentTags = new Set(current.tags.map((tag) => tag.toLocaleLowerCase()));
  return posts
    .filter((post) => post.slug !== slug)
    .map((post) => {
      const sharedTags = post.tags.filter((tag) =>
        currentTags.has(tag.toLocaleLowerCase()),
      ).length;
      const sameCategory = post.category === current.category ? 1 : 0;
      const sameSeries = current.series && post.series === current.series ? 1 : 0;
      return { post, score: sharedTags * 3 + sameSeries * 2 + sameCategory };
    })
    .sort((a, b) => b.score - a.score || comparePosts(a.post, b.post))
    .slice(0, Math.max(0, limit))
    .map(({ post }) => post);
}

export function extractTableOfContents(markdown: string): TableOfContentsItem[] {
  const headings: TableOfContentsItem[] = [];
  const slugCounts = new Map<string, number>();
  let fence: "`" | "~" | undefined;

  for (const line of markdown.split(/\r?\n/u)) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/u);
    if (fenceMatch) {
      const marker = fenceMatch[1][0] as "`" | "~";
      if (!fence) {
        fence = marker;
      } else if (fence === marker) {
        fence = undefined;
      }
      continue;
    }
    if (fence) {
      continue;
    }

    const match = line.match(/^(#{2,4})\s+(.+?)\s*#*\s*$/u);
    if (!match) {
      continue;
    }

    const title = plainHeadingText(match[2]);
    const id = uniqueSlug(title, slugCounts);
    headings.push({
      id,
      title,
      level: match[1].length as 2 | 3 | 4,
    });
  }

  return headings;
}

export function slugifyHeading(value: string): string {
  return (
    value
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/gu, "")
      .toLocaleLowerCase()
      .replace(/&/gu, " and ")
      .replace(/[’']/gu, "")
      .replace(/[^a-z0-9]+/gu, "-")
      .replace(/^-+|-+$/gu, "") || "section"
  );
}

/**
 * A tiny rehype plugin keeps heading IDs and the separately generated TOC on
 * exactly the same slugging rules, without adding another runtime dependency.
 */
export function rehypeHeadingIds() {
  return (tree: HastNode) => {
    const slugCounts = new Map<string, number>();

    visitHast(tree, (node) => {
      if (!node.tagName || !/^h[2-4]$/u.test(node.tagName)) {
        return;
      }
      node.properties ??= {};
      if (typeof node.properties.id !== "string") {
        node.properties.id = uniqueSlug(hastText(node), slugCounts);
      }
    });
  };
}

function parseBlogSource(filePath: string, source: string): BlogPost {
  const parsed = matter(source);
  const fallbackSlug =
    filePath
      .split("/")
      .at(-1)
      ?.replace(/\.mdx?$/u, "") ?? "";
  const frontmatter = validateFrontmatter(parsed.data as FrontmatterRecord, filePath);
  const requestedSlug =
    typeof parsed.data.slug === "string" ? parsed.data.slug.trim() : fallbackSlug;

  if (!SLUG_PATTERN.test(requestedSlug)) {
    throw new Error(
      `Invalid blog slug "${requestedSlug}" in ${filePath}; use lowercase kebab-case`,
    );
  }

  return {
    ...frontmatter,
    slug: requestedSlug,
    readingTime: calculateReadingTime(parsed.content),
    tableOfContents: extractTableOfContents(parsed.content),
    content: parsed.content,
  };
}

function loadBlogPosts(): BlogPost[] {
  if (cachedPosts) {
    return cachedPosts;
  }

  const posts = Object.entries(blogContent)
    .map(([filePath, source]) => parseBlogSource(filePath, source))
    .sort(comparePosts);
  const slugs = new Set<string>();

  for (const post of posts) {
    if (slugs.has(post.slug)) {
      throw new Error(`Duplicate blog slug "${post.slug}" in src/content/blog`);
    }
    slugs.add(post.slug);
  }

  cachedPosts = posts;
  return cachedPosts;
}

function validateFrontmatter(data: FrontmatterRecord, filePath: string): BlogFrontmatter {
  const title = requiredString(data, "title", filePath);
  const description = requiredString(data, "description", filePath);
  const date = validDate(requiredString(data, "date", filePath), "date", filePath);
  const updated =
    data.updated === undefined
      ? undefined
      : validDate(requiredString(data, "updated", filePath), "updated", filePath);

  if (
    !Array.isArray(data.tags) ||
    data.tags.length === 0 ||
    data.tags.some((tag) => typeof tag !== "string" || tag.trim().length === 0)
  ) {
    throw new Error(`Frontmatter "tags" must be a non-empty string array in ${filePath}`);
  }

  if (data.draft !== undefined && typeof data.draft !== "boolean") {
    throw new Error(`Frontmatter "draft" must be a boolean in ${filePath}`);
  }
  if (data.featured !== undefined && typeof data.featured !== "boolean") {
    throw new Error(`Frontmatter "featured" must be a boolean in ${filePath}`);
  }

  const tags = data.tags.map((tag) => (tag as string).trim());
  return {
    title,
    description,
    date,
    updated,
    tags,
    series: optionalString(data.series, "series", filePath),
    category: optionalString(data.category, "category", filePath) ?? tags[0],
    question:
      optionalString(data.question, "question", filePath) ?? description,
    draft: data.draft ?? false,
    featured: data.featured ?? false,
  };
}

function requiredString(
  data: FrontmatterRecord,
  key: string,
  filePath: string,
): string {
  const value = data[key];
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`Missing or invalid frontmatter "${key}" in ${filePath}`);
  }
  return value.trim();
}

function optionalString(
  value: unknown,
  key: string,
  filePath: string,
): string | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`Frontmatter "${key}" must be a non-empty string in ${filePath}`);
  }
  return value.trim();
}

function validDate(value: string, key: string, filePath: string): string {
  const parsed = new Date(`${value}T00:00:00Z`);
  if (
    !DATE_PATTERN.test(value) ||
    Number.isNaN(parsed.valueOf()) ||
    parsed.toISOString().slice(0, 10) !== value
  ) {
    throw new Error(
      `Frontmatter "${key}" must be an ISO date (YYYY-MM-DD) in ${filePath}`,
    );
  }
  return value;
}

function comparePosts(a: BlogPostSummary, b: BlogPostSummary): number {
  return b.date.localeCompare(a.date) || a.title.localeCompare(b.title);
}

function plainHeadingText(value: string): string {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/gu, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/gu, "$1")
    .replace(/`([^`]+)`/gu, "$1")
    .replace(/[*_~]/gu, "")
    .replace(/<[^>]+>/gu, "")
    .replace(/&amp;/gu, "&")
    .replace(/&lt;/gu, "<")
    .replace(/&gt;/gu, ">")
    .trim();
}

function uniqueSlug(value: string, counts: Map<string, number>): string {
  const base = slugifyHeading(value);
  const count = counts.get(base) ?? 0;
  counts.set(base, count + 1);
  return count === 0 ? base : `${base}-${count + 1}`;
}

interface HastNode {
  type?: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

function visitHast(node: HastNode, visitor: (node: HastNode) => void): void {
  visitor(node);
  node.children?.forEach((child) => visitHast(child, visitor));
}

function hastText(node: HastNode): string {
  if (typeof node.value === "string") {
    return node.value;
  }
  return node.children?.map(hastText).join("") ?? "";
}
