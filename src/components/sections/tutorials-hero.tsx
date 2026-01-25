"use client";

import { useRef, useEffect } from "react";
import anime from "animejs";
import { Search, BookOpen, SortDesc, Lightbulb } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TutorialsVisual } from "@/components/hero-visuals/tutorials-visual";
import { IdeaDialog } from "@/components/tutorials/idea-dialog";
import { Button } from "@/components/ui/button";
import type { SortOption } from "@/lib/content/tutorials-content";
import { cn } from "@/lib/utils";

interface TutorialsHeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalTutorials: number;
}

export function TutorialsHero({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  totalTutorials,
}: TutorialsHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Animate content entrance
    const elements = sectionRef.current.querySelectorAll(".animate-item");
    anime({
      targets: elements,
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(80),
      duration: 400,
      easing: "easeOutCubic",
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface/50 to-transparent pointer-events-none" />

      <Container size="xl" className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Content */}
          <div className="flex flex-col">
            {/* Badge */}
            <Badge
              variant="outline"
              className="animate-item text-xs border-primary/30 text-primary bg-primary/5 w-fit mb-4"
            >
              <BookOpen className="w-3 h-3 mr-1" />
              Free Tutorials
            </Badge>

            {/* Headline */}
            <h1 className="animate-item text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-6">
              Master AI &<br />
              <span className="text-gradient">automation</span> with our
              <br />
              free tutorials
            </h1>

            {/* Description */}
            <p className="animate-item text-base sm:text-lg text-text-secondary max-w-lg leading-relaxed mb-6">
              Access our growing library of {totalTutorials}+ tutorials and learn
              to automate your work and boost efficiency.
            </p>

            {/* Idea CTA */}
            <div className="animate-item mb-8">
              <IdeaDialog
                trigger={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 bg-zinc-900 text-zinc-100 border border-zinc-700 hover:bg-zinc-800 hover:border-primary/60 hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-300 dark:hover:bg-zinc-200 dark:hover:border-primary/60 transition-all duration-200"
                  >
                    <Lightbulb
                      className="w-4 h-4"
                      style={{
                        animation: 'pulse-glow 2s ease-in-out infinite'
                      }}
                    />
                    Want us to build something?
                  </Button>
                }
              />
            </div>

            {/* Search and Sort */}
            <div className="animate-item flex flex-col sm:flex-row gap-3">
              {/* Search Input */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <Input
                  type="text"
                  placeholder="Search tutorials..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className={cn(
                    "pl-10 h-11",
                    "bg-surface/50 border-border/50",
                    "focus:bg-surface focus:border-primary/50"
                  )}
                />
              </div>

              {/* Sort Dropdown */}
              <Select
                value={sortBy}
                onValueChange={(value) => onSortChange(value as SortOption)}
              >
                <SelectTrigger
                  className={cn(
                    "w-full sm:w-[180px] h-11",
                    "bg-surface/50 border-border/50",
                    "hover:bg-surface hover:border-border"
                  )}
                >
                  <SortDesc className="w-4 h-4 mr-2 text-text-muted" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="alphabetical">A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="animate-item hidden lg:block">
            <div
              className={cn(
                "relative w-full aspect-[4/3] max-w-lg ml-auto",
                "bg-surface/80 rounded-2xl border border-border/50",
                "overflow-hidden",
                "hover:border-primary/30 transition-colors duration-300"
              )}
            >
              <TutorialsVisual />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
