"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { BookOpen, Code, Zap, Award, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface SkillProgress {
  name: string;
  progress: number;
  icon: typeof BookOpen;
  color: string;
}

const skills: SkillProgress[] = [
  {
    name: "AI Fundamentals",
    progress: 85,
    icon: BookOpen,
    color: "text-primary",
  },
  {
    name: "Automation Workflows",
    progress: 72,
    icon: Zap,
    color: "text-accent",
  },
  {
    name: "No-Code Tools",
    progress: 94,
    icon: Code,
    color: "text-success",
  },
];

const achievements = [
  { label: "Courses Completed", value: "12" },
  { label: "Skills Mastered", value: "8" },
  { label: "Hours Learned", value: "156" },
];

export function LearningVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Animate progress bars
    const progressBars = containerRef.current.querySelectorAll(".skill-progress");
    anime({
      targets: progressBars,
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(150, { start: 300 }),
      duration: 600,
      easing: "easeOutExpo",
    });

    // Animate achievement cards
    const cards = containerRef.current.querySelectorAll(".achievement-card");
    anime({
      targets: cards,
      opacity: [0, 1],
      scale: [0.9, 1],
      delay: anime.stagger(100, { start: 800 }),
      duration: 500,
      easing: "easeOutBack",
    });

    // Animate trophy icon
    const trophy = containerRef.current.querySelector(".trophy-icon");
    anime({
      targets: trophy,
      opacity: [0, 1],
      scale: [0, 1],
      rotate: [0, 360],
      delay: 1200,
      duration: 800,
      easing: "easeOutElastic(1, .6)",
    });

    // Pulse animation for trophy
    anime({
      targets: trophy,
      scale: [1, 1.1, 1],
      duration: 2000,
      delay: 2000,
      loop: true,
      easing: "easeInOutQuad",
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col gap-6 p-6 lg:p-8"
    >
      {/* Header with Trophy */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            Your Learning Journey
          </h3>
          <p className="text-sm text-text-muted">Keep up the great work!</p>
        </div>
        <div className="trophy-icon opacity-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <Award className="w-6 h-6 text-primary" />
        </div>
      </div>

      {/* Skills Progress */}
      <div className="space-y-4">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div
              key={skill.name}
              className="skill-progress opacity-0 p-4 rounded-xl bg-surface border border-border hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      index === 0 && "bg-primary/10",
                      index === 1 && "bg-accent/10",
                      index === 2 && "bg-success/10"
                    )}
                  >
                    <Icon className={cn("w-5 h-5", skill.color)} />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-text-primary">
                      {skill.name}
                    </h4>
                    <p className="text-xs text-text-muted">In progress</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-primary">
                  {skill.progress}%
                </span>
              </div>
              <Progress value={skill.progress} className="h-2" />
            </div>
          );
        })}
      </div>

      {/* Achievement Stats */}
      <div className="grid grid-cols-3 gap-3 mt-auto">
        {achievements.map((achievement) => (
          <div
            key={achievement.label}
            className="achievement-card opacity-0 p-3 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 text-center"
          >
            <div className="text-2xl font-bold text-primary mb-1">
              {achievement.value}
            </div>
            <div className="text-xs text-text-muted leading-tight">
              {achievement.label}
            </div>
          </div>
        ))}
      </div>

      {/* Growth Indicator */}
      <div className="flex items-center gap-2 text-sm text-success p-3 rounded-lg bg-success/5 border border-success/20">
        <TrendingUp className="w-4 h-4" />
        <span className="font-medium">+23% improvement this month</span>
      </div>
    </div>
  );
}
