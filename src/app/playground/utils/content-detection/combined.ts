/**
 * Combined content detection
 * Detects all special content patterns in a message
 */

import type { DetectedContent } from "./types";
import { detectImages } from "./image-detection";
import { detectChainOfThought } from "./reasoning-detection";
import { detectTaskQueue } from "./task-detection";

/**
 * Detect all special content patterns in a message
 * Returns the detected patterns and any remaining plain content
 */
export function detectAllContent(
  content: string,
  isStreaming: boolean = false
): DetectedContent {
  // Detect images
  const images = detectImages(content);

  // Detect chain of thought first
  const chainOfThought = detectChainOfThought(content, isStreaming);

  // Use remaining content from chain of thought, or original content
  const afterCot = chainOfThought?.remainingContent ?? content;

  // Detect task queue
  const taskQueue = detectTaskQueue(afterCot, isStreaming);

  // Remaining plain content
  const plainContent = taskQueue?.remainingContent ?? afterCot;

  return {
    images,
    chainOfThought,
    taskQueue,
    plainContent: plainContent.trim(),
  };
}
