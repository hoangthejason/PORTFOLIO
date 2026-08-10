import {
  createElement,
  isValidElement,
  type AnchorHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
  type TableHTMLAttributes,
} from "react";

import { CopyCodeButton } from "@/components/blog/CopyCodeButton";
import { CopyHeadingLink } from "@/components/blog/CopyHeadingLink";
import { Algorithm } from "@/components/mdx/Algorithm";
import { Callout } from "@/components/mdx/Callout";
import { CodeGroup } from "@/components/mdx/CodeGroup";
import { Definition } from "@/components/mdx/Definition";
import { EquationNote } from "@/components/mdx/EquationNote";
import { Figure } from "@/components/mdx/Figure";
import { Metric } from "@/components/mdx/Metric";
import { Proof } from "@/components/mdx/Proof";
import { References } from "@/components/mdx/References";
import { Theorem } from "@/components/mdx/Theorem";

export const mdxComponents = {
  Callout,
  Figure,
  EquationNote,
  Definition,
  Theorem,
  Proof,
  Algorithm,
  CodeGroup,
  Metric,
  References,
  h2: createArticleHeading(2),
  h3: createArticleHeading(3),
  h4: createArticleHeading(4),
  a: ArticleLink,
  pre: CodeBlock,
  table: ResponsiveTable,
};

function createArticleHeading(level: 2 | 3 | 4) {
  return function ArticleHeading({
    children,
    id,
    className,
    ...props
  }: HTMLAttributes<HTMLHeadingElement>) {
    const headingId = id ?? fallbackSlug(nodeText(children));
    return createElement(
      `h${level}`,
      {
        ...props,
        id: headingId,
        className: joinClasses("article-section-heading", className),
      },
      children,
      createElement(CopyHeadingLink, { id: headingId, key: "copy-link" }),
    );
  };
}

function ArticleLink({
  href,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const external = typeof href === "string" && /^https?:\/\//u.test(href);
  return (
    <a
      href={href}
      {...props}
      rel={external ? "noreferrer" : props.rel}
      data-external={external ? "" : undefined}
    >
      {children}
      {external ? <span className="external-link-mark" aria-hidden="true"> ↗</span> : null}
    </a>
  );
}

function CodeBlock({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLPreElement>) {
  const code = nodeText(children).replace(/\n$/u, "");
  return (
    <div className="article-code-shell">
      {code ? <CopyCodeButton code={code} /> : null}
      <pre className={joinClasses("article-code-block", className)} tabIndex={0} {...props}>
        {children}
      </pre>
    </div>
  );
}

function ResponsiveTable({
  children,
  className,
  ...props
}: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="article-table-scroll" tabIndex={0}>
      <table className={className} {...props}>
        {children}
      </table>
    </div>
  );
}

function nodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(nodeText).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return nodeText(node.props.children);
  }
  return "";
}

function fallbackSlug(value: string): string {
  return (
    value
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/gu, "")
      .toLocaleLowerCase()
      .replace(/&/gu, " and ")
      .replace(/[’']/gu, "")
      .replace(/[^a-z0-9]+/gu, "-")
      .replace(/^-+|-+$/gu, "") || "section"
  );
}

function joinClasses(...values: Array<string | undefined>): string {
  return values.filter(Boolean).join(" ");
}

export {
  Algorithm,
  Callout,
  CodeGroup,
  Definition,
  EquationNote,
  Figure,
  Metric,
  Proof,
  References,
  Theorem,
};
