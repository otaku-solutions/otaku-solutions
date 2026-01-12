"use client";

import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import { BrainIcon, ChevronDownIcon, SparklesIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export type ChainOfThoughtProps = ComponentProps<typeof Collapsible>;

export const ChainOfThought = ({ className, ...props }: ChainOfThoughtProps) => (
  <Collapsible
    className={cn("not-prose mb-4 w-full rounded-md border", className)}
    {...props}
  />
);

export type ChainOfThoughtHeaderProps = {
  title?: string;
  isStreaming?: boolean;
  className?: string;
};

export const ChainOfThoughtHeader = ({
  className,
  title = "Thinking...",
  isStreaming = false,
  ...props
}: ChainOfThoughtHeaderProps) => (
  <CollapsibleTrigger
    className={cn(
      "flex w-full items-center justify-between gap-4 p-3",
      className
    )}
    {...props}
  >
    <div className="flex items-center gap-2">
      <BrainIcon className="size-4 text-muted-foreground" />
      <span className="font-medium text-sm">{title}</span>
      {isStreaming && (
        <Badge className="gap-1.5 rounded-full text-xs" variant="secondary">
          <SparklesIcon className="size-3 animate-pulse" />
          Reasoning
        </Badge>
      )}
    </div>
    <ChevronDownIcon className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
  </CollapsibleTrigger>
);

export type ChainOfThoughtContentProps = ComponentProps<typeof CollapsibleContent>;

export const ChainOfThoughtContent = ({
  className,
  ...props
}: ChainOfThoughtContentProps) => (
  <CollapsibleContent
    className={cn(
      "data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 text-popover-foreground outline-none data-[state=closed]:animate-out data-[state=open]:animate-in",
      className
    )}
    {...props}
  />
);

export type ChainOfThoughtStepsProps = ComponentProps<"div">;

export const ChainOfThoughtSteps = ({
  className,
  ...props
}: ChainOfThoughtStepsProps) => (
  <div className={cn("space-y-2 p-4", className)} {...props} />
);

export type ChainOfThoughtStepProps = ComponentProps<"div"> & {
  number?: number;
  title?: string;
  isActive?: boolean;
};

export const ChainOfThoughtStep = ({
  className,
  number,
  title,
  isActive = false,
  children,
  ...props
}: ChainOfThoughtStepProps) => (
  <div
    className={cn(
      "rounded-md border p-3",
      isActive ? "border-primary/50 bg-primary/5" : "bg-muted/30",
      className
    )}
    {...props}
  >
    <div className="flex items-start gap-3">
      {number !== undefined && (
        <div
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-medium",
            isActive
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          )}
        >
          {number}
        </div>
      )}
      <div className="flex-1 space-y-1">
        {title && (
          <div className="font-medium text-sm text-foreground">{title}</div>
        )}
        <div className="text-sm text-muted-foreground">{children}</div>
      </div>
    </div>
  </div>
);

export type ChainOfThoughtSummaryProps = ComponentProps<"div">;

export const ChainOfThoughtSummary = ({
  className,
  ...props
}: ChainOfThoughtSummaryProps) => (
  <div
    className={cn(
      "border-t bg-muted/30 p-3 text-sm text-muted-foreground",
      className
    )}
    {...props}
  />
);
