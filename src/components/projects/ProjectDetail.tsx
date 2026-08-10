import Link from "next/link";

import type { Project } from "@/content/projects";

import { ProjectArchitecture } from "./ProjectArchitecture";
import styles from "./projects.module.css";

type ProjectDetailProps = {
  project: Project;
  previous?: Project;
  next?: Project;
};

export function ProjectDetail({ project, previous, next }: ProjectDetailProps) {
  return (
    <article className={styles.projectCaseStudy}>
      <header className={styles.caseStudyHeader}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/projects">Projects</Link>
          <span aria-hidden="true">/</span>
          <span>{project.index}</span>
        </nav>
        <div className={styles.caseStudyTitleRow}>
          <div>
            <p className={styles.caseStudyEyebrow}>{project.statusNote}</p>
            <h1>{project.title}</h1>
          </div>
          <dl className={styles.caseStudyDates}>
            <div>
              <dt>Started</dt>
              <dd>{project.started}</dd>
            </div>
            <div>
              <dt>Last revised</dt>
              <dd>
                <time dateTime={project.updated}>{project.updated}</time>
              </dd>
            </div>
          </dl>
        </div>
        <p className={styles.caseStudySummary}>{project.summary}</p>
        <ul className={styles.caseStudyTechnology} aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </header>

      <section className={styles.researchQuestion} aria-labelledby="research-question">
        <span className={styles.sectionNumber}>RQ</span>
        <div>
          <h2 id="research-question">Research question</h2>
          <p>{project.researchQuestion}</p>
        </div>
      </section>

      <section className={styles.caseStudySection} aria-labelledby="system-architecture">
        <header className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>01</span>
          <div>
            <p>From input to inspectable output</p>
            <h2 id="system-architecture">System architecture</h2>
          </div>
        </header>
        <ProjectArchitecture project={project} />
        <ol className={styles.stageLedger}>
          {project.architecture.map((stage) => (
            <li key={stage.index}>
              <span>{stage.index}</span>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
              {stage.input && stage.output ? (
                <dl>
                  <div>
                    <dt>in</dt>
                    <dd>{stage.input}</dd>
                  </div>
                  <div>
                    <dt>out</dt>
                    <dd>{stage.output}</dd>
                  </div>
                </dl>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <div className={styles.caseStudySplit}>
        <section className={styles.caseStudySection} aria-labelledby="operating-constraints">
          <header className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>02</span>
            <div>
              <p>What the design must respect</p>
              <h2 id="operating-constraints">Operating constraints</h2>
            </div>
          </header>
          <ol className={styles.constraintList}>
            {project.constraints.map((constraint, index) => (
              <li key={constraint}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{constraint}</p>
              </li>
            ))}
          </ol>
        </section>

        <aside className={styles.methodNote} aria-labelledby="method-note">
          <p className={styles.figureKicker}>Method note</p>
          <h2 id="method-note">Evidence before polish</h2>
          <p>
            The page separates measurements from intentions. Empty metric fields remain visibly
            labelled until an evaluation split, protocol, and artifact version can be named.
          </p>
        </aside>
      </div>

      <section className={styles.caseStudySection} aria-labelledby="current-results">
        <header className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>03</span>
          <div>
            <p>Evaluation ledger</p>
            <h2 id="current-results">Current results</h2>
          </div>
        </header>
        <div className={styles.resultsNotice}>
          <strong>Placeholder results — no benchmark claim is being made.</strong>
          <p>
            Values will be added only with the evaluation set, protocol, ontology version, and
            relevant runtime conditions.
          </p>
        </div>
        <dl className={styles.resultsLedger}>
          {project.results.map((result, index) => (
            <div key={result.measure}>
              <dt>
                <span>R{String(index + 1).padStart(2, "0")}</span>
                {result.measure}
              </dt>
              <dd>
                <strong>{result.value}</strong>
                <span>{result.state}</span>
                <p>{result.note}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.caseStudySection} aria-labelledby="failed-approaches">
        <header className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>04</span>
          <div>
            <p>Negative evidence</p>
            <h2 id="failed-approaches">Failed or insufficient approaches</h2>
          </div>
        </header>
        <div className={styles.failureLedger}>
          {project.failedApproaches.map((item, index) => (
            <article key={item.approach}>
              <span>F{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.approach}</h3>
              <p>{item.observation}</p>
              <div>
                <strong>Design response</strong>
                <p>{item.response}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className={styles.learningNextGrid}>
        <section className={styles.caseStudySection} aria-labelledby="lessons">
          <header className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>05</span>
            <div>
              <p>What changed in the model of the problem</p>
              <h2 id="lessons">Lessons</h2>
            </div>
          </header>
          <ul className={styles.lessonList}>
            {project.lessons.map((lesson) => (
              <li key={lesson}>{lesson}</li>
            ))}
          </ul>
        </section>

        <section className={styles.caseStudySection} aria-labelledby="next-experiments">
          <header className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>06</span>
            <div>
              <p>Queue, not promises</p>
              <h2 id="next-experiments">Next experiments</h2>
            </div>
          </header>
          <ol className={styles.experimentQueue}>
            {project.nextExperiments.map((experiment, index) => (
              <li key={experiment}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {experiment}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className={styles.relatedWriting} aria-labelledby="related-writing">
        <div>
          <span className={styles.sectionNumber}>07</span>
          <h2 id="related-writing">Related writing</h2>
        </div>
        <ol>
          {project.relatedWriting.map((writing) => (
            <li key={writing.href}>
              <Link href={writing.href}>
                <span>{writing.label}</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <p>{writing.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <nav className={styles.projectPagination} aria-label="Project pagination">
        {previous ? (
          <Link href={`/projects/${previous.slug}`}>
            <span>Previous case study</span>
            <strong>← {previous.shortTitle}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/projects/${next.slug}`}>
            <span>Next case study</span>
            <strong>{next.shortTitle} →</strong>
          </Link>
        ) : (
          <Link href="/projects">
            <span>Continue</span>
            <strong>All projects →</strong>
          </Link>
        )}
      </nav>
    </article>
  );
}
