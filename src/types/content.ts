export interface ReadingTime {
  words: number;
  minutes: number;
  text: string;
}

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: 2 | 3 | 4;
}

export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  series?: string;
  category: string;
  question: string;
  draft: boolean;
  featured: boolean;
}

export interface BlogPostSummary extends BlogFrontmatter {
  slug: string;
  readingTime: ReadingTime;
  tableOfContents: TableOfContentsItem[];
}

export interface BlogPost extends BlogPostSummary {
  content: string;
}

export interface ArticleNeighbors {
  previous?: BlogPostSummary;
  next?: BlogPostSummary;
}

export interface ReferenceItem {
  label: string;
  href?: string;
  detail?: string;
}
