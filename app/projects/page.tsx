import type { Metadata } from "next";

import { ProjectIndex } from "@/components/projects/ProjectIndex";
import styles from "@/components/projects/projects.module.css";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies in biomedical NLP, first-person video understanding, and algorithms implemented from first principles.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects · Hoàng",
    description:
      "Research systems documented through questions, constraints, architecture, negative evidence, and next experiments.",
    type: "website",
  },
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Projects · Hoàng",
    description:
      "Technical project case studies in biomedical NLP, video understanding, and algorithm learning.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
      })),
    },
  };

  return (
    <div className={styles.projectsPage}>
      <header className={styles.projectsIntroduction}>
        <div>
          <p className={styles.pageEyebrow}>Research systems · 2026</p>
          <h1>Projects, as working arguments.</h1>
        </div>
        <div className={styles.projectsIntroductionAside}>
          <p>
            Each case study starts with a question and keeps the unfinished parts visible:
            constraints, system boundaries, failed approaches, and the next experiment that could
            change the design.
          </p>
          <dl>
            <div>
              <dt>Active records</dt>
              <dd>{String(projects.length).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt>Reporting rule</dt>
              <dd>No unlabelled metrics</dd>
            </div>
          </dl>
        </div>
      </header>

      <ProjectIndex projects={projects} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
