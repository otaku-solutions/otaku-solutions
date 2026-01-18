"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import anime from "animejs";
import {
  Webhook,
  Brain,
  GitBranch,
  Mail,
  Database,
  CheckCircle,
  Lock,
  BookOpen,
  Cpu,
  Sparkles,
  Search,
  AlertTriangle,
  TrendingUp,
  Award,
} from "lucide-react";
import { cn } from "@/lib/utils";

// =============================================================================
// 1. SOLUTIONS (BUILD) - WorkflowPipeline
// =============================================================================

interface WorkflowNode {
  id: string;
  x: number;
  y: number;
  icon: typeof Webhook;
  label: string;
}

interface WorkflowEdge {
  from: string;
  to: string;
  path: string;
}

export function BuilderCanvas() {
  const [isHovering, setIsHovering] = useState(false);
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [packets, setPackets] = useState<{ id: number; x: number; y: number; color: string; opacity: number }[]>([]);
  const [logMessages, setLogMessages] = useState<string[]>([]);
  const animationRef = useRef<anime.AnimeInstance | null>(null);
  const packetIdRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isRunningRef = useRef(false);

  const nodes: WorkflowNode[] = [
    { id: "trigger", x: 8, y: 50, icon: Webhook, label: "Trigger" },
    { id: "ai", x: 35, y: 50, icon: Brain, label: "AI Agent" },
    { id: "condition", x: 62, y: 50, icon: GitBranch, label: "Route" },
    { id: "email", x: 88, y: 25, icon: Mail, label: "Email" },
    { id: "db", x: 88, y: 75, icon: Database, label: "Save" },
  ];

  const edges: WorkflowEdge[] = [
    { from: "trigger", to: "ai", path: "M 12% 50% L 31% 50%" },
    { from: "ai", to: "condition", path: "M 39% 50% L 58% 50%" },
    { from: "condition", to: "email", path: "M 66% 50% Q 77% 50% 84% 25%" },
    { from: "condition", to: "db", path: "M 66% 50% Q 77% 50% 84% 75%" },
  ];

  const runWorkflow = useCallback(() => {
    if (isRunningRef.current) return;
    isRunningRef.current = true;

    setLogMessages([]);
    setActiveNode(null);
    setPackets([]);

    const timeline = anime.timeline({
      easing: "easeInOutQuad",
    });

    // Step 1: Trigger activates
    timeline.add({
      duration: 300,
      begin: () => {
        setActiveNode("trigger");
        setLogMessages(["→ Webhook received"]);
      },
    });

    // Step 2: Packet travels to AI
    timeline.add({
      duration: 400,
      begin: () => {
        const id = packetIdRef.current++;
        setPackets([{ id, x: 12, y: 50, color: "var(--success)", opacity: 1 }]);
      },
      update: (anim) => {
        const progress = anim.progress / 100;
        const newX = 12 + progress * 19;
        setPackets([{ id: 0, x: newX, y: 50, color: "var(--success)", opacity: 1 }]);
      },
      complete: () => {
        setActiveNode("ai");
        setLogMessages(prev => [...prev, "⚡ Processing with AI..."]);
      },
    });

    // Step 3: AI processing
    timeline.add({
      duration: 500,
    });

    // Step 4: Packet travels to condition
    timeline.add({
      duration: 300,
      begin: () => {
        setPackets([{ id: 1, x: 39, y: 50, color: "var(--success)", opacity: 1 }]);
      },
      update: (anim) => {
        const progress = anim.progress / 100;
        const newX = 39 + progress * 19;
        setPackets([{ id: 1, x: newX, y: 50, color: "var(--success)", opacity: 1 }]);
      },
      complete: () => {
        setActiveNode("condition");
        setLogMessages(prev => [...prev, "◇ Routing decision..."]);
      },
    });

    // Step 5: Split into two packets
    timeline.add({
      duration: 400,
      begin: () => {
        setPackets([
          { id: 2, x: 66, y: 50, color: "var(--success)", opacity: 1 },
          { id: 3, x: 66, y: 50, color: "var(--accent)", opacity: 1 },
        ]);
      },
      update: (anim) => {
        const progress = anim.progress / 100;
        const newX = 66 + progress * 18;
        setPackets([
          { id: 2, x: newX, y: 50 - progress * 25, color: "var(--success)", opacity: 1 },
          { id: 3, x: newX, y: 50 + progress * 25, color: "var(--accent)", opacity: 1 },
        ]);
      },
      complete: () => {
        setActiveNode("email");
        setLogMessages(prev => [...prev, "✓ Email sent", "✓ Data saved"]);
        setPackets([]);
      },
    });

    // Step 6: Reset after delay
    timeline.add({
      duration: 800,
      complete: () => {
        setActiveNode(null);
        isRunningRef.current = false;
      },
    });

    animationRef.current = timeline;
  }, []);

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;

    if (isHovering) {
      runWorkflow();
      intervalId = setInterval(() => {
        if (!isRunningRef.current) {
          runWorkflow();
        }
      }, 500);
    } else {
      if (animationRef.current) {
        animationRef.current.pause();
      }
      isRunningRef.current = false;
      setActiveNode(null);
      setPackets([]);
      setLogMessages([]);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (animationRef.current) {
        animationRef.current.pause();
      }
    };
  }, [isHovering, runWorkflow]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-surface-light dark:bg-zinc-900/50 rounded-md relative overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* SVG Edges */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="edge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" className="[stop-color:var(--success)]" stopOpacity="0.3" />
            <stop offset="100%" className="[stop-color:var(--accent)]" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {edges.map((edge) => (
          <path
            key={`${edge.from}-${edge.to}`}
            d={edge.path}
            className={cn("stroke-1 fill-none stroke-border dark:stroke-zinc-700", isHovering && "dark:stroke-zinc-600")}
            strokeDasharray={isHovering ? "4 4" : "none"}
          />
        ))}
      </svg>

      {/* Data Packets */}
      {packets.map((packet) => (
        <div
          key={packet.id}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${packet.x}%`,
            top: `${packet.y}%`,
            backgroundColor: packet.color,
            opacity: packet.opacity,
            transform: "translate(-50%, -50%)",
            boxShadow: `0 0 8px ${packet.color}`,
          }}
        />
      ))}

      {/* Nodes */}
      {nodes.map((node) => {
        const isActive = activeNode === node.id;
        const Icon = node.icon;

        return (
          <div
            key={node.id}
            data-node={node.id}
            className={cn(
              "absolute w-7 h-7 rounded-lg border flex items-center justify-center transition-all duration-200 bg-surface dark:bg-zinc-950",
              isActive
                ? "border-success text-success shadow-[0_0_12px_rgba(34,197,94,0.4)] scale-110"
                : "border-border dark:border-zinc-700 text-text-muted dark:text-zinc-500"
            )}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <Icon className="w-3.5 h-3.5" />
          </div>
        );
      })}

      {/* Mini Console Log */}
      {isHovering && logMessages.length > 0 && (
        <div className="absolute bottom-1 left-1 right-1 bg-surface dark:bg-black/80 rounded text-[7px] font-mono text-text-muted dark:text-zinc-400 p-1 max-h-8 overflow-hidden border border-border dark:border-transparent">
          {logMessages.slice(-2).map((msg, i) => (
            <div key={i} className={cn(msg.startsWith("✓") ? "text-success" : "")}>
              {msg}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 2. ACADEMY (EDUCATE) - AcademyProgress
// =============================================================================

interface CourseModule {
  id: number;
  title: string;
  icon: typeof BookOpen;
  status: "completed" | "in-progress" | "locked";
  progress?: number;
}

const initialModules: CourseModule[] = [
  { id: 1, title: "Basics", icon: BookOpen, status: "completed" },
  { id: 2, title: "Agents", icon: Cpu, status: "in-progress", progress: 65 },
  { id: 3, title: "Auto", icon: Sparkles, status: "locked" },
];

export function TrainingTerminal() {
  const [isHovering, setIsHovering] = useState(false);
  const [modules, setModules] = useState<CourseModule[]>(initialModules);
  const [showToast, setShowToast] = useState(false);
  const animationRef = useRef<anime.AnimeInstance | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (isHovering && !hasAnimatedRef.current) {
      hasAnimatedRef.current = true;

      // Find the in-progress module
      const inProgressIdx = 1; // We know it's index 1

      // Animate progress to 100
      const progressObj = { val: 65 };
      animationRef.current = anime({
        targets: progressObj,
        val: 100,
        round: 1,
        duration: 800,
        easing: "easeOutExpo",
        update: () => {
          setModules(prev =>
            prev.map((m, i) =>
              i === inProgressIdx ? { ...m, progress: Math.round(progressObj.val) } : m
            )
          );
        },
        complete: () => {
          // Mark as completed and unlock next
          setModules(prev =>
            prev.map((m, i) => {
              if (i === inProgressIdx) return { ...m, status: "completed" as const, progress: 100 };
              if (i === inProgressIdx + 1 && m.status === "locked") {
                return { ...m, status: "in-progress" as const, progress: 0 };
              }
              return m;
            })
          );
          setShowToast(true);
          setTimeout(() => setShowToast(false), 1500);
        },
      });
    } else if (!isHovering) {
      // Reset on mouse leave
      if (animationRef.current) {
        animationRef.current.pause();
      }
      hasAnimatedRef.current = false;
      setModules(initialModules);
      setShowToast(false);
    }

    return () => {
      if (animationRef.current) {
        animationRef.current.pause();
      }
    };
  }, [isHovering]);

  return (
    <div
      className="w-full h-full bg-surface-light dark:bg-zinc-900/50 rounded-md p-2 relative overflow-hidden cursor-pointer flex gap-2"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Module List */}
      <div className="flex-1 flex flex-col gap-1">
        {modules.map((module) => {
          const _Icon = module.icon;
          const isCompleted = module.status === "completed";
          const isInProgress = module.status === "in-progress";
          const isLocked = module.status === "locked";

          return (
            <div
              key={module.id}
              className={cn(
                "flex items-center gap-1.5 px-1.5 py-1 rounded text-[8px] font-mono transition-all duration-300",
                isCompleted && "bg-success/10 text-success",
                isInProgress && "bg-primary/10 text-primary",
                isLocked && "bg-surface dark:bg-zinc-800/50 text-text-muted dark:text-zinc-600"
              )}
            >
              {/* Progress Ring or Icon */}
              <div className="relative w-4 h-4 flex items-center justify-center">
                {isCompleted ? (
                  <CheckCircle className="w-3 h-3 text-success" />
                ) : isInProgress ? (
                  <svg className="w-4 h-4 -rotate-90">
                    <circle
                      cx="8"
                      cy="8"
                      r="6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeOpacity="0.2"
                    />
                    <circle
                      cx="8"
                      cy="8"
                      r="6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray={`${(module.progress || 0) * 0.377} 100`}
                      strokeLinecap="round"
                      className="transition-all duration-150"
                    />
                  </svg>
                ) : (
                  <Lock className="w-3 h-3" />
                )}
              </div>

              <span className="flex-1">{module.title}</span>

              {isInProgress && (
                <span className="text-[7px] opacity-60">{module.progress}%</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Achievement Badge */}
      <div
        className={cn(
          "w-10 flex flex-col items-center justify-center rounded bg-surface dark:bg-zinc-800/50 transition-all duration-500",
          isHovering && "bg-primary/10"
        )}
      >
        <Award
          className={cn(
            "w-5 h-5 transition-all duration-500",
            isHovering ? "text-primary scale-110" : "text-text-muted dark:text-zinc-600"
          )}
        />
        <span className="text-[6px] font-mono text-text-muted dark:text-zinc-500 mt-0.5">CERT</span>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="absolute top-1 right-1 bg-success/90 text-white text-[7px] font-bold px-1.5 py-0.5 rounded animate-pulse">
          +XP Unlocked!
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 3. STRATEGY (STRATEGIZE) - IntelligenceMap
// =============================================================================

interface SatelliteNode {
  id: string;
  label: string;
  icon: typeof Search;
  angle: number;
  insight?: string;
}

export function StrategyNetwork() {
  const [isHovering, setIsHovering] = useState(false);
  const [activeInsights, setActiveInsights] = useState<string[]>([]);
  const radarAngleRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const radarRef = useRef<HTMLDivElement>(null);

  const satellites: SatelliteNode[] = [
    { id: "audit", label: "Audit", icon: Search, angle: 0, insight: "3 gaps found" },
    { id: "workflow", label: "Flows", icon: GitBranch, angle: 60 },
    { id: "data", label: "Data", icon: Database, angle: 120 },
    { id: "ai", label: "AI", icon: Sparkles, angle: 180, insight: "47% potential" },
    { id: "bottleneck", label: "Issues", icon: AlertTriangle, angle: 240 },
    { id: "scale", label: "Scale", icon: TrendingUp, angle: 300, insight: "2x opportunity" },
  ];

  const getSatellitePosition = (angle: number, radius: number = 38) => {
    const radian = (angle - 90) * (Math.PI / 180);
    return {
      x: 50 + Math.cos(radian) * radius,
      y: 50 + Math.sin(radian) * radius,
    };
  };

  // Radar sweep animation using refs instead of state
  useEffect(() => {
    const animate = () => {
      radarAngleRef.current = (radarAngleRef.current + (isHovering ? 3 : 0.5)) % 360;
      if (radarRef.current) {
        // Use CSS variable for accent color with appropriate opacity
        radarRef.current.style.background = `conic-gradient(from ${radarAngleRef.current}deg at 50% 50%, transparent 0deg, color-mix(in srgb, var(--accent) ${isHovering ? 15 : 5}%, transparent) 30deg, transparent 60deg)`;
      }
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isHovering]);

  // Show insights on hover
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isHovering) {
      timer = setTimeout(() => {
        setActiveInsights(["audit", "ai", "scale"]);
      }, 400);
    } else {
      setActiveInsights([]);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isHovering]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-surface-light dark:bg-zinc-900/50 rounded-md relative overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Radar Sweep */}
      <div
        ref={radarRef}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {satellites.map((sat) => {
          const pos = getSatellitePosition(sat.angle);
          return (
            <line
              key={sat.id}
              x1="50%"
              y1="50%"
              x2={`${pos.x}%`}
              y2={`${pos.y}%`}
              className={cn(
                "transition-all duration-300",
                isHovering ? "stroke-accent/30" : "stroke-border dark:stroke-zinc-800"
              )}
              strokeWidth="1"
              strokeDasharray={isHovering ? "2 2" : "none"}
            />
          );
        })}
      </svg>

      {/* Center Hub */}
      <div
        className={cn(
          "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 bg-surface dark:bg-zinc-950",
          isHovering
            ? "border-accent shadow-[0_0_15px_rgba(34,211,238,0.4)] scale-110"
            : "border-border dark:border-zinc-700"
        )}
      >
        <Cpu className={cn("w-4 h-4 transition-colors", isHovering ? "text-accent" : "text-text-muted dark:text-zinc-500")} />
      </div>

      {/* Satellite Nodes */}
      {satellites.map((sat) => {
        const pos = getSatellitePosition(sat.angle);
        const Icon = sat.icon;
        const hasInsight = activeInsights.includes(sat.id);

        return (
          <div key={sat.id}>
            {/* Node */}
            <div
              className={cn(
                "absolute w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-300 bg-surface dark:bg-zinc-950",
                isHovering ? "border-accent/50 text-accent" : "border-border dark:border-zinc-700 text-text-muted dark:text-zinc-600"
              )}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <Icon className="w-2.5 h-2.5" />
            </div>

            {/* Insight Card */}
            {hasInsight && sat.insight && (
              <div
                className="absolute bg-surface dark:bg-black/90 border border-accent/30 rounded px-1 py-0.5 text-[6px] font-mono text-accent whitespace-nowrap animate-pulse"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y + 8}%`,
                  transform: "translateX(-50%)",
                }}
              >
                {sat.insight}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
