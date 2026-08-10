export type ProjectStatus = "Active research" | "Experimental" | "Ongoing";

export type ProjectLink = {
  label: string;
  href: string;
  note: string;
};

export type ProjectResult = {
  measure: string;
  value: string;
  state: "Placeholder" | "Qualitative";
  note: string;
};

export type ArchitectureStage = {
  index: string;
  title: string;
  description: string;
  input?: string;
  output?: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  status: ProjectStatus;
  statusNote: string;
  started: string;
  updated: string;
  technologies: string[];
  researchQuestion: string;
  constraints: string[];
  architecture: ArchitectureStage[];
  results: ProjectResult[];
  failedApproaches: {
    approach: string;
    observation: string;
    response: string;
  }[];
  lessons: string[];
  nextExperiments: string[];
  relatedWriting: ProjectLink[];
};
