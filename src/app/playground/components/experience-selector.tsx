"use client";

import { useRef, useEffect } from "react";
import anime from "animejs";
import { Bot, Mic } from "lucide-react";
import { ExperienceCard } from "./experience-card";
import { cn } from "@/lib/utils";
import { animationPresets } from "@/hooks/useAnime";

const EXPERIENCES = {
  chat: {
    title: "Chat Agents",
    description: "Multi-LLM chat with Google Workspace tools",
    icon: Bot,
    useCases: [
      "Search and analyze your emails",
      "Read and summarize documents",
      "Get help with code and debugging",
      "Research any topic with web search",
    ],
  },
  voice: {
    title: "Voice Agent",
    description: "Hands-free voice assistant for quick tasks",
    icon: Mic,
    useCases: [
      "Manage your calendar by voice",
      "Quick questions and answers",
      "Hands-free commands while multitasking",
      "Natural conversational interface",
    ],
  },
} as const;

interface ExperienceSelectorProps {
  onSelectExperience: (type: "chat" | "voice") => void;
  className?: string;
}

export function ExperienceSelector({
  onSelectExperience,
  className,
}: ExperienceSelectorProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Animate header
    anime({
      targets: containerRef.current.querySelector(".selector-header"),
      ...animationPresets.softAppear,
      delay: 100,
    });

    // Animate cards with stagger
    anime({
      targets: containerRef.current.querySelectorAll(".experience-card"),
      ...animationPresets.cardRise,
      delay: anime.stagger(100, { start: 200 }),
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex flex-col items-center justify-center min-h-[70vh] p-6 md:p-8",
        className
      )}
    >
      {/* Header */}
      <div className="selector-header text-center mb-12 opacity-0">
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
          AI Playground
        </h1>
        <p className="text-text-secondary text-lg max-w-md mx-auto">
          Choose how you want to interact with AI
        </p>
      </div>

      {/* Experience Cards - Split Screen */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {(Object.keys(EXPERIENCES) as Array<keyof typeof EXPERIENCES>).map(
          (key) => {
            const exp = EXPERIENCES[key];
            return (
              <ExperienceCard
                key={key}
                type={key}
                title={exp.title}
                description={exp.description}
                icon={<exp.icon className="w-8 h-8" />}
                useCases={exp.useCases}
                onClick={() => onSelectExperience(key)}
                className="experience-card opacity-0"
              />
            );
          }
        )}
      </div>

      {/* Footer hint */}
      <p className="text-text-muted text-sm mt-8 text-center opacity-60">
        You can switch between experiences anytime using the header toggle
      </p>
    </div>
  );
}
