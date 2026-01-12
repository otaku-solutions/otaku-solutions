"use client";

import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { SparklesIcon } from "lucide-react";
import type { ComponentProps } from "react";

export type SuggestionsProps = ComponentProps<typeof ScrollArea>;

export const Suggestions = ({
  className,
  children,
  ...props
}: SuggestionsProps) => (
  <ScrollArea
    className={cn("w-full whitespace-nowrap", className)}
    {...props}
  >
    <div className="flex gap-2 pb-2">{children}</div>
    <ScrollBar orientation="horizontal" />
  </ScrollArea>
);

export type SuggestionProps = Omit<ComponentProps<typeof Button>, "onClick"> & {
  suggestion: string;
  onClick?: (suggestion: string) => void;
  icon?: boolean;
};

export const Suggestion = ({
  className,
  suggestion,
  onClick,
  icon = false,
  children,
  variant = "outline",
  size = "sm",
  ...props
}: SuggestionProps) => (
  <Button
    variant={variant}
    size={size}
    className={cn(
      "shrink-0 gap-2 text-muted-foreground hover:text-foreground",
      className
    )}
    onClick={() => onClick?.(suggestion)}
    {...props}
  >
    {icon && <SparklesIcon className="size-3" />}
    {children ?? suggestion}
  </Button>
);

// Grid variant for suggestions
export type SuggestionsGridProps = ComponentProps<"div">;

export const SuggestionsGrid = ({
  className,
  children,
  ...props
}: SuggestionsGridProps) => (
  <div
    className={cn(
      "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

// Card variant suggestion
export type SuggestionCardProps = Omit<ComponentProps<"button">, "onClick"> & {
  suggestion: string;
  description?: string;
  onClick?: (suggestion: string) => void;
};

export const SuggestionCard = ({
  className,
  suggestion,
  description,
  onClick,
  ...props
}: SuggestionCardProps) => (
  <button
    type="button"
    className={cn(
      "group flex flex-col items-start gap-1 rounded-lg border bg-background p-3 text-left transition-colors hover:bg-muted hover:border-primary/50",
      className
    )}
    onClick={() => onClick?.(suggestion)}
    {...props}
  >
    <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
      {suggestion}
    </span>
    {description && (
      <span className="text-xs text-muted-foreground line-clamp-2">
        {description}
      </span>
    )}
  </button>
);

// Compact inline suggestions
export type SuggestionsInlineProps = ComponentProps<"div">;

export const SuggestionsInline = ({
  className,
  children,
  ...props
}: SuggestionsInlineProps) => (
  <div
    className={cn("flex flex-wrap items-center gap-1.5", className)}
    {...props}
  >
    {children}
  </div>
);

export type SuggestionChipProps = Omit<ComponentProps<"button">, "onClick"> & {
  suggestion: string;
  onClick?: (suggestion: string) => void;
};

export const SuggestionChip = ({
  className,
  suggestion,
  onClick,
  children,
  ...props
}: SuggestionChipProps) => (
  <button
    type="button"
    className={cn(
      "inline-flex items-center rounded-full border bg-muted/50 px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground hover:border-border",
      className
    )}
    onClick={() => onClick?.(suggestion)}
    {...props}
  >
    {children ?? suggestion}
  </button>
);
