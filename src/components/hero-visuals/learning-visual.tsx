"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { BookOpen, Code, Zap, Award, TrendingUp, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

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

// Mobile-specific visual - enhanced with tool logos
function MobileLearningVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Simple staggered entrance animation
    const elements = containerRef.current.querySelectorAll(".animate-item");
    anime({
      targets: elements,
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(80),
      duration: 400,
      easing: "easeOutCubic",
    });

    // Animate the circular progress
    const progressCircle = containerRef.current.querySelector(".progress-circle");
    anime({
      targets: progressCircle,
      strokeDasharray: [`0 264`, `${85 * 2.64} 264`],
      delay: 300,
      duration: 800,
      easing: "easeOutCubic",
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
    >
      {/* Big stat */}
      <div className="animate-item text-5xl font-bold text-primary mb-1">500+</div>
      <div className="animate-item text-sm text-text-muted mb-6">Students Trained</div>

      {/* Circular progress indicator */}
      <div className="animate-item relative w-20 h-20 mb-6">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-border"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="0 264"
            className="progress-circle text-primary"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-text-primary">85%</span>
        </div>
      </div>

      {/* Tool badges row */}
      <div className="animate-item flex flex-wrap items-center justify-center gap-2 mb-5">
        {/* Supabase */}
        <div className="px-3 py-1.5 rounded-full bg-[#3ECF8E]/10 border border-[#3ECF8E]/20 flex items-center gap-1.5">
          <svg viewBox="0 0 109 113" className="w-4 h-4" fill="none">
            <path d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z" fill="url(#paint0_linear)"/>
            <path d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z" fill="url(#paint1_linear)" fillOpacity="0.2"/>
            <path d="M45.317 2.07103C48.1765 -1.53037 53.9745 0.442937 54.0434 5.041L54.4849 72.2922H9.83113C1.64038 72.2922 -2.92775 62.8321 2.1655 56.4175L45.317 2.07103Z" fill="#3ECF8E"/>
            <defs>
              <linearGradient id="paint0_linear" x1="53.9738" y1="54.974" x2="94.1635" y2="71.8295" gradientUnits="userSpaceOnUse">
                <stop stopColor="#249361"/>
                <stop offset="1" stopColor="#3ECF8E"/>
              </linearGradient>
              <linearGradient id="paint1_linear" x1="36.1558" y1="30.578" x2="54.4844" y2="65.0806" gradientUnits="userSpaceOnUse">
                <stop/>
                <stop offset="1" stopOpacity="0"/>
              </linearGradient>
            </defs>
          </svg>
          <span className="text-xs font-medium text-[#3ECF8E]">Supabase</span>
        </div>
        {/* Claude Code */}
        <div className="px-3 py-1.5 rounded-full bg-[#CC785C]/10 border border-[#CC785C]/20 flex items-center gap-1.5">
          <Terminal className="w-4 h-4 text-[#CC785C]" />
          <span className="text-xs font-medium text-[#CC785C]">Claude Code</span>
        </div>
        {/* n8n */}
        <div className="px-3 py-1.5 rounded-full bg-[#EA4B71]/10 border border-[#EA4B71]/20 flex items-center gap-1.5">
          <span className="text-xs font-bold text-[#EA4B71]">n8n</span>
        </div>
        {/* Make */}
        <div className="px-3 py-1.5 rounded-full bg-[#6D4AFF]/10 border border-[#6D4AFF]/20 flex items-center gap-1.5">
          <span className="text-xs font-bold text-[#6D4AFF]">Make</span>
        </div>
      </div>

      {/* Skill badges */}
      <div className="animate-item flex flex-wrap justify-center gap-2">
        <span className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">
          AI Agents
        </span>
        <span className="px-3 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-medium border border-accent/20">
          Automation
        </span>
        <span className="px-3 py-1.5 rounded-full bg-success/10 text-success text-xs font-medium border border-success/20">
          No-Code
        </span>
      </div>
    </div>
  );
}

// Desktop visual - detailed learning dashboard
function DesktopLearningVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Animate header
    const header = containerRef.current.querySelector(".visual-header");
    anime({
      targets: header,
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 400,
      easing: "easeOutCubic",
    });

    // Animate trophy icon
    const trophy = containerRef.current.querySelector(".trophy-icon");
    anime({
      targets: trophy,
      opacity: [0, 1],
      scale: [0.8, 1],
      delay: 100,
      duration: 400,
      easing: "easeOutCubic",
    });

    // Animate progress cards with stagger
    const progressCards = containerRef.current.querySelectorAll(".skill-progress");
    anime({
      targets: progressCards,
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(80, { start: 200 }),
      duration: 400,
      easing: "easeOutCubic",
    });

    // Animate progress bar fills from 0 to their values
    const progressBarFills = containerRef.current.querySelectorAll(".progress-bar-fill");
    progressBarFills.forEach((bar, index) => {
      const targetWidth = bar.getAttribute("data-value") || "0";
      anime({
        targets: bar,
        width: ["0%", `${targetWidth}%`],
        delay: 400 + (index * 100),
        duration: 600,
        easing: "easeOutCubic",
      });
    });

    // Animate achievement cards
    const cards = containerRef.current.querySelectorAll(".achievement-card");
    anime({
      targets: cards,
      opacity: [0, 1],
      translateY: [10, 0],
      delay: anime.stagger(80, { start: 520 }),
      duration: 400,
      easing: "easeOutCubic",
    });

    // Final element - growth indicator with completion feel
    const growth = containerRef.current.querySelector(".growth-indicator");
    anime({
      targets: growth,
      opacity: [0, 1],
      translateY: [10, 0],
      scale: [0.95, 1],
      delay: 800,
      duration: 450,
      easing: "easeOutBack",
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col justify-between p-4 sm:p-5 lg:p-6"
    >
      {/* Header with Trophy */}
      <div className="visual-header flex items-center justify-between opacity-0">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-text-primary">
            Your Learning Journey
          </h3>
          <p className="text-xs sm:text-sm text-text-muted">Keep up the great work!</p>
        </div>
        <div className="trophy-icon w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center opacity-0">
          <Award className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
        </div>
      </div>

      {/* Skills Progress */}
      <div className="space-y-2 sm:space-y-3">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div
              key={skill.name}
              className="skill-progress p-3 sm:p-4 rounded-xl bg-surface border border-border opacity-0"
            >
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div
                    className={cn(
                      "w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0",
                      index === 0 && "bg-primary/10",
                      index === 1 && "bg-accent/10",
                      index === 2 && "bg-success/10"
                    )}
                  >
                    <Icon className={cn("w-4 h-4 sm:w-5 sm:h-5", skill.color)} />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-medium text-text-primary">
                      {skill.name}
                    </h4>
                    <p className="text-[10px] sm:text-xs text-text-muted">In progress</p>
                  </div>
                </div>
                <span className="text-base sm:text-lg font-bold text-primary">
                  {skill.progress}%
                </span>
              </div>
              <div className="h-1.5 sm:h-2 rounded-full bg-border overflow-hidden">
                <div
                  className="progress-bar-fill h-full rounded-full bg-primary"
                  data-value={skill.progress}
                  style={{ width: 0 }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Achievement Stats */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {achievements.map((achievement) => (
          <div
            key={achievement.label}
            className="achievement-card p-2 sm:p-3 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 text-center opacity-0"
          >
            <div className="text-lg sm:text-2xl font-bold text-primary mb-0.5 sm:mb-1">
              {achievement.value}
            </div>
            <div className="text-[10px] sm:text-xs text-text-muted leading-tight">
              {achievement.label}
            </div>
          </div>
        ))}
      </div>

      {/* Growth Indicator */}
      <div className="growth-indicator flex items-center gap-2 text-xs sm:text-sm text-success p-2 sm:p-3 rounded-lg bg-success/5 border border-success/20 opacity-0">
        <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        <span className="font-medium">+23% improvement this month</span>
      </div>
    </div>
  );
}

export function LearningVisual() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return <MobileLearningVisual />;
  }

  return <DesktopLearningVisual />;
}
