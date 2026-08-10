import type { ReactNode } from "react";

export function Algorithm({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mdx-algorithm" aria-label={`Algorithm: ${title}`}>
      <div className="mdx-algorithm-heading">
        <span>Algorithm</span>
        <strong>{title}</strong>
      </div>
      <div className="mdx-algorithm-body">{children}</div>
    </section>
  );
}
