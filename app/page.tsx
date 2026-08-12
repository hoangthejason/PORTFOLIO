import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { HeroComputation } from "@/components/home/hero-computation";
import { getAllBlogPostSummaries } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import { getAllProjects } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = createMetadata({
  title: "AI researcher and engineer",
  description:
    "Hoàng builds and studies intelligent systems across biomedical NLP, information retrieval, video understanding, and mathematical foundations.",
  path: "/",
});

const researchAreas = [
  ["01", "Biomedical NLP", "Turning noisy clinical language into structured, inspectable knowledge."],
  ["02", "Information Retrieval", "Combining lexical recall, learned representations, and careful reranking."],
  ["03", "Representation Learning", "Studying the geometry that makes retrieval and prediction useful."],
  ["04", "Video Understanding", "Finding temporal structure and representative moments in long POV footage."],
  ["05", "Mathematical Foundations", "Deriving the probability, optimization, and linear algebra beneath models."],
  ["06", "Algorithms", "Implementing small reference systems until every state transition is visible."],
] as const;

const capabilityGroups = [
  {
    label: "Core",
    note: "Daily foundations",
    skills: ["Python", "PyTorch", "Machine learning", "NLP", "Mathematical reasoning"],
  },
  {
    label: "Active",
    note: "Current research",
    skills: ["Biomedical NLP", "Entity linking", "Information retrieval", "Structured prediction", "Error analysis"],
  },
  {
    label: "Working",
    note: "In the build loop",
    skills: ["Video understanding", "TypeScript", "NumPy", "FFmpeg", "Temporal sampling"],
  },
  {
    label: "Exploring",
    note: "Questions in motion",
    skills: ["Representation learning", "Multimodal models", "Attention", "Hybrid retrieval", "Evaluation design"],
  },
] as const;

const workstreams = [
  {
    id: "01",
    title: "Biomedical NLP",
    milestone: "Separated recognition, assertion, retrieval, and reranking into inspectable stages.",
    next: "Where does linking recall fail before the reranker sees the correct concept?",
    href: "/projects/clinical-entity-recognition-linking",
  },
  {
    id: "02",
    title: "Video Understanding",
    milestone: "Defined a timestamp-preserving path from shot boundaries to keyframe deduplication.",
    next: "Can local filtering preserve brief actions near uncertain boundaries?",
    href: "/projects/pov-video-segmentation-keyframes",
  },
  {
    id: "03",
    title: "Mathematical Foundations",
    milestone: "Established a derive–implement–interrogate–verify loop for algorithm modules.",
    next: "Which examples best expose the difference between max-product and sum-product inference?",
    href: "/projects/ai-algorithms-learning-lab",
  },
] as const;

function SectionIntro({
  index,
  kicker,
  title,
  note,
}: {
  index: string;
  kicker: string;
  title: string;
  note?: string;
}) {
  return (
    <header className="section-intro">
      <span className="section-intro__index">{index}</span>
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      {note ? <p className="section-intro__note">{note}</p> : null}
    </header>
  );
}

