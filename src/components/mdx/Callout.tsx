import type { ReactNode } from "react";

interface CalloutProps {
  children: ReactNode;
  title?: string;
  tone?: "note" | "insight" | "warning";
}

export function Callout({ children, title, tone = "note" }: CalloutProps) {
  const defaultTitle = tone === "warning" ? "Watch carefully" : tone === "insight" ? "Key idea" : "Note";

  return (
    <aside className="mdx-callout" data-tone={tone} role="note">
      <p className="mdx-block-label">{title ?? defaultTitle}</p>
      <div>{children}</div>
    </aside>
  );
}
