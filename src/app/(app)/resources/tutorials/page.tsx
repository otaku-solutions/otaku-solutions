"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { TutorialsHero } from "@/components/sections/tutorials-hero";
import { TutorialFilters } from "@/components/tutorials/tutorial-filters";
import { TutorialsGrid } from "@/components/tutorials/tutorials-grid";
import {
  tutorials,
  type TutorialCategory,
  type SortOption,
} from "@/lib/content/tutorials-content";
import { IdeasList } from "@/components/tutorials/ideas-list";
import { IdeaDialog } from "@/components/tutorials/idea-dialog";
import { Lightbulb } from "lucide-react";

export default function TutorialsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<TutorialCategory | "all">("all");
  const [sortBy, setSortBy] = useState<SortOption>("popular");

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <TutorialsHero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalTutorials={tutorials.length}
        />

        {/* Tutorials Section */}
        <section className="py-20 sm:py-24 border-t border-border/50">
          <Container size="xl">
            {/* Filters */}
            <TutorialFilters
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            {/* Grid */}
            <TutorialsGrid
              tutorials={tutorials}
              activeCategory={activeCategory}
              searchQuery={searchQuery}
              sortBy={sortBy}
            />
          </Container>
        </section>

        {/* Community Ideas Section */}
        <section className="py-20 sm:py-24 border-t border-border/50 bg-surface/30">
          <Container size="xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2 flex items-center gap-3">
                  <Lightbulb
                    className="w-7 h-7 text-primary"
                    style={{
                      animation: 'pulse-glow 2s ease-in-out infinite'
                    }}
                  />
                  Community Ideas
                </h2>
                <p className="text-text-secondary">
                  Vote on ideas or submit your own. The best ideas get built!
                </p>
              </div>
              <IdeaDialog />
            </div>

            <IdeasList limit={6} />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
