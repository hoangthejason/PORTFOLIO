import { aiAlgorithmsLearningLab } from "./ai-algorithms-learning-lab";
import { clinicalEntityRecognitionLinking } from "./clinical-entity-recognition-linking";
import { povVideoSegmentationKeyframes } from "./pov-video-segmentation-keyframes";

export type {
  ArchitectureStage,
  Project,
  ProjectLink,
  ProjectResult,
  ProjectStatus,
} from "./types";

export const projects = [
  clinicalEntityRecognitionLinking,
  povVideoSegmentationKeyframes,
  aiAlgorithmsLearningLab,
] as const;
