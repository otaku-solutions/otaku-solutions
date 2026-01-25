/**
 * Content Detection Module
 * Utilities for detecting special content patterns in AI responses
 */

// Types
export type {
  DetectedImage,
  ChainOfThoughtStep,
  ChainOfThoughtData,
  TaskQueueItem,
  TaskQueueData,
  DetectedContent,
} from "./types";

// Image detection
export { detectImages, hasImages } from "./image-detection";

// Reasoning/ChainOfThought detection
export { detectChainOfThought, hasChainOfThought } from "./reasoning-detection";

// Task queue detection
export { detectTaskQueue, hasTaskQueue } from "./task-detection";

// Combined detection
export { detectAllContent } from "./combined";
