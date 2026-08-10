import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleNavigation } from "@/components/blog/ArticleNavigation";
import { RelatedArticles } from "@/components/blog/RelatedArticles";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { mdxComponents } from "@/components/mdx";
import { blogArticleComponents } from "@/generated/blog-articles";
import {
  getAdjacentPosts,
  getAllBlogPostSummaries,
  getBlogPost,
  getRelatedPosts,
} from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl } from "@/lib/utils";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogPostSummaries().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: absoluteUrl(`/blog/${post.slug}`),
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: absoluteUrl(`/blog/${post.slug}`),
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      tags: post.tags,
      images: [absoluteUrl("/og.png")],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [absoluteUrl("/og.png")],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    notFound();
  }

  const Article = blogArticleComponents[post.slug];
  if (!Article) {
    notFound();
  }

  const neighbors = getAdjacentPosts(post.slug);
  const relatedPosts = getRelatedPosts(post.slug, 3);
  const modified = post.updated ?? post.date;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: modified,
    author: {
      "@type": "Person",
      name: siteConfig.name,
    },
    keywords: post.tags.join(", "),
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  };

  return (
    <div className="article-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</gu, "\\u003c"),
        }}
      />

      <header className="article-header">
        <Link className="article-back-link" href="/blog">
          <span aria-hidden="true">←</span> Technical writing
        </Link>
        <p className="section-kicker">
          {post.series ? `${post.series} / ` : ""}
          {post.category}
        </p>
        <h1>{post.title}</h1>
        <p className="article-deck">{post.description}</p>

        <div className="article-byline">
          <span>{siteConfig.name}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated && post.updated !== post.date ? (
            <span>
              Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </span>
          ) : null}
          <span>{post.readingTime.text}</span>
          <span>{post.readingTime.words.toLocaleString("en")} words</span>
        </div>

        <ul className="article-tags" aria-label="Article tags">
          {post.tags.map((tag) => (
            <li key={tag}>
              <Link href={`/blog?tag=${encodeURIComponent(tag)}`}>{tag}</Link>
            </li>
          ))}
        </ul>

        <aside className="article-abstract" aria-label="Abstract">
          <span>Abstract</span>
          <p>{post.question}</p>
        </aside>
      </header>

      <div className="article-reading-layout">
        <aside className="article-outline-column">
          <TableOfContents items={post.tableOfContents} />
        </aside>
        <article className="technical-article-prose">
          <Article components={mdxComponents} />
        </article>
      </div>

      <footer className="article-footer">
        <RelatedArticles posts={relatedPosts} />
        <ArticleNavigation {...neighbors} />
      </footer>
    </div>
  );
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
