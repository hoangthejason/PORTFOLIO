import type { ReactNode } from "react";

interface FigureProps {
  children: ReactNode;
  caption: ReactNode;
  number?: number | string;
}

export function Figure({ children, caption, number }: FigureProps) {
  return (
    <figure className="mdx-figure">
      <div className="mdx-figure-content">{children}</div>
      <figcaption>
        <span>{number ? `Figure ${number}.` : "Figure."}</span> {caption}
      </figcaption>
    </figure>
  );
}
