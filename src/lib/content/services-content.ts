import type { ModeContent, ServiceHighlight } from "./types";

/**
 * Service Highlights - Mode-Specific Stats
 *
 * Guidelines for writing service highlights:
 * - Stat: Keep concise, use numbers/percentages, include "+" suffix for counts
 * - Label: 2-4 words, describes what the stat represents
 * - Use social proof, results, or scale indicators
 * - Ensure stats are credible and verifiable
 */

export const serviceHighlights: ModeContent<ServiceHighlight[]> = {
  educate: [
    {
      stat: "[500+]",
      label: "[PLACEHOLDER: Students/Teams Trained - use actual count if available]",
    },
    {
      stat: "[50+]",
      label: "[PLACEHOLDER: Courses/Learning Paths - use actual count if available]",
    },
    {
      stat: "[95%]",
      label:
        "[PLACEHOLDER: Completion/Satisfaction Rate - use actual metric if available]",
    },
  ],
  consult: [
    {
      stat: "[100+]",
      label:
        "[PLACEHOLDER: Companies Consulted - use actual count if available]",
    },
    {
      stat: "[40%]",
      label:
        "[PLACEHOLDER: Average Cost/Time Savings - use actual metric if available]",
    },
    {
      stat: "[25+]",
      label:
        "[PLACEHOLDER: Industries Served - use actual count if available]",
    },
  ],
  build: [
    {
      stat: "[200+]",
      label:
        "[PLACEHOLDER: Automations Built - use actual count if available]",
    },
    {
      stat: "[8 weeks]",
      label:
        "[PLACEHOLDER: Average Implementation Time - use actual metric if available]",
    },
    {
      stat: "[99%]",
      label:
        "[PLACEHOLDER: Success/Uptime Rate - use actual metric if available]",
    },
  ],
};
