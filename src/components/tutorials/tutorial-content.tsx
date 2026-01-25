"use client";

import { useRef, useEffect } from "react";
import anime from "animejs";
import { cn } from "@/lib/utils";
import type { TutorialSection } from "@/lib/content/tutorials-content";

interface TutorialContentProps {
  intro: string;
  sections: TutorialSection[];
  conclusion?: string;
}

// Simple code block component (styled but no syntax highlighting to keep it simple)
function CodeBlock({ language, code }: { language: string; code: string }) {
  return (
    <div className="relative my-6 rounded-lg overflow-hidden border border-border/50 bg-[#0d0d0d]">
      {/* Language tag */}
      <div className="flex items-center justify-between px-4 py-2 bg-surface/50 border-b border-border/50">
        <span className="text-xs font-mono text-text-muted">{language}</span>
        <button
          onClick={() => navigator.clipboard.writeText(code)}
          className="text-xs text-text-muted hover:text-text-primary transition-colors"
        >
          Copy
        </button>
      </div>
      {/* Code content */}
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm font-mono text-text-secondary leading-relaxed whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}

// Section component
function ContentSection({
  section,
  index,
}: {
  section: TutorialSection;
  index: number;
}) {
  return (
    <div className="content-section mb-10">
      <h2
        id={`section-${index}`}
        className="text-xl sm:text-2xl font-semibold text-text-primary mb-4 scroll-mt-24"
      >
        {section.title}
      </h2>

      <div className="prose prose-invert max-w-none">
        <p className="text-text-secondary leading-relaxed">{section.content}</p>
      </div>

      {/* Optional image */}
      {section.image && (
        <div className="my-6 rounded-lg overflow-hidden border border-border/50">
          <img
            src={section.image}
            alt={section.title}
            className="w-full h-auto"
          />
        </div>
      )}

      {/* Optional code block */}
      {section.code && (
        <CodeBlock language={section.code.language} code={section.code.code} />
      )}
    </div>
  );
}

export function TutorialContent({
  intro,
  sections,
  conclusion,
}: TutorialContentProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll(".content-section");
    anime({
      targets: elements,
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(100, { start: 200 }),
      duration: 400,
      easing: "easeOutCubic",
    });
  }, []);

  return (
    <div ref={containerRef} className="tutorial-content">
      {/* Introduction */}
      <div className="content-section mb-10">
        <p className="text-lg text-text-secondary leading-relaxed">{intro}</p>
      </div>

      {/* Table of Contents */}
      {sections.length > 2 && (
        <div className="content-section mb-10 p-5 rounded-lg bg-surface/50 border border-border/50">
          <h3 className="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wider">
            In this tutorial
          </h3>
          <ol className="space-y-2">
            {sections.map((section, index) => (
              <li key={index}>
                <a
                  href={`#section-${index}`}
                  className={cn(
                    "text-sm text-text-secondary hover:text-primary",
                    "transition-colors flex items-center gap-2"
                  )}
                >
                  <span className="text-text-muted">{index + 1}.</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Sections */}
      {sections.map((section, index) => (
        <ContentSection key={index} section={section} index={index} />
      ))}

      {/* Conclusion */}
      {conclusion && (
        <div className="content-section mt-10 p-6 rounded-lg bg-primary/5 border border-primary/20">
          <h3 className="text-lg font-semibold text-text-primary mb-3">
            Key Takeaways
          </h3>
          <p className="text-text-secondary leading-relaxed">{conclusion}</p>
        </div>
      )}
    </div>
  );
}
