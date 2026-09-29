"use client";

import Lottie from "lottie-react";
import { Brain, Code, Palette, Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Suggestion } from "@/components/ai-elements";
import aiSphereAnimation from "../../assets/ai-sphere-animation.json";

export interface WelcomeScreenProps {
  onSuggestionClick: (suggestion: string) => void;
  className?: string;
}

const suggestionGroups = [
  {
    icon: Brain,
    label: "Summary",
    highlight: "Summarize",
    items: [
      "Summarize a document",
      "Summarize a video",
      "Summarize a podcast",
      "Summarize a book",
    ],
  },
  {
    icon: Code,
    label: "Code",
    highlight: "Help me",
    items: [
      "Help me write React components",
      "Help me debug code",
      "Help me learn Python",
      "Help me learn SQL",
    ],
  },
  {
    icon: Palette,
    label: "Design",
    highlight: "Design",
    items: [
      "Design a small logo",
      "Design a hero section",
      "Design a landing page",
      "Design a social media post",
    ],
  },
  {
    icon: Search,
    label: "Research",
    highlight: "Research",
    items: [
      "Research the best practices for SEO",
      "Research the best running shoes",
      "Research the best restaurants in Paris",
      "Research the best AI tools",
    ],
  },
];

export function WelcomeScreen({ onSuggestionClick, className }: WelcomeScreenProps) {
  const [activeCategory, setActiveCategory] = useState("");

  const activeCategoryData = suggestionGroups.find((group) => group.label === activeCategory);
  const showCategorySuggestions = activeCategory !== "";

  const handleCategoryClick = (label: string) => {
    setActiveCategory(label);
  };

  const handleSuggestionClick = (suggestion: string) => {
    onSuggestionClick(suggestion);
    setActiveCategory("");
  };

  return (
    <div className={cn("flex flex-col items-center justify-center space-y-6 px-4", className)}>
      {/* Lottie Animation - Fixed: removed non-standard mask classes */}
      <div className="mx-auto hidden w-full max-w-xs md:block">
        <Lottie className="w-full" animationData={aiSphereAnimation} loop autoplay />
      </div>

      {/* Greeting - Fixed: use theme gradient, better responsive text sizing */}
      <h1 className="text-center text-xl leading-normal font-medium sm:text-2xl lg:text-4xl">
        Welcome to the Playground
        <br />
        How Can I{" "}
        <span className="text-gradient">
          Assist You Today?
        </span>
      </h1>

      {/* Suggestions - Fixed: removed absolute positioning and fixed height */}
      <div className="w-full max-w-2xl">
        {showCategorySuggestions ? (
          <div className="flex w-full flex-col space-y-2">
            {activeCategoryData?.items.map((suggestion) => (
              <Suggestion
                key={suggestion}
                highlight={activeCategoryData.highlight}
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </Suggestion>
            ))}
          </div>
        ) : (
          <div className="flex w-full flex-wrap items-center justify-center gap-2">
            {suggestionGroups.map((suggestion) => (
              <Suggestion
                key={suggestion.label}
                size="sm"
                onClick={() => handleCategoryClick(suggestion.label)}
                className="capitalize"
              >
                {suggestion.icon && <suggestion.icon className="w-4 h-4" />}
                {suggestion.label}
              </Suggestion>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
