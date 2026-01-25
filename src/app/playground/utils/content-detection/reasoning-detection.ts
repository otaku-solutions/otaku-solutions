/**
 * Chain of Thought / Reasoning detection utilities
 * Detects reasoning patterns in AI responses
 */

import type { ChainOfThoughtStep, ChainOfThoughtData } from "./types";

/**
 * Generate a unique ID with prefix
 */
function generateId(prefix: string, index?: number): string {
  const random = Math.random().toString(36).substring(2, 9);
  return index !== undefined ? `${prefix}-${index}-${random}` : `${prefix}-${random}`;
}

/**
 * Parse step content into structured steps
 */
function parseStepsFromContent(content: string): ChainOfThoughtStep[] {
  const steps: ChainOfThoughtStep[] = [];

  // Try "Step N:" format first
  const stepRegex = /Step\s+(\d+)[:.]?\s*([^\n]+)(?:\n((?:(?!Step\s+\d)[\s\S])*?))?/gi;
  let match;

  while ((match = stepRegex.exec(content)) !== null) {
    steps.push({
      number: parseInt(match[1], 10),
      title: match[2].trim(),
      description: match[3]?.trim() || "",
      isActive: false,
    });
  }

  if (steps.length > 0) return steps;

  // Try numbered list format
  const numberedRegex = /(?:^|\n)\s*(\d+)\.\s+([^\n]+)/g;
  while ((match = numberedRegex.exec(content)) !== null) {
    steps.push({
      number: parseInt(match[1], 10),
      title: match[2].trim(),
      description: "",
      isActive: false,
    });
  }

  return steps;
}

/**
 * Detect chain of thought / reasoning patterns in content
 *
 * Patterns detected:
 * - <thinking>...</thinking> blocks
 * - "Step 1:", "Step 2:", etc.
 * - Numbered lists like "1. First thing", "2. Second thing"
 * - "Let me think...", "I'll approach this by..."
 */
export function detectChainOfThought(
  content: string,
  isStreaming: boolean = false
): ChainOfThoughtData | null {
  // Pattern 1: <thinking>...</thinking> blocks
  const thinkingBlockRegex = /<thinking>([\s\S]*?)<\/thinking>/i;
  const thinkingMatch = content.match(thinkingBlockRegex);

  if (thinkingMatch) {
    const thinkingContent = thinkingMatch[1].trim();
    const remainingContent = content.replace(thinkingBlockRegex, "").trim();
    const steps = parseStepsFromContent(thinkingContent);

    return {
      id: generateId("cot"),
      title: "Thinking...",
      steps:
        steps.length > 0
          ? steps
          : [
              {
                number: 1,
                title: "Reasoning",
                description: thinkingContent,
                isActive: isStreaming,
              },
            ],
      isStreaming,
      remainingContent,
    };
  }

  // Pattern 2: Explicit step markers "Step 1:", "Step 2:", etc.
  const stepMarkerRegex = /(?:^|\n)\s*Step\s+(\d+)[:.]?\s*([^\n]+)(?:\n((?:(?!Step\s+\d)[\s\S])*?))?/gi;
  const stepMatches = [...content.matchAll(stepMarkerRegex)];

  if (stepMatches.length >= 2) {
    const steps: ChainOfThoughtStep[] = stepMatches.map((match, index) => ({
      number: parseInt(match[1], 10),
      title: match[2].trim(),
      description: match[3]?.trim() || "",
      isActive: isStreaming && index === stepMatches.length - 1,
    }));

    // Find content before "Step 1" marker
    const firstStepIndex = content.search(/(?:^|\n)\s*Step\s+1[:.]?\s*/i);
    const remainingContent =
      firstStepIndex > 0 ? content.substring(0, firstStepIndex).trim() : "";

    return {
      id: generateId("cot"),
      title: "Step-by-step reasoning",
      steps,
      isStreaming,
      remainingContent,
    };
  }

  // Pattern 3: Numbered lists "1. First", "2. Second" at start of lines
  const numberedListRegex = /(?:^|\n)\s*(\d+)\.\s+([^\n]+)/g;
  const numberedMatches = [...content.matchAll(numberedListRegex)];

  // Only treat as chain of thought if there are multiple sequential numbered items
  if (numberedMatches.length >= 3) {
    // Check if numbers are sequential starting from 1
    const numbers = numberedMatches.map((m) => parseInt(m[1], 10));
    const isSequential = numbers.every((n, i) => n === i + 1);

    if (isSequential) {
      // Check if the content looks like reasoning steps (heuristic)
      const firstFewItems = numberedMatches.slice(0, 3).map((m) => m[2].toLowerCase());
      const reasoningKeywords = [
        "first",
        "then",
        "next",
        "finally",
        "consider",
        "analyze",
        "check",
        "determine",
        "identify",
        "understand",
        "break",
        "start",
        "begin",
        "approach",
      ];

      const hasReasoningIndicators = firstFewItems.some((item) =>
        reasoningKeywords.some((keyword) => item.includes(keyword))
      );

      if (hasReasoningIndicators) {
        const steps: ChainOfThoughtStep[] = numberedMatches.map((match, index) => ({
          number: parseInt(match[1], 10),
          title: match[2].trim(),
          description: "",
          isActive: isStreaming && index === numberedMatches.length - 1,
        }));

        // Find content before numbered list
        const firstItemIndex = content.search(/(?:^|\n)\s*1\.\s+/);
        const remainingContent =
          firstItemIndex > 0 ? content.substring(0, firstItemIndex).trim() : "";

        return {
          id: generateId("cot"),
          title: "Analysis steps",
          steps,
          isStreaming,
          remainingContent,
        };
      }
    }
  }

  // Pattern 4: Thinking preamble phrases
  const thinkingPreambles = [
    /^(Let me think[^.]*\.)/i,
    /^(I'll approach this[^.]*\.)/i,
    /^(Let me analyze[^.]*\.)/i,
    /^(First, let me[^.]*\.)/i,
    /^(To solve this[^.]*\.)/i,
    /^(Breaking this down[^.]*\.)/i,
  ];

  for (const preambleRegex of thinkingPreambles) {
    const preambleMatch = content.match(preambleRegex);
    if (preambleMatch) {
      // Check if followed by numbered steps or "Step X" markers
      const afterPreamble = content.substring(preambleMatch[0].length);
      const hasSteps = /(?:\n\s*(?:\d+\.|Step\s+\d))/i.test(afterPreamble);

      if (hasSteps) {
        const steps = parseStepsFromContent(content);
        if (steps.length >= 2) {
          return {
            id: generateId("cot"),
            title: preambleMatch[1],
            steps,
            isStreaming,
            remainingContent: "",
          };
        }
      }
    }
  }

  return null;
}

/**
 * Check if content contains chain of thought patterns
 */
export function hasChainOfThought(content: string): boolean {
  // Quick checks for common patterns
  const patterns = [
    /<thinking>/i,
    /\bStep\s+\d+:/i,
    /^Let me think/im,
    /^I'll approach this/im,
  ];
  return patterns.some((p) => p.test(content));
}
