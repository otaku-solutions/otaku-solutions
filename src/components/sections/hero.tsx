"use client";

import { useMode, type ViewMode } from "@/contexts/mode-context";
import { LearningVisual } from "@/components/hero-visuals/learning-visual";
import { StrategyVisual } from "@/components/hero-visuals/strategy-visual";
import { BuildingVisual } from "@/components/hero-visuals/building-visual";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { BookOpen, Lightbulb, Wrench } from "lucide-react";

interface ViewContent {
  headline: string;
  description: string;
  cta: string;
  ctaLink: string;
}

const content: Record<ViewMode, ViewContent> = {
  educate: {
    headline: "Upskill in AI & Automation",
    description:
      "From fundamentals to advanced workflows — hands-on training for individuals and teams. No-code, AI agents, and automation platforms demystified.",
    cta: "Explore Courses",
    ctaLink: "/individual",
  },
  consult: {
    headline: "Strategic Guidance for Your Operations",
    description:
      "Tool audits, process mapping, and expert advice to help you identify what's worth automating — and what's not. Cut through the noise.",
    cta: "Book a Session",
    ctaLink: "/#contact",
  },
  build: {
    headline: "We Build What You Need, Fast",
    description:
      "MVPs, internal tools, and production-ready automations. We build solutions for ourselves first, then adapt them for you — battle-tested and ready to ship.",
    cta: "Start a Project",
    ctaLink: "/#contact",
  },
};

// Visual component mapping
const visualComponents = {
  educate: LearningVisual,
  consult: StrategyVisual,
  build: BuildingVisual,
};

export function Hero() {
  const { mode, setMode } = useMode();

  const currentContent = content[mode];
  const VisualComponent = visualComponents[mode];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-7xl w-full">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Column: Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Mode Toggle Group */}
            <div className="mb-12 flex justify-center lg:justify-start">
              <ToggleGroup
                type="single"
                value={mode}
                onValueChange={(value) => {
                  if (value) setMode(value as ViewMode);
                }}
                className="gap-2"
              >
                <ToggleGroupItem
                  value="educate"
                  aria-label="Educate mode"
                  className="h-14 px-8 text-base font-medium border border-border rounded-lg data-[state=on]:bg-primary data-[state=on]:text-white data-[state=on]:border-primary"
                >
                  <BookOpen className="w-5 h-5 mr-2" />
                  Educate
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="consult"
                  aria-label="Consult mode"
                  className="h-14 px-8 text-base font-medium border border-border rounded-lg data-[state=on]:bg-primary data-[state=on]:text-white data-[state=on]:border-primary"
                >
                  <Lightbulb className="w-5 h-5 mr-2" />
                  Consult
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="build"
                  aria-label="Build mode"
                  className="h-14 px-8 text-base font-medium border border-border rounded-lg data-[state=on]:bg-primary data-[state=on]:text-white data-[state=on]:border-primary"
                >
                  <Wrench className="w-5 h-5 mr-2" />
                  Build
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h1
                key={currentContent.headline}
                className="text-4xl md:text-6xl font-semibold text-text-primary tracking-tight animate-fade-in"
              >
                {currentContent.headline}
              </h1>

              <p
                key={currentContent.description}
                className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed"
              >
                {currentContent.description}
              </p>

              <a
                href={currentContent.ctaLink}
                className="inline-block mt-4 px-8 py-3 bg-primary text-white font-medium rounded-full hover:bg-primary/90 transition-colors duration-200"
              >
                {currentContent.cta}
              </a>
            </div>
          </div>

          {/* Right Column: Visual */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none">
            <div
              key={mode}
              className="w-full h-[500px] lg:h-[600px] card-glow overflow-hidden animate-fade-in"
            >
              <VisualComponent />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
