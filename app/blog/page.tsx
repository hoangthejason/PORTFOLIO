import type { Metadata } from "next";

import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { getAllBlogPostSummaries, getAllBlogTags } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Technical writing",
  description:
    "Notes on structured prediction, biomedical language systems, retrieval, video understanding, and algorithms built from first principles.",
  alternates: {
    canonical: absoluteUrl("/blog"),
  },
  openGraph: {
    title: `Technical writing · ${siteConfig.name}`,
    description:
      "A technical notebook about machine learning systems and their mathematical foundations.",
    type: "website",
    url: absoluteUrl("/blog"),
    images: [absoluteUrl("/og.png")],
  },
  twitter: {
    card: "summary_large_image",
    images: [absoluteUrl("/og.png")],
  },
};

interface BlogPageProps {
  searchParams: Promise<{ tag?: string | string[] }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const posts = getAllBlogPostSummaries();
  const tags = getAllBlogTags();
  const requestedTag = Array.isArray(params.tag) ? params.tag[0] : params.tag;

  return (
    <div className="blog-page">
      <header className="blog-index-header">
        <div>
          <p className="section-kicker">
            Technical writing <span aria-hidden="true">/</span> Research notebook
          </p>
          <h1>Ideas become clearer when they survive an explanation.</h1>
        </div>
        <p className="blog-index-introduction">
          Derivations, implementation notes, and field reports from building AI
          systems—written close enough to the code that the inconvenient details
          remain visible.
        </p>
      </header>

      <BlogExplorer posts={posts} tags={tags} initialTag={requestedTag} />
    </div>
  );
}
