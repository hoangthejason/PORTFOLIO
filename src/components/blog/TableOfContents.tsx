import type { TableOfContentsItem } from "@/types/content";

interface TableOfContentsProps {
  items: TableOfContentsItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  if (items.length === 0) {
    return null;
  }

  const links = (
    <ol className="article-toc-list">
      {items.map((item) => (
        <li key={item.id} data-depth={item.level}>
          <a href={`#${item.id}`}>{item.title}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav className="article-toc article-toc-desktop" aria-label="On this page">
        <p className="article-toc-label">On this page</p>
        {links}
      </nav>
      <details className="article-toc article-toc-mobile">
        <summary>On this page · {items.length} sections</summary>
        <nav aria-label="On this page, mobile">{links}</nav>
      </details>
    </>
  );
}
