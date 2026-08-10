import Link from "next/link";

import type { BlogPostSummary } from "@/types/content";

export function RelatedArticles({ posts }: { posts: BlogPostSummary[] }) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="related-articles" aria-labelledby="related-articles-title">
      <div className="related-articles-heading">
        <p>Continue the thread</p>
        <h2 id="related-articles-title">Related articles</h2>
      </div>
      <ol>
        {posts.map((post, index) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <strong>{post.title}</strong>
              <small>
                {post.category} · {post.readingTime.text}
              </small>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
