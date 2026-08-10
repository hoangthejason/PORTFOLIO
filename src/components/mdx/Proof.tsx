import type { ReactNode } from "react";

export function Proof({ children }: { children: ReactNode }) {
  return (
    <section className="mdx-proof">
      <p className="mdx-block-label">Proof sketch</p>
      <div>{children}</div>
      <span className="mdx-proof-end" aria-label="End of proof">
        □
      </span>
    </section>
  );
}
