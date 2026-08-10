import type { ReactNode } from "react";

export function References({
  children,
  title = "References",
}: {
  children: ReactNode;
  title?: string;
}) {
  return (
    <section className="mdx-references" aria-label={title}>
      <h3>{title}</h3>
      <div>{children}</div>
    </section>
  );
}
