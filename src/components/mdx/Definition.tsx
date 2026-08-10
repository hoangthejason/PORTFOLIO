import type { ReactNode } from "react";

export function Definition({
  term,
  children,
}: {
  term: string;
  children: ReactNode;
}) {
  return (
    <section className="mdx-definition">
      <p className="mdx-block-label">Definition</p>
      <h3>{term}</h3>
      <div>{children}</div>
    </section>
  );
}
