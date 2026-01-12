"use client";

import {
  Sources,
  SourcesTrigger,
  SourcesContent,
  SourcesList,
  SourcesListItem,
} from "@/components/ai-elements/sources";
import { cn } from "@/lib/utils";

export interface SourceItem {
  url: string;
  title: string;
  favicon?: string;
  snippet?: string;
  index: number;
}

export interface SourcesDisplayProps {
  sources: SourceItem[];
  className?: string;
}

export function SourcesDisplay({
  sources,
  className,
}: SourcesDisplayProps) {
  if (!sources || sources.length === 0) {
    return null;
  }

  return (
    <Sources className={cn("my-3", className)}>
      <SourcesTrigger count={sources.length} />
      <SourcesContent>
        <SourcesList>
          {sources.map((source) => (
            <SourcesListItem
              key={source.index}
              href={source.url}
              title={source.title}
              index={source.index}
              favicon={source.favicon}
            />
          ))}
        </SourcesList>
      </SourcesContent>
    </Sources>
  );
}

/**
 * Inline citation component for use within text
 */
export function InlineCitationLink({
  index,
  url,
  title,
}: {
  index: number;
  url: string;
  title?: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center w-4 h-4 text-[10px] font-medium bg-accent/10 text-accent rounded hover:bg-accent/20 transition-colors"
      title={title || url}
    >
      {index}
    </a>
  );
}

export default SourcesDisplay;
