import Link from "next/link";

import type { Project } from "@/content/projects";

import { ProjectArchitecture } from "./ProjectArchitecture";
import styles from "./projects.module.css";

type ProjectIndexProps = {
  projects: Project[];
};

function StatusLine({ project }: { project: Project }) {
  return (
    <div className={styles.statusLine}>
      <span className={styles.statusMarker} aria-hidden="true" />
      <span>{project.statusNote}</span>
      <time dateTime={project.updated}>Updated {project.updated}</time>
    </div>
  );
}

function TechnologyLine({ technologies }: { technologies: string[] }) {
  return (
    <ul className={styles.technologyLine} aria-label="Technologies">
      {technologies.map((technology) => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  );
}

export function ProjectIndex({ projects }: ProjectIndexProps) {
  const [featured, video, laboratory] = projects;

  return (
    <div className={styles.projectHierarchy}>
      <article className={styles.featuredProject}>
        <header className={styles.projectHeading}>
          <div className={styles.projectIndexRow}>
            <span>{featured.index}</span>
            <span>Primary investigation</span>
          </div>
          <h2>
            <Link href={`/projects/${featured.slug}`}>{featured.title}</Link>
          </h2>
          <p className={styles.projectSummary}>{featured.summary}</p>
          <StatusLine project={featured} />
        </header>
        <ProjectArchitecture project={featured} compact />
        <div className={styles.featuredQuestion}>
          <span>Research question</span>
          <p>{featured.researchQuestion}</p>
        </div>
        <div className={styles.projectIndexFooter}>
          <TechnologyLine technologies={featured.technologies.slice(0, 6)} />
          <Link className={styles.textLink} href={`/projects/${featured.slug}`}>
            Open system case study <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </article>

      <div className={styles.projectSequenceRule} aria-hidden="true">
        <span>02</span>
        <i />
        <span>Temporal systems</span>
      </div>

      <article className={styles.secondaryProject}>
        <header className={styles.projectHeading}>
          <div className={styles.projectIndexRow}>
            <span>{video.index}</span>
            <span>Experimental pipeline</span>
          </div>
          <h2>
            <Link href={`/projects/${video.slug}`}>{video.title}</Link>
          </h2>
          <p className={styles.projectSummary}>{video.summary}</p>
          <StatusLine project={video} />
          <TechnologyLine technologies={video.technologies} />
          <Link className={styles.textLink} href={`/projects/${video.slug}`}>
            Inspect the temporal pipeline <span aria-hidden="true">↗</span>
          </Link>
        </header>
        <ProjectArchitecture project={video} compact />
      </article>

      <article className={styles.logProject}>
        <div className={styles.logRail} aria-hidden="true">
          <span>{laboratory.index}</span>
          <i />
          <span>OPEN LOG</span>
        </div>
        <div className={styles.logProjectBody}>
          <div className={styles.projectIndexRow}>
            <span>Learning system</span>
            <time dateTime={laboratory.updated}>{laboratory.updated}</time>
          </div>
          <h2>
            <Link href={`/projects/${laboratory.slug}`}>{laboratory.title}</Link>
          </h2>
          <p className={styles.projectSummary}>{laboratory.summary}</p>
          <blockquote>{laboratory.researchQuestion}</blockquote>
          <div className={styles.logSteps} aria-label="Current learning loop">
            {laboratory.architecture.map((stage) => (
              <span key={stage.index}>
                {stage.index} / {stage.title}
              </span>
            ))}
          </div>
          <div className={styles.projectIndexFooter}>
            <StatusLine project={laboratory} />
            <Link className={styles.textLink} href={`/projects/${laboratory.slug}`}>
              Read the working log <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
