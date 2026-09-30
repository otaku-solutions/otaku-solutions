"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check } from "lucide-react";

interface ExperienceCardProps {
  type: "chat" | "voice";
  title: string;
  description: string;
  icon: React.ReactNode;
  useCases: readonly string[];
  onClick: () => void;
  className?: string;
}

export function ExperienceCard({
  type,
  title,
  description,
  icon,
  useCases,
  onClick,
  className,
}: ExperienceCardProps) {
  return (
    <Card
      variant="glass"
      hover
      glow
      className={cn(
        "cursor-pointer transition-all duration-300 group",
        "hover:border-primary/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]",
        className
      )}
      onClick={onClick}
    >
      <CardContent className="p-8">
        {/* Icon */}
        <div
          className={cn(
            "w-16 h-16 rounded-2xl flex items-center justify-center mb-6",
            "bg-primary/10 border border-primary/20 text-primary",
            "group-hover:bg-primary/15 group-hover:border-primary/30 transition-colors duration-300"
          )}
        >
          {icon}
        </div>

        {/* Title & Description */}
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          {title}
        </h3>
        <p className="text-text-secondary text-sm mb-6">{description}</p>

        {/* Use Cases */}
        <div className="space-y-3 mb-8">
          {useCases.map((useCase, i) => (
            <div key={i} className="flex items-start gap-3 text-sm">
              <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3 text-accent" />
              </div>
              <span className="text-text-secondary">{useCase}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Button
          className="w-full gap-2 group-hover:gap-3 transition-all duration-300"
          size="lg"
        >
          Start {type === "chat" ? "Chat" : "Voice"}
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Button>
      </CardContent>
    </Card>
  );
}
