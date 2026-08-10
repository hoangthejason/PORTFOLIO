import type { Metadata } from "next";
import Link from "next/link";

import styles from "./cv.module.css";
import { getAllBlogPostSummaries } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import { getAllProjects } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = createMetadata({
  title: "CV",
  description:
    "A public study record for Hoàng: current work, technical writing, and a forthcoming verified achievements section.",
  path: "/cv",
});

export default function CvPage() {
  const projects = getAllProjects();
  const articles = getAllBlogPostSummaries().slice(0, 4);

  return (
    <div className={styles.cvPage}>
      <header className={styles.hero}>
        <div className={styles.heroIndex}>
          <span>CV–01</span>
          <span>PUBLIC STUDY RECORD</span>
        </div>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Computer Science · artificial intelligence</p>
          <h1>Curriculum vitae, in motion.</h1>
          <p>
            I’m {siteConfig.name}, a Computer Science student building a public
            record of the systems, questions, and technical notes that shape my
            work in AI.
          </p>
        </div>
        <dl className={styles.contact}>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd>
              <a href={siteConfig.github} target="_blank" rel="noreferrer">
                hoangthejason/PORTFOLIO <span aria-hidden="true">↗</span>
              </a>
            </dd>
          </div>
        </dl>
      </header>

      <section className={styles.section} aria-labelledby="work-heading">
        <header className={styles.sectionHeader}>
          <span>01</span>
          <div>
            <p>Current work</p>
            <h2 id="work-heading">Projects under active examination</h2>
          </div>
        </header>
        <ol className={styles.projectList}>
          {projects.map((project) => (
            <li key={project.slug}>
              <span>{project.index}</span>
              <div>
                <p>{project.status}</p>
                <h3>
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p>{project.summary}</p>
              </div>
              <Link href={`/projects/${project.slug}`} aria-label={`Open ${project.title}`}>
                ↗
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="writing-heading">
        <header className={styles.sectionHeader}>
          <span>02</span>
          <div>
            <p>Technical writing</p>
            <h2 id="writing-heading">Notes that accompany the work</h2>
          </div>
        </header>
        <ol className={styles.writingList}>
          {articles.map((article) => (
            <li key={article.slug}>
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <Link href={`/blog/${article.slug}`}>{article.title}</Link>
              <span>{article.readingTime.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.achievementNote} aria-labelledby="achievements-heading">
        <div>
          <span>03 / ACHIEVEMENTS</span>
          <h2 id="achievements-heading">Verified records will be added here.</h2>
        </div>
        <p>
          This section is intentionally empty until each academic award,
          competition result, or credential can be added with its date, issuing
          organization, and supporting evidence.
        </p>
      </section>
    </div>
  );
}
