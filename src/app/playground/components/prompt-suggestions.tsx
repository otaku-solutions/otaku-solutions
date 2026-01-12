"use client";

import {
  Suggestions,
  Suggestion,
  SuggestionsGrid,
  SuggestionCard,
  SuggestionsInline,
  SuggestionChip,
} from "@/components/ai-elements/suggestion";
import { cn } from "@/lib/utils";

export interface PromptSuggestion {
  id: string;
  text: string;
  description?: string;
  category?: string;
}

export interface PromptSuggestionsProps {
  suggestions: PromptSuggestion[];
  onSelect: (suggestion: string) => void;
  variant?: "scroll" | "grid" | "inline" | "chips";
  className?: string;
}

/**
 * Prompt suggestions component with multiple layout variants
 */
export function PromptSuggestions({
  suggestions,
  onSelect,
  variant = "scroll",
  className,
}: PromptSuggestionsProps) {
  if (suggestions.length === 0) return null;

  switch (variant) {
    case "grid":
      return (
        <SuggestionsGrid className={className}>
          {suggestions.map((s) => (
            <SuggestionCard
              key={s.id}
              suggestion={s.text}
              description={s.description}
              onClick={onSelect}
            />
          ))}
        </SuggestionsGrid>
      );

    case "inline":
      return (
        <SuggestionsInline className={className}>
          {suggestions.map((s) => (
            <Suggestion
              key={s.id}
              suggestion={s.text}
              onClick={onSelect}
              icon
            />
          ))}
        </SuggestionsInline>
      );

    case "chips":
      return (
        <SuggestionsInline className={className}>
          {suggestions.map((s) => (
            <SuggestionChip
              key={s.id}
              suggestion={s.text}
              onClick={onSelect}
            />
          ))}
        </SuggestionsInline>
      );

    case "scroll":
    default:
      return (
        <Suggestions className={className}>
          {suggestions.map((s) => (
            <Suggestion
              key={s.id}
              suggestion={s.text}
              onClick={onSelect}
              icon
            />
          ))}
        </Suggestions>
      );
  }
}

/**
 * Default playground suggestions
 */
export const DEFAULT_PLAYGROUND_SUGGESTIONS: PromptSuggestion[] = [
  {
    id: "research-web",
    text: "Research the latest AI news",
    description: "Search the web for recent AI developments",
    category: "research",
  },
  {
    id: "summarize-url",
    text: "Summarize this webpage for me",
    description: "Scrape and analyze web content",
    category: "research",
  },
  {
    id: "check-emails",
    text: "Check my recent emails",
    description: "Search and summarize your Gmail inbox",
    category: "productivity",
  },
  {
    id: "calendar-events",
    text: "What's on my calendar today?",
    description: "View upcoming calendar events",
    category: "productivity",
  },
  {
    id: "find-docs",
    text: "Find documents about...",
    description: "Search your Google Drive",
    category: "productivity",
  },
  {
    id: "multi-step",
    text: "Create a research report on...",
    description: "Multi-step workflow with planning",
    category: "workflow",
  },
];

/**
 * Category-filtered suggestions
 */
export function getCategorySuggestions(
  category: string,
  suggestions: PromptSuggestion[] = DEFAULT_PLAYGROUND_SUGGESTIONS
): PromptSuggestion[] {
  return suggestions.filter((s) => s.category === category);
}

/**
 * Empty state with suggestions
 */
export function EmptyStateSuggestions({
  onSelect,
  className,
}: {
  onSelect: (suggestion: string) => void;
  className?: string;
}) {
  return (
    <div className={cn("space-y-6", className)}>
      <div className="text-center">
        <h3 className="text-lg font-medium text-foreground mb-2">
          How can I help you today?
        </h3>
        <p className="text-sm text-muted-foreground">
          Try one of these suggestions or type your own message
        </p>
      </div>
      <SuggestionsGrid>
        {DEFAULT_PLAYGROUND_SUGGESTIONS.slice(0, 6).map((s) => (
          <SuggestionCard
            key={s.id}
            suggestion={s.text}
            description={s.description}
            onClick={onSelect}
          />
        ))}
      </SuggestionsGrid>
    </div>
  );
}

export default PromptSuggestions;