export default function HomePage() {
  const projects = getAllProjects();
  const [clinical, video, algorithms] = projects;
  const writing = getAllBlogPostSummaries().slice(0, 4);

  return (
    <>
      <section className="home-hero section-shell" aria-labelledby="hero-heading">
        <div className="home-hero__copy">
          <div className="hero-dateline">
            <span>HOÀNG / COMPUTER SCIENCE × AI</span>
            <span>HCMC · VIETNAM</span>
          </div>
          <h1 id="hero-heading">
            I build <em>intelligent systems,</em> study how they work, and turn
            experiments into knowledge.
          </h1>
          <p className="home-hero__lede">
            A Computer Science student working across biomedical language,
            retrieval, video understanding, and the mathematical foundations
            beneath machine learning.
          </p>
          <div className="home-hero__actions">
            <Link className="action-link action-link--primary" href="#work">
              Explore my work <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
            <Link className="action-link" href="/blog">
              Read my notes <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link
              className="action-link"
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="action-link" href={siteConfig.cv}>
              CV <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="home-hero__visual">
          <HeroComputation />
          <div className="hero-visual-caption">
            <span>FIG. 00 — REPRESENTATION STUDY</span>
            <p>Signals enter. Structure emerges. A decision becomes inspectable.</p>
          </div>
        </div>

        <div className="hero-current">
          <span className="hero-current__signal" aria-hidden="true" />
          <p>Currently studying</p>
          <strong>Assertion-aware clinical entity linking</strong>
          <span>Updated 28.07.26</span>
        </div>
      </section>

      <section className="selected-work section-shell" id="work" aria-labelledby="work-heading">
        <SectionIntro
          index="01"
          kicker="Selected work"
          title="Systems are stories about decisions."
          note="Three active records—each showing the question, architecture, constraints, evidence, and unfinished edge."
        />

        <article className="work-feature">
          <div className="work-feature__identity">
            <div className="work-meta">
              <span>{clinical.index} / BIOMEDICAL NLP</span>
              <span>{clinical.status}</span>
            </div>
            <h3>{clinical.title}</h3>
            <p>{clinical.summary}</p>
            <ul className="technology-list" aria-label="Technologies">
              {clinical.technologies.slice(0, 6).map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            <Link className="action-link action-link--primary" href={`/projects/${clinical.slug}`}>
              Explore the case study <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="clinical-story" role="img" aria-label="Clinical entity linking pipeline">
            <div className="clinical-story__note">
              <span>INPUT</span>
              <p>Vietnamese clinical text</p>
            </div>
            <div className="clinical-story__pipeline">
              {[
                ["01", "Clinical text", "unstructured note"],
                ["02", "Recognition", "XLM-R + CRF"],
                ["03", "Assertion", "context state"],
                ["04", "Retrieval", "lexical ∪ dense"],
                ["05", "Ontology", "RxNorm / ICD"],
              ].map(([index, title, note], itemIndex) => (
                <div className="clinical-stage" key={index}>
                  <span>{index}</span>
                  <strong>{title}</strong>
                  <small>{note}</small>
                  {itemIndex < 4 ? <i aria-hidden="true" /> : null}
                </div>
              ))}
            </div>
            <div className="clinical-story__formula">
              <span>candidate score</span>
              <strong>s = λ₁s<sub>lex</sub> + λ₂s<sub>dense</sub> + λ₃s<sub>cross</sub></strong>
            </div>
          </div>
        </article>

        <div className="work-pair">
          <article className="work-secondary">
            <div className="work-meta">
              <span>{video.index} / VIDEO UNDERSTANDING</span>
              <span>{video.status}</span>
            </div>
            <div className="video-story" aria-hidden="true">
              <div className="video-story__frames">
                {["00:00", "01:42", "03:08", "04:51", "07:16", "09:46"].map((time, index) => (
                  <span className={index === 2 || index === 4 ? "is-selected" : ""} key={time}>
                    <i />
                    <small>{time}</small>
                  </span>
                ))}
              </div>
              <p>decode → boundaries → sample → embed → deduplicate</p>
            </div>
            <h3>{video.title}</h3>
            <p>{video.summary}</p>
            <Link className="action-link" href={`/projects/${video.slug}`}>
              Inspect the pipeline <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>

          <article className="work-secondary work-secondary--dark">
            <div className="work-meta">
              <span>{algorithms.index} / LEARNING LAB</span>
              <span>{algorithms.status}</span>
            </div>
            <div className="learning-story" aria-hidden="true">
              {algorithms.architecture.map((stage, index) => (
                <span key={stage.index}>
                  <small>{stage.index}</small>
                  <strong>{stage.title}</strong>
                  {index < algorithms.architecture.length - 1 ? <i>→</i> : null}
                </span>
              ))}
            </div>
            <h3>{algorithms.title}</h3>
            <p>{algorithms.summary}</p>
            <Link className="action-link" href={`/projects/${algorithms.slug}`}>
              Open the learning log <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      <section className="research-section section-shell" aria-labelledby="research-heading">
        <SectionIntro
          index="02"
          kicker="Research areas"
          title="Questions I keep returning to."
          note="A map of active interests, not a claim of mastery. The connective tissue is representation, inference, and evaluation."
        />
        <div className="research-list">
          {researchAreas.map(([index, title, description]) => (
            <article className="research-item" key={index}>
              <span>{index}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <i aria-hidden="true">↗</i>
            </article>
          ))}
        </div>
      </section>

      <section className="capabilities-section section-shell" aria-labelledby="capabilities-heading">
        <SectionIntro
          index="03"
          kicker="Capabilities"
          title="A working vocabulary, not a scorecard."
          note="Tools and methods grouped by how closely they sit to the current work. No invented proficiency percentages."
        />
        <div className="capability-grid">
          {capabilityGroups.map((group, index) => (
            <article key={group.label}>
              <div>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{group.note}</p>
              </div>
              <h3>{group.label}</h3>
              <ul>
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="lab-section" aria-labelledby="lab-heading">
        <div className="section-shell lab-section__inner">
          <div className="lab-copy">
            <span className="section-intro__index">04</span>
            <p className="section-kicker">The lab</p>
            <h2 id="lab-heading">Inspect the decision, not only the output.</h2>
            <p>
              Small interactive instruments for structured prediction, retrieval,
              and video understanding—built to expose the internal state rather than
              hide it behind a polished demo.
            </p>
            <Link className="action-link action-link--primary" href="/lab">
              Enter the lab <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="lab-preview" role="img" aria-label="Viterbi decoding score lattice preview">
            <div className="lab-preview__top">
              <span>INSTRUMENT 01</span>
              <span className="live-mark">RUNNABLE</span>
            </div>
            <div className="lab-matrix">
              {[0, 1, 2, 3].map((column) => (
                <div key={column}>
                  <span>x<sub>{column + 1}</sub></span>
                  {[0, 1, 2].map((row) => (
                    <i className={(column + row) % 3 === 0 ? "is-path" : ""} key={row}>
                      {(0.42 + column * 0.31 + row * 0.17).toFixed(2)}
                    </i>
                  ))}
                </div>
              ))}
            </div>
            <div className="lab-preview__bottom">
              <span>δ<sub>t</sub>(j) = max<sub>i</sub>[δ<sub>t−1</sub>(i) + A<sub>ij</sub>] + s<sub>t</sub>(j)</span>
              <span>STEP 04 / 04</span>
            </div>
          </div>
        </div>
      </section>

      <section className="writing-section section-shell" aria-labelledby="writing-heading">
        <SectionIntro
          index="05"
          kicker="Technical writing"
          title="Ideas become clearer when they survive an explanation."
        />
        <div className="writing-list">
          {writing.map((post, index) => (
            <Link className="writing-entry" href={`/blog/${post.slug}`} key={post.slug}>
              <span className="writing-entry__index">{String(index + 1).padStart(2, "0")}</span>
              <div className="writing-entry__main">
                <h3>{post.title}</h3>
                <p>{post.question}</p>
              </div>
              <div className="writing-entry__meta">
                <span>{post.category}</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span>{post.readingTime.text}</span>
              </div>
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          ))}
        </div>
        <Link className="action-link writing-section__link" href="/blog">
          Browse all notes <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>

      <section className="about-section section-shell" aria-labelledby="about-heading">
        <div className="about-section__title">
          <span className="section-intro__index">06</span>
          <p className="section-kicker">About</p>
          <h2 id="about-heading">Learning by making the hidden steps visible.</h2>
        </div>
        <div className="about-section__copy">
          <p className="about-section__lead">
            I&apos;m Hoàng, a Computer Science student focused on artificial
            intelligence, natural language processing, machine learning, and the
            mathematics underneath them.
          </p>
          <p>
            This portfolio is also a working record: systems I am building,
            explanations I needed in order to understand them, and experiments
            whose conclusions are still allowed to change.
          </p>
          <Link className="action-link" href="/about">
            More about how I work <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="about-method" aria-label="Working method">
          {['question', 'model', 'test', 'revision'].map((step, index) => (
            <span key={step}><small>0{index + 1}</small>{step}</span>
          ))}
        </div>
      </section>

      <section className="now-section section-shell" aria-labelledby="now-heading">
        <SectionIntro
          index="07"
          kicker="Now / current work"
          title="Three questions under active pressure."
          note="A snapshot of what is closest to the keyboard, kept small enough to be honest and current enough to be useful."
        />
        <div className="now-ledger">
          {workstreams.map((item) => (
            <article key={item.id}>
              <div className="now-ledger__heading">
                <span>{item.id}</span>
                <h3>{item.title}</h3>
                <Link href={item.href} aria-label={`Open ${item.title}`}>↗</Link>
              </div>
              <dl>
                <div><dt>Latest milestone</dt><dd>{item.milestone}</dd></div>
                <div><dt>Next question</dt><dd>{item.next}</dd></div>
              </dl>
            </article>
          ))}
        </div>
        <Link className="action-link now-section__link" href="/now">
          Read the full update <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>

      <section className="contact-section section-shell" id="contact" aria-labelledby="contact-heading">
        <div>
          <span className="section-intro__index">08</span>
          <p className="section-kicker">Contact</p>
        </div>
        <h2 id="contact-heading">Have a difficult problem or an interesting question?</h2>
        <div>
          <p>
            I&apos;m interested in thoughtful conversations about AI systems,
            research, engineering, and the work of making technical ideas clear.
          </p>
          <a className="contact-email" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email} <ArrowUpRight size={21} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
