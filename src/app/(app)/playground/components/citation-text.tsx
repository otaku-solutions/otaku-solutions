"use client";

import {
  InlineCitation,
  CitationList,
  CitationListTitle,
  CitationListItem,
} from "@/components/ai-elements/inline-citation";
import { cn } from "@/lib/utils";
import type { SourceItem } from "./sources-display";

export interface CitationTextProps {
  /** Text content with [1], [2], etc. citation markers */
  text: string;
  /** Source data for citations */
  sources: SourceItem[];
  /** Whether to show the citation list at the bottom */
  showCitationList?: boolean;
  className?: string;
}

/**
 * Parses text content and replaces [1], [2], etc. with interactive InlineCitation components
 */
export function CitationText({
  text,
  sources,
  showCitationList = true,
  className,
}: CitationTextProps) {
  // Parse text and replace citation markers with components
  const parts = parseCitationText(text, sources);

  return (
    <div className={cn("space-y-4", className)}>
      <div className="text-sm leading-relaxed">
        {parts.map((part, index) => {
          if (part.type === "text") {
            return <span key={index}>{part.content}</span>;
          }

          const source = sources.find((s) => s.index === part.index);
          return (
            <InlineCitation
              key={index}
              index={part.index}
              title={source?.title}
              url={source?.url}
              source={source ? new URL(source.url).hostname : undefined}
            />
          );
        })}
      </div>

      {showCitationList && sources.length > 0 && (
        <CitationList>
          <CitationListTitle>Sources ({sources.length})</CitationListTitle>
          {sources.map((source) => (
            <CitationListItem
              key={source.index}
              index={source.index}
              title={source.title}
              url={source.url}
              source={new URL(source.url).hostname}
            />
          ))}
        </CitationList>
      )}
    </div>
  );
}

type ParsedPart =
  | { type: "text"; content: string }
  | { type: "citation"; index: number };

function parseCitationText(text: string, sources: SourceItem[]): ParsedPart[] {
  const parts: ParsedPart[] = [];
  const validIndices = new Set(sources.map((s) => s.index));

  // Match [1], [2], etc.
  const citationRegex = /\[(\d+)\]/g;
  let lastIndex = 0;
  let match;

  while ((match = citationRegex.exec(text)) !== null) {
    // Add text before the citation
    if (match.index > lastIndex) {
      parts.push({
        type: "text",
        content: text.slice(lastIndex, match.index),
      });
    }

    const citationIndex = parseInt(match[1], 10);

    // Only add as citation if we have source data for it
    if (validIndices.has(citationIndex)) {
      parts.push({
        type: "citation",
        index: citationIndex,
      });
    } else {
      // Keep as text if no source data
      parts.push({
        type: "text",
        content: match[0],
      });
    }

    lastIndex = match.index + match[0].length;
  }

  // Add remaining text
  if (lastIndex < text.length) {
    parts.push({
      type: "text",
      content: text.slice(lastIndex),
    });
  }

  return parts;
}

export default CitationText;
