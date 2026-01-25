"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import {
  Bot,
  Code,
  FileSpreadsheet,
  FileText,
  Youtube,
  Linkedin,
  Search,
  MessageSquare,
  Zap,
  Link,
  GitBranch,
  Table,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

interface ToolIcon {
  name: string;
  icon: typeof Bot | "custom";
  color: string;
  bgColor: string;
  customIcon?: React.ReactNode;
}

const toolIcons: ToolIcon[] = [
  {
    name: "AI Agents",
    icon: Bot,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
  {
    name: "OpenAI",
    icon: "custom",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    customIcon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-400" fill="currentColor">
        <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08-4.778 2.758a.795.795 0 0 0-.392.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z"/>
      </svg>
    ),
  },
  {
    name: "Make",
    icon: "custom",
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
    customIcon: (
      <span className="text-sm font-bold text-violet-400">M</span>
    ),
  },
  {
    name: "Zapier",
    icon: Zap,
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
  },
  {
    name: "n8n",
    icon: GitBranch,
    color: "text-red-400",
    bgColor: "bg-red-500/10",
  },
  {
    name: "Airtable",
    icon: Table,
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
  },
  {
    name: "Notion",
    icon: FileText,
    color: "text-neutral-300",
    bgColor: "bg-neutral-500/10",
  },
  {
    name: "Sheets",
    icon: FileSpreadsheet,
    color: "text-green-400",
    bgColor: "bg-green-500/10",
  },
  {
    name: "YouTube",
    icon: Youtube,
    color: "text-red-400",
    bgColor: "bg-red-500/10",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    name: "Perplexity",
    icon: Search,
    color: "text-teal-400",
    bgColor: "bg-teal-500/10",
  },
  {
    name: "ChatGPT",
    icon: MessageSquare,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    name: "API",
    icon: Code,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    name: "Webhooks",
    icon: Link,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
];

function MobileTutorialsVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const icons = containerRef.current.querySelectorAll(".tool-icon");
    anime({
      targets: icons,
      opacity: [0, 1],
      scale: [0.8, 1],
      delay: anime.stagger(50, { grid: [4, 3], from: "center" }),
      duration: 400,
      easing: "easeOutCubic",
    });
  }, []);

  // Show fewer icons on mobile
  const mobileIcons = toolIcons.slice(0, 8);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col items-center justify-center p-4"
    >
      {/* Big stat */}
      <div className="text-4xl font-bold text-primary mb-1">28+</div>
      <div className="text-sm text-text-muted mb-6">Free Tutorials</div>

      {/* Icon grid */}
      <div className="grid grid-cols-4 gap-3">
        {mobileIcons.map((tool) => {
          const Icon = tool.icon;
          return (
            <div
              key={tool.name}
              className={cn(
                "tool-icon w-12 h-12 rounded-xl flex items-center justify-center",
                "border border-border/50",
                tool.bgColor
              )}
              title={tool.name}
            >
              {tool.customIcon ? (
                tool.customIcon
              ) : Icon !== "custom" ? (
                <Icon className={cn("w-5 h-5", tool.color)} />
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Category tags */}
      <div className="flex flex-wrap justify-center gap-2 mt-6">
        <span className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">
          AI & Automation
        </span>
        <span className="px-3 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-medium border border-accent/20">
          No-Code Tools
        </span>
      </div>
    </div>
  );
}

// Split icons into 3 rows for marquee effect
const row1Icons = toolIcons.slice(0, 5); // AI Agents, OpenAI, Make, Zapier, n8n
const row2Icons = toolIcons.slice(5, 10); // Airtable, Notion, Sheets, YouTube, LinkedIn
const row3Icons = toolIcons.slice(10); // Perplexity, ChatGPT, API, Webhooks

interface MarqueeRowProps {
  items: ToolIcon[];
  direction: "left" | "right";
}

function MarqueeRow({ items, direction }: MarqueeRowProps) {
  // Duplicate items for seamless looping
  const duplicatedItems = [...items, ...items];

  return (
    <div className="relative overflow-hidden w-full">
      <div
        className="flex gap-3 whitespace-nowrap"
        style={{
          animation: `${direction === "left" ? "marquee-left" : "marquee-right"} 20s linear infinite`,
          width: "max-content",
        }}
      >
        {duplicatedItems.map((tool, index) => {
          const Icon = tool.icon;
          const isSecondSet = index >= items.length;

          return (
            <div
              key={`${tool.name}-${index}`}
              className={cn(
                "tool-icon group relative flex-shrink-0",
                "w-14 h-14 lg:w-16 lg:h-16 rounded-xl",
                "flex items-center justify-center",
                "border border-border/50",
                "transition-all duration-300",
                "hover:border-primary/50 hover:scale-110",
                tool.bgColor
              )}
              title={tool.name}
              aria-hidden={isSecondSet}
            >
              {tool.customIcon ? (
                tool.customIcon
              ) : Icon !== "custom" ? (
                <Icon className={cn("w-6 h-6 lg:w-7 lg:h-7", tool.color)} />
              ) : null}

              {/* Tooltip on hover */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                <span className="px-2 py-1 rounded bg-surface text-xs text-text-primary whitespace-nowrap border border-border">
                  {tool.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DesktopTutorialsVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Fade in the container on mount
    anime({
      targets: containerRef.current,
      opacity: [0, 1],
      duration: 400,
      easing: "easeOutCubic",
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col justify-between p-5 lg:p-6"
    >
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-1">
          Learn Any Tool
        </h3>
        <p className="text-sm text-text-muted">
          Step-by-step guides for AI & automation
        </p>
      </div>

      {/* Marquee rows - main visual */}
      <div className="flex flex-col gap-3 marquee-container overflow-hidden">
        <MarqueeRow items={row1Icons} direction="left" />
        <MarqueeRow items={row2Icons} direction="right" />
        <MarqueeRow items={row3Icons} direction="left" />
      </div>

      {/* Stats footer */}
      <div className="flex items-center justify-between pt-4 border-t border-border/50">
        <div className="text-center flex-1">
          <div className="text-2xl font-bold text-primary">28+</div>
          <div className="text-xs text-text-muted">Free Tutorials</div>
        </div>
        <div className="w-px h-8 bg-border/50" />
        <div className="text-center flex-1">
          <div className="text-2xl font-bold text-accent">13</div>
          <div className="text-xs text-text-muted">Categories</div>
        </div>
        <div className="w-px h-8 bg-border/50" />
        <div className="text-center flex-1">
          <div className="text-2xl font-bold text-success">100%</div>
          <div className="text-xs text-text-muted">Free Access</div>
        </div>
      </div>
    </div>
  );
}

export function TutorialsVisual() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return <MobileTutorialsVisual />;
  }

  return <DesktopTutorialsVisual />;
}
