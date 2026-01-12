"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { ExternalLinkIcon, FileTextIcon } from "lucide-react";
import type { ComponentProps } from "react";

export type InlineCitationProps = ComponentProps<"span"> & {
  index: number;
  title?: string;
  url?: string;
  source?: string;
};

export const InlineCitation = ({
  className,
  index,
  title,
  url,
  source,
  ...props
}: InlineCitationProps) => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          className={cn(
            "inline-flex items-center justify-center size-4 rounded-sm bg-primary/10 text-primary text-[10px] font-medium cursor-pointer hover:bg-primary/20 transition-colors align-super ml-0.5",
            className
          )}
          {...props}
        >
          {index}
        </span>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="max-w-xs"
        sideOffset={4}
      >
        <InlineCitationTooltip
          title={title}
          url={url}
          source={source}
        />
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
);

export type InlineCitationTooltipProps = {
  title?: string;
  url?: string;
  source?: string;
  className?: string;
};

export const InlineCitationTooltip = ({
  className,
  title,
  url,
  source,
}: InlineCitationTooltipProps) => (
  <div className={cn("space-y-1", className)}>
    {title && (
      <div className="font-medium text-sm line-clamp-2">{title}</div>
    )}
    {source && (
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <FileTextIcon className="size-3" />
        {source}
      </div>
    )}
    {url && (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 text-xs text-primary hover:underline"
      >
        <ExternalLinkIcon className="size-3" />
        View source
      </a>
    )}
  </div>
);

export type CitationListProps = ComponentProps<"div">;

export const CitationList = ({ className, ...props }: CitationListProps) => (
  <div
    className={cn(
      "not-prose mt-6 space-y-2 border-t pt-4",
      className
    )}
    {...props}
  />
);

export type CitationListTitleProps = ComponentProps<"h4">;

export const CitationListTitle = ({
  className,
  children = "Sources",
  ...props
}: CitationListTitleProps) => (
  <h4
    className={cn(
      "font-medium text-sm text-muted-foreground mb-3",
      className
    )}
    {...props}
  >
    {children}
  </h4>
);

export type CitationListItemProps = ComponentProps<"div"> & {
  index: number;
  title?: string;
  url?: string;
  source?: string;
};

export const CitationListItem = ({
  className,
  index,
  title,
  url,
  source,
  ...props
}: CitationListItemProps) => (
  <div
    className={cn(
      "flex items-start gap-3 rounded-md border bg-muted/30 p-3",
      className
    )}
    {...props}
  >
    <span className="flex items-center justify-center size-5 rounded-sm bg-primary/10 text-primary text-xs font-medium shrink-0">
      {index}
    </span>
    <div className="flex-1 min-w-0 space-y-1">
      {title && (
        <div className="font-medium text-sm line-clamp-1">{title}</div>
      )}
      {source && (
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <FileTextIcon className="size-3" />
          {source}
        </div>
      )}
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-primary hover:underline truncate"
        >
          <ExternalLinkIcon className="size-3 shrink-0" />
          <span className="truncate">{url}</span>
        </a>
      )}
    </div>
  </div>
);
