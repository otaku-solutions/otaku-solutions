"use client";

import { useRef, useEffect } from "react";
import anime from "animejs";
import {
  Bot,
  Code,
  FileSpreadsheet,
  FileText,
  Youtube,
  Linkedin,
  Search,
  MessageSquare,
  Zap,
  Link,
  GitBranch,
  Table,
  Grid,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  tutorialCategories,
  type TutorialCategory,
} from "@/lib/content/tutorials-content";

interface TutorialFiltersProps {
  activeCategory: TutorialCategory | "all";
  onCategoryChange: (category: TutorialCategory | "all") => void;
}

// Map category IDs to icons
const categoryIcons: Record<TutorialCategory | "all", typeof Bot> = {
  all: Grid,
  "automation-basics": Zap,
  "ai-agents": Bot,
  make: Zap,
  "ai-api": Code,
  zapier: Link,
  n8n: GitBranch,
  airtable: Table,
  notion: FileText,
  youtube: Youtube,
  linkedin: Linkedin,
  "google-sheets": FileSpreadsheet,
  perplexity: Search,
  chatgpt: MessageSquare,
};

export function TutorialFilters({
  activeCategory,
  onCategoryChange,
}: TutorialFiltersProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const buttons = containerRef.current.querySelectorAll("[data-slot='toggle-group-item']");
    anime({
      targets: buttons,
      opacity: [0, 1],
      translateY: [10, 0],
      delay: anime.stagger(30),
      duration: 300,
      easing: "easeOutCubic",
    });
  }, []);

  return (
    <div ref={containerRef} className="mb-10">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs uppercase tracking-wider text-text-muted font-medium">
          Categories
        </span>
        <Separator className="flex-1" />
      </div>

      {/* Scrollable filter container */}
      <ScrollArea className="w-full whitespace-nowrap -mx-4 px-4 sm:mx-0 sm:px-0">
        <ToggleGroup
          type="single"
          value={activeCategory}
          onValueChange={(value) => {
            if (value) onCategoryChange(value as TutorialCategory | "all");
          }}
          className="flex gap-2 pb-2"
        >
          {tutorialCategories.map((category) => {
            const Icon = categoryIcons[category.id];
            const isActive = activeCategory === category.id;

            return (
              <ToggleGroupItem
                key={category.id}
                value={category.id}
                aria-label={`Filter by ${category.label}`}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full",
                  "text-sm font-medium whitespace-nowrap",
                  "border transition-all duration-200",
                  "shrink-0 h-auto min-w-0",
                  "data-[state=off]:bg-surface/50 data-[state=off]:text-text-secondary data-[state=off]:border-border/50",
                  "data-[state=off]:hover:bg-surface data-[state=off]:hover:border-border data-[state=off]:hover:text-text-primary",
                  "data-[state=on]:bg-primary data-[state=on]:text-white data-[state=on]:border-primary"
                )}
              >
                <Icon className="w-4 h-4" />
                {category.label}
              </ToggleGroupItem>
            );
          })}
        </ToggleGroup>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </div>
  );
}
