import type { ReactNode } from "react";

export function Theorem({
  title = "Theorem",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className="mdx-theorem">
      <p className="mdx-block-label">{title}</p>
      <div>{children}</div>
    </section>
  );
}
