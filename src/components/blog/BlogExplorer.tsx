"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import type { BlogPostSummary } from "@/types/content";

interface BlogExplorerProps {
  posts: BlogPostSummary[];
  tags: string[];
  initialTag?: string;
}

const dateFormatter = new Intl.DateTimeFormat("en", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function BlogExplorer({ posts, tags, initialTag }: BlogExplorerProps) {
  const explorerRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(
    initialTag && tags.includes(initialTag) ? initialTag : null,
  );

  useEffect(() => {
    explorerRef.current?.setAttribute("data-client-ready", "true");
  }, []);

  const filteredPosts = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return posts.filter((post) => {
      const matchesTag = activeTag === null || post.tags.includes(activeTag);
      const searchable = [
        post.title,
        post.description,
        post.question,
        post.category,
        post.series ?? "",
        ...post.tags,
      ]
        .join(" ")
        .toLocaleLowerCase();
      return matchesTag && (!needle || searchable.includes(needle));
    });
  }, [activeTag, posts, query]);

  const leadPost =
    filteredPosts.find((post) => post.featured) ?? filteredPosts[0];
  const indexedPosts = filteredPosts.filter((post) => post.slug !== leadPost?.slug);

  return (
    <div ref={explorerRef} className="blog-explorer" data-client-ready="false">
      <div className="blog-controls" aria-label="Article search and filters">
        <label className="blog-search">
          <span>Search the notebook</span>
          <span className="blog-search-field">
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
              <path d="m16.2 16.2 4 4" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="CRFs, retrieval, video…"
              autoComplete="off"
            />
          </span>
        </label>

        <div className="blog-tag-filter" role="group" aria-label="Filter by tag">
          <button
            type="button"
            aria-pressed={activeTag === null}
            onClick={() => setActiveTag(null)}
          >
            All
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={activeTag === tag}
              onClick={() => setActiveTag((current) => (current === tag ? null : tag))}
            >
              {tag}
            </button>
          ))}
        </div>

        <p className="blog-result-count" aria-live="polite" aria-atomic="true">
          {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
          {activeTag ? ` tagged ${activeTag}` : ""}
        </p>
      </div>

      {leadPost ? (
        <div className="blog-results">
          <article className="blog-lead-article">
            <div className="blog-lead-index" aria-hidden="true">
              {leadPost.featured ? "Featured" : "Result"} / 01
            </div>
            <div className="blog-lead-copy">
              <ArticleMeta post={leadPost} />
              <h2>
                <Link href={`/blog/${leadPost.slug}`}>{leadPost.title}</Link>
              </h2>
              <p className="blog-article-question">{leadPost.question}</p>
              <p>{leadPost.description}</p>
              <Link className="blog-read-link" href={`/blog/${leadPost.slug}`}>
                Read article <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>

          {indexedPosts.length > 0 ? (
            <ol className="blog-publication-index" aria-label="Technical articles">
              {indexedPosts.map((post, index) => (
                <li key={post.slug}>
                  <article className="blog-index-entry">
                    <span className="blog-entry-number" aria-hidden="true">
                      {String(index + 2).padStart(2, "0")}
                    </span>
                    <div className="blog-entry-main">
                      <ArticleMeta post={post} />
                      <h2>
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <p>{post.question}</p>
                    </div>
                    <span className="blog-entry-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </article>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : (
        <div className="blog-empty-state" role="status">
          <p>No articles match this search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTag(null);
            }}
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}

function ArticleMeta({ post }: { post: BlogPostSummary }) {
  return (
    <div className="blog-entry-meta">
      <span>{post.category}</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span>{post.readingTime.text}</span>
    </div>
  );
}

function formatDate(date: string): string {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}
