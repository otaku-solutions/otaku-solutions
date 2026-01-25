/**
 * Task Queue detection utilities
 * Detects task list patterns in AI responses
 */

import type { TaskQueueItem, TaskQueueData } from "./types";

/**
 * Generate a unique ID with prefix
 */
function generateId(prefix: string, index?: number): string {
  const random = Math.random().toString(36).substring(2, 9);
  return index !== undefined ? `${prefix}-${index}-${random}` : `${prefix}-${random}`;
}

/**
 * Detect task list patterns in content
 *
 * Patterns detected:
 * - Checkbox lists: "- [ ] task" or "- [x] done"
 * - Status markers: "[pending]", "[completed]", etc.
 * - "TODO:", "DONE:", "IN PROGRESS:" prefixes
 */
export function detectTaskQueue(
  content: string,
  isActive: boolean = false
): TaskQueueData | null {
  // Pattern 1: Markdown checkbox lists
  // - [ ] pending task
  // - [x] completed task
  // - [-] in progress
  // - [!] failed
  const checkboxRegex = /(?:^|\n)\s*[-*]\s*\[([ xX\-!])\]\s*([^\n]+)/g;
  const checkboxMatches = [...content.matchAll(checkboxRegex)];

  if (checkboxMatches.length >= 2) {
    const items: TaskQueueItem[] = checkboxMatches.map((match, index) => {
      const marker = match[1].toLowerCase();
      let status: TaskQueueItem["status"] = "pending";

      if (marker === "x") status = "completed";
      else if (marker === "-") status = "in_progress";
      else if (marker === "!") status = "failed";

      return {
        id: generateId("task", index),
        title: match[2].trim(),
        status,
      };
    });

    // Find where the checkbox list starts
    const firstCheckbox = content.search(/(?:^|\n)\s*[-*]\s*\[[ xX\-!]\]/);
    const remainingContent =
      firstCheckbox > 0 ? content.substring(0, firstCheckbox).trim() : "";

    // Determine title from context
    let title = "Tasks";
    const beforeList = remainingContent.toLowerCase();
    if (beforeList.includes("todo") || beforeList.includes("to do")) {
      title = "To Do";
    } else if (beforeList.includes("step")) {
      title = "Steps";
    } else if (beforeList.includes("task")) {
      title = "Tasks";
    } else if (beforeList.includes("workflow")) {
      title = "Workflow";
    }

    return {
      id: generateId("queue"),
      title,
      items,
      isActive,
      remainingContent,
    };
  }

  // Pattern 2: Status markers in brackets
  // [pending] Task name
  // [completed] Task name
  // [in_progress] Task name
  // [failed] Task name
  const statusMarkerRegex =
    /(?:^|\n)\s*\[(pending|completed|in_progress|in progress|done|failed|todo)\]\s*([^\n]+)/gi;
  const statusMatches = [...content.matchAll(statusMarkerRegex)];

  if (statusMatches.length >= 2) {
    const items: TaskQueueItem[] = statusMatches.map((match, index) => {
      const marker = match[1].toLowerCase().replace(/\s+/g, "_");
      let status: TaskQueueItem["status"] = "pending";

      if (marker === "completed" || marker === "done") status = "completed";
      else if (marker === "in_progress") status = "in_progress";
      else if (marker === "failed") status = "failed";
      else if (marker === "pending" || marker === "todo") status = "pending";

      return {
        id: generateId("task", index),
        title: match[2].trim(),
        status,
      };
    });

    const firstMarker = content.search(
      /(?:^|\n)\s*\[(pending|completed|in_progress|in progress|done|failed|todo)\]/i
    );
    const remainingContent =
      firstMarker > 0 ? content.substring(0, firstMarker).trim() : "";

    return {
      id: generateId("queue"),
      title: "Task List",
      items,
      isActive,
      remainingContent,
    };
  }

  // Pattern 3: TODO/DONE/IN PROGRESS prefixes
  // TODO: Task name
  // DONE: Task name
  // IN PROGRESS: Task name
  const prefixRegex =
    /(?:^|\n)\s*(TODO|DONE|IN PROGRESS|FAILED|PENDING):\s*([^\n]+)/gi;
  const prefixMatches = [...content.matchAll(prefixRegex)];

  if (prefixMatches.length >= 2) {
    const items: TaskQueueItem[] = prefixMatches.map((match, index) => {
      const prefix = match[1].toUpperCase();
      let status: TaskQueueItem["status"] = "pending";

      if (prefix === "DONE") status = "completed";
      else if (prefix === "IN PROGRESS") status = "in_progress";
      else if (prefix === "FAILED") status = "failed";
      else if (prefix === "TODO" || prefix === "PENDING") status = "pending";

      return {
        id: generateId("task", index),
        title: match[2].trim(),
        status,
      };
    });

    const firstPrefix = content.search(
      /(?:^|\n)\s*(TODO|DONE|IN PROGRESS|FAILED|PENDING):/i
    );
    const remainingContent =
      firstPrefix > 0 ? content.substring(0, firstPrefix).trim() : "";

    return {
      id: generateId("queue"),
      title: "Task Progress",
      items,
      isActive,
      remainingContent,
    };
  }

  // Pattern 4: Emoji-based task indicators
  const emojiRegex =
    /(?:^|\n)\s*[-*]?\s*(?:[\u2705\u2714\u2611]|[\u23F3\u231B\u25FB\u2B1C]|[\u274C\u2716])\s*([^\n]+)/g;
  const emojiMatches = [...content.matchAll(emojiRegex)];

  if (emojiMatches.length >= 2) {
    const items: TaskQueueItem[] = [];

    // Re-scan to get emoji for status
    const emojiDetailRegex =
      /(?:^|\n)\s*[-*]?\s*([\u2705\u2714\u2611\u23F3\u231B\u25FB\u2B1C\u274C\u2716])\s*([^\n]+)/g;
    let emojiMatch;
    let idx = 0;

    while ((emojiMatch = emojiDetailRegex.exec(content)) !== null) {
      const emoji = emojiMatch[1];
      let status: TaskQueueItem["status"] = "pending";

      // Checkmarks = completed
      if (["\u2705", "\u2714", "\u2611"].includes(emoji)) {
        status = "completed";
      }
      // Hourglasses = in progress
      else if (["\u23F3", "\u231B"].includes(emoji)) {
        status = "in_progress";
      }
      // X marks = failed
      else if (["\u274C", "\u2716"].includes(emoji)) {
        status = "failed";
      }
      // Squares = pending
      else if (["\u25FB", "\u2B1C"].includes(emoji)) {
        status = "pending";
      }

      items.push({
        id: generateId("task", idx),
        title: emojiMatch[2].trim(),
        status,
      });
      idx++;
    }

    if (items.length >= 2) {
      const firstEmoji = content.search(
        /(?:^|\n)\s*[-*]?\s*[\u2705\u2714\u2611\u23F3\u231B\u25FB\u2B1C\u274C\u2716]/
      );
      const remainingContent =
        firstEmoji > 0 ? content.substring(0, firstEmoji).trim() : "";

      return {
        id: generateId("queue"),
        title: "Tasks",
        items,
        isActive,
        remainingContent,
      };
    }
  }

  return null;
}

/**
 * Check if content contains task queue patterns
 */
export function hasTaskQueue(content: string): boolean {
  // Quick checks for common patterns
  const patterns = [
    /[-*]\s*\[[ xX\-!]\]/,
    /\[(pending|completed|in_progress|done|failed|todo)\]/i,
    /^(TODO|DONE|IN PROGRESS|FAILED|PENDING):/im,
  ];
  return patterns.some((p) => p.test(content));
}
