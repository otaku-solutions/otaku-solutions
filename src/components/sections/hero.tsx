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

// Mode Toggle Component - responsive design
function ModeToggle({
  mode,
  setMode,
}: {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
}) {
  return (
    <ToggleGroup
      type="single"
      value={mode}
      onValueChange={(value) => {
        if (value) setMode(value as ViewMode);
      }}
      className="gap-1.5 sm:gap-2"
    >
      <ToggleGroupItem
        value="educate"
        aria-label="Educate mode"
        className="h-10 sm:h-12 lg:h-14 px-3 sm:px-5 lg:px-8 text-sm sm:text-base font-medium border border-border rounded-lg data-[state=on]:bg-primary data-[state=on]:text-white data-[state=on]:border-primary"
      >
        <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2" />
        <span className="hidden sm:inline">Educate</span>
      </ToggleGroupItem>
      <ToggleGroupItem
        value="consult"
        aria-label="Consult mode"
        className="h-10 sm:h-12 lg:h-14 px-3 sm:px-5 lg:px-8 text-sm sm:text-base font-medium border border-border rounded-lg data-[state=on]:bg-primary data-[state=on]:text-white data-[state=on]:border-primary"
      >
        <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2" />
        <span className="hidden sm:inline">Consult</span>
      </ToggleGroupItem>
      <ToggleGroupItem
        value="build"
        aria-label="Build mode"
        className="h-10 sm:h-12 lg:h-14 px-3 sm:px-5 lg:px-8 text-sm sm:text-base font-medium border border-border rounded-lg data-[state=on]:bg-primary data-[state=on]:text-white data-[state=on]:border-primary"
      >
        <Wrench className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2" />
        <span className="hidden sm:inline">Build</span>
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

export function Hero() {
  const { mode, setMode } = useMode();

  const currentContent = content[mode];
  const VisualComponent = visualComponents[mode];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-16 lg:py-8">
      <div className="max-w-7xl w-full">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          {/* Left Column: Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Mode Toggle - Desktop: Above headline, Mobile: After description */}
            <div className="hidden lg:flex mb-12 justify-start">
              <ModeToggle mode={mode} setMode={setMode} />
            </div>

            {/* Content */}
            <div className="space-y-4 sm:space-y-6">
              <h1
                key={currentContent.headline}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-text-primary tracking-tight animate-fade-in"
              >
                {currentContent.headline}
              </h1>

              <p
                key={currentContent.description}
                className="text-base sm:text-lg md:text-xl text-text-secondary max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                {currentContent.description}
              </p>

              {/* Mode Toggle - Mobile: After description, before CTA */}
              <div className="flex lg:hidden justify-center pt-2 pb-4">
                <ModeToggle mode={mode} setMode={setMode} />
              </div>

              <a
                href={currentContent.ctaLink}
                className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 bg-primary text-white font-medium rounded-full hover:bg-primary/90 transition-colors duration-200 text-sm sm:text-base"
              >
                {currentContent.cta}
              </a>
            </div>
          </div>

          {/* Right Column: Visual */}
          <div className="flex-1 w-full max-w-md sm:max-w-lg lg:max-w-none">
            <div
              key={mode}
              className="w-full h-[350px] sm:h-[450px] lg:h-[600px] card-glow overflow-hidden animate-fade-in"
            >
              <VisualComponent />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
