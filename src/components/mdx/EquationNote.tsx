import type { ReactNode } from "react";

export function EquationNote({
  children,
  label = "Reading the equation",
}: {
  children: ReactNode;
  label?: string;
}) {
  return (
    <aside className="mdx-equation-note">
      <p className="mdx-block-label">{label}</p>
      <div>{children}</div>
    </aside>
  );
}
