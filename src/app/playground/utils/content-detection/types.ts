/**
 * Types for content detection utilities
 */

// Image Detection Types
export interface DetectedImage {
  id: string;
  url?: string;
  base64?: string;
  mediaType: string;
  alt: string;
}

// ChainOfThought Detection Types
export interface ChainOfThoughtStep {
  number: number;
  title: string;
  description: string;
  isActive: boolean;
}

export interface ChainOfThoughtData {
  id: string;
  title: string;
  steps: ChainOfThoughtStep[];
  isStreaming: boolean;
  summary?: string;
  /** The remaining content after removing the thinking block */
  remainingContent: string;
}

// TaskQueue Detection Types
export interface TaskQueueItem {
  id: string;
  title: string;
  subtitle?: string;
  status: "pending" | "in_progress" | "completed" | "failed";
}

export interface TaskQueueData {
  id: string;
  title: string;
  items: TaskQueueItem[];
  isActive: boolean;
  /** The remaining content after removing the task list */
  remainingContent: string;
}

// Combined Detection Types
export interface DetectedContent {
  images: DetectedImage[];
  chainOfThought: ChainOfThoughtData | null;
  taskQueue: TaskQueueData | null;
  plainContent: string;
}
