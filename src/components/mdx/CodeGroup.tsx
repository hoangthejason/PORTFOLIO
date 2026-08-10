import type { ReactNode } from "react";

export function CodeGroup({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <section className="mdx-code-group" aria-label={label ?? "Code example"}>
      {label ? <p className="mdx-block-label">{label}</p> : null}
      <div>{children}</div>
    </section>
  );
}
