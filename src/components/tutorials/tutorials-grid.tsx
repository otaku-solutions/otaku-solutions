"use client";

import { useRef, useEffect, useMemo } from "react";
import anime from "animejs";
import { SearchX } from "lucide-react";
import { TutorialCard } from "./tutorial-card";
import type { Tutorial, TutorialCategory, SortOption } from "@/lib/content/tutorials-content";
import { sortTutorials } from "@/lib/content/tutorials-content";
import { cn } from "@/lib/utils";

interface TutorialsGridProps {
  tutorials: Tutorial[];
  activeCategory: TutorialCategory | "all";
  searchQuery: string;
  sortBy: SortOption;
}

export function TutorialsGrid({
  tutorials,
  activeCategory,
  searchQuery,
  sortBy,
}: TutorialsGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const prevKeyRef = useRef<string>("");

  // Filter and sort tutorials
  const filteredTutorials = useMemo(() => {
    let result = tutorials;

    // Filter by category
    if (activeCategory !== "all") {
      result = result.filter((t) => t.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query) ||
          t.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Sort
    return sortTutorials(result, sortBy);
  }, [tutorials, activeCategory, searchQuery, sortBy]);

  // Create a key for animation trigger
  const filterKey = `${activeCategory}-${searchQuery}-${sortBy}`;

  useEffect(() => {
    if (!gridRef.current) return;

    // Only animate if the filter has changed
    if (prevKeyRef.current === filterKey) return;
    prevKeyRef.current = filterKey;

    const cards = gridRef.current.querySelectorAll(".tutorial-card");

    // Reset and animate
    anime.set(cards, { opacity: 0, translateY: 15 });
    anime({
      targets: cards,
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(50, { start: 100 }),
      duration: 350,
      easing: "easeOutCubic",
    });
  }, [filterKey]);

  // Empty state
  if (filteredTutorials.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center mb-4">
          <SearchX className="w-8 h-8 text-text-muted" />
        </div>
        <h3 className="text-lg font-semibold text-text-primary mb-2">
          No tutorials found
        </h3>
        <p className="text-sm text-text-secondary max-w-md">
          {searchQuery
            ? `No tutorials match "${searchQuery}". Try a different search term or browse all categories.`
            : "No tutorials in this category yet. Check back soon or explore other categories."}
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Results count */}
      <div className="mb-6">
        <p className="text-sm text-text-muted">
          Showing{" "}
          <span className="text-text-primary font-medium">
            {filteredTutorials.length}
          </span>{" "}
          {filteredTutorials.length === 1 ? "tutorial" : "tutorials"}
          {activeCategory !== "all" && (
            <span>
              {" "}
              in{" "}
              <span className="text-text-primary">
                {activeCategory.replace("-", " ")}
              </span>
            </span>
          )}
        </p>
      </div>

      {/* Grid */}
      <div
        ref={gridRef}
        className={cn(
          "grid gap-8",
          "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        )}
      >
        {filteredTutorials.map((tutorial) => (
          <div key={tutorial.id} className="tutorial-card">
            <TutorialCard tutorial={tutorial} />
          </div>
        ))}
      </div>
    </div>
  );
}
