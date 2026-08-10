import Link from "next/link";

import type { ArticleNeighbors } from "@/types/content";

export function ArticleNavigation({ previous, next }: ArticleNeighbors) {
  if (!previous && !next) {
    return null;
  }

  return (
    <nav className="article-pagination" aria-label="Article pagination">
      {previous ? (
        <Link className="article-pagination-link is-previous" href={`/blog/${previous.slug}`}>
          <span>Previous article</span>
          <strong>{previous.title}</strong>
        </Link>
      ) : (
        <span className="article-pagination-spacer" aria-hidden="true" />
      )}
      {next ? (
        <Link className="article-pagination-link is-next" href={`/blog/${next.slug}`}>
          <span>Next article</span>
          <strong>{next.title}</strong>
        </Link>
      ) : (
        <span className="article-pagination-spacer" aria-hidden="true" />
      )}
    </nav>
  );
}
