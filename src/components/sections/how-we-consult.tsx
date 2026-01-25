"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import {
  Phone,
  Search,
  Map,
  Handshake,
  Clock,
  FileText,
  CheckCircle2,
  ChevronRight,
  Repeat,
  DollarSign,
  Users,
  Zap,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Process step data
const processSteps = [
  {
    id: "discovery",
    title: "Discovery",
    subtitle: "30-min call",
    description:
      "We start with a focused conversation to understand your challenges, goals, and current tech stack.",
    icon: Phone,
    deliverables: ["Pain points identified", "Goals clarified", "Scope defined"],
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
  },
  {
    id: "assessment",
    title: "Assessment",
    subtitle: "1-2 weeks",
    description:
      "We audit your existing tools, workflows, and processes to identify automation opportunities.",
    icon: Search,
    deliverables: ["Tool audit report", "Process mapping", "Gap analysis"],
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },
  {
    id: "strategy",
    title: "Strategy",
    subtitle: "Custom roadmap",
    description:
      "We deliver a prioritized roadmap with clear recommendations, ROI estimates, and implementation paths.",
    icon: Map,
    deliverables: ["Prioritized roadmap", "ROI projections", "Tech recommendations"],
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
  },
  {
    id: "support",
    title: "Support",
    subtitle: "Ongoing",
    description:
      "We stay with you through implementation, providing guidance, vendor selection help, and course corrections.",
    icon: Handshake,
    deliverables: ["Implementation guidance", "Vendor evaluation", "Progress reviews"],
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
  },
];

// Diagnostic questions data
const diagnosticQuestions = [
  {
    id: "repetitive-tasks",
    question: "Is your team spending too much time on repetitive tasks?",
    icon: Repeat,
    approach:
      "We identify which tasks can be automated with existing tools, which need custom solutions, and which should stay manual. Most teams save 10-20 hours per week.",
    stat: "10-20 hrs",
    statLabel: "avg. weekly savings",
  },
  {
    id: "tool-sprawl",
    question: "Are you paying for tools you don't fully use?",
    icon: DollarSign,
    approach:
      "Our tech stack audit reveals redundancies, underutilized features, and opportunities to consolidate. Clients typically reduce tool spend by 20-40%.",
    stat: "20-40%",
    statLabel: "avg. cost reduction",
  },
  {
    id: "scaling-team",
    question: "Is scaling your operations requiring too many new hires?",
    icon: Users,
    approach:
      "We help you scale through smart automation before adding headcount. AI agents and workflows can handle the work of 2-3 additional team members.",
    stat: "2-3x",
    statLabel: "capacity increase",
  },
  {
    id: "ai-overwhelm",
    question: "Overwhelmed by all the AI options out there?",
    icon: Zap,
    approach:
      "We cut through the noise. Not every problem needs AI—we help you identify where AI actually adds value and which solutions are mature enough for production.",
    stat: "80%",
    statLabel: "of AI hype is noise",
  },
];

// Process Step Card Component
function ProcessStepCard({
  step,
  index,
  isActive,
  onClick,
}: {
  step: (typeof processSteps)[0];
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  const Icon = step.icon;

  return (
    <button
      onClick={onClick}
      className={cn(
        "process-card relative text-left p-4 sm:p-5 rounded-xl border transition-all duration-300",
        "hover:scale-[1.02] active:scale-[0.98]",
        isActive
          ? `${step.bgColor} ${step.borderColor} border-2`
          : "bg-card border-border hover:border-foreground/20"
      )}
    >
      {/* Step number */}
      <div
        className={cn(
          "absolute -top-3 -left-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold",
          isActive ? `${step.bgColor} ${step.color}` : "bg-muted text-muted-foreground"
        )}
      >
        {index + 1}
      </div>

      {/* Icon and title row */}
      <div className="flex items-start gap-3 mb-3">
        <div
          className={cn(
            "shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center",
            isActive ? step.bgColor : "bg-muted"
          )}
        >
          <Icon className={cn("w-4 h-4 sm:w-5 sm:h-5", isActive ? step.color : "text-muted-foreground")} />
        </div>
        <div>
          <h4 className="font-semibold text-foreground">{step.title}</h4>
          <p className={cn("text-xs", isActive ? step.color : "text-muted-foreground")}>
            {step.subtitle}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{step.description}</p>

      {/* Deliverables - only show when active */}
      <div
        className={cn(
          "space-y-2 overflow-hidden transition-all duration-300",
          isActive ? "max-h-48 sm:max-h-40 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <p className="text-xs font-medium text-foreground/70 uppercase tracking-wider">
          Deliverables
        </p>
        {step.deliverables.map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <CheckCircle2 className={cn("w-3.5 h-3.5", step.color)} />
            <span className="text-foreground/80">{item}</span>
          </div>
        ))}
      </div>

      {/* Expand indicator */}
      <div
        className={cn(
          "absolute bottom-4 right-4 transition-transform duration-300",
          isActive && "rotate-90"
        )}
      >
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </div>
    </button>
  );
}

// Diagnostic Question Card Component
function DiagnosticCard({
  question,
  isExpanded,
  onClick,
}: {
  question: (typeof diagnosticQuestions)[0];
  isExpanded: boolean;
  onClick: () => void;
}) {
  const Icon = question.icon;

  return (
    <button
      onClick={onClick}
      className={cn(
        "diagnostic-card relative text-left p-4 sm:p-5 rounded-xl border transition-all duration-300 w-full",
        "hover:scale-[1.01] active:scale-[0.99]",
        isExpanded
          ? "bg-primary/5 border-primary/30 border-2"
          : "bg-card border-border hover:border-foreground/20"
      )}
    >
      {/* Question row */}
      <div className="flex items-start gap-3 mb-3">
        <div
          className={cn(
            "shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center",
            isExpanded ? "bg-primary/10" : "bg-muted"
          )}
        >
          <Icon
            className={cn("w-4 h-4", isExpanded ? "text-primary" : "text-muted-foreground")}
          />
        </div>
        <p className="font-medium text-foreground text-sm leading-snug pt-1">
          {question.question}
        </p>
      </div>

      {/* Approach - only show when expanded */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          isExpanded ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="pt-3 border-t border-border/50">
          <p className="text-sm text-muted-foreground mb-4">{question.approach}</p>

          {/* Stat highlight */}
          <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
            <div className="text-2xl font-bold text-primary">{question.stat}</div>
            <div className="text-xs text-muted-foreground">{question.statLabel}</div>
          </div>
        </div>
      </div>

      {/* Expand indicator */}
      <div
        className={cn(
          "absolute top-5 right-4 transition-transform duration-300",
          isExpanded && "rotate-90"
        )}
      >
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </div>
    </button>
  );
}

export function HowWeConsult() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const diagnosticRef = useRef<HTMLDivElement>(null);

  const [activeStep, setActiveStep] = useState<string>("discovery");
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  useEffect(() => {
    // Make content visible immediately
    const headerItems = headerRef.current?.querySelectorAll(".header-item");
    const processCards = processRef.current?.querySelectorAll(".process-card");
    const diagnosticCards = diagnosticRef.current?.querySelectorAll(".diagnostic-card");

    if (headerItems) {
      headerItems.forEach((el) => ((el as HTMLElement).style.opacity = "1"));
    }
    if (processCards) {
      processCards.forEach((el) => ((el as HTMLElement).style.opacity = "1"));
    }
    if (diagnosticCards) {
      diagnosticCards.forEach((el) => ((el as HTMLElement).style.opacity = "1"));
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Header animation
            anime({
              targets: headerRef.current?.querySelectorAll(".header-item"),
              translateY: [15, 0],
              delay: anime.stagger(80),
              duration: 400,
              easing: "easeOutCubic",
            });

            // Process cards animation
            anime({
              targets: processRef.current?.querySelectorAll(".process-card"),
              translateY: [20, 0],
              delay: anime.stagger(100, { start: 200 }),
              duration: 400,
              easing: "easeOutCubic",
            });

            // Diagnostic cards animation
            anime({
              targets: diagnosticRef.current?.querySelectorAll(".diagnostic-card"),
              translateY: [20, 0],
              delay: anime.stagger(100, { start: 400 }),
              duration: 400,
              easing: "easeOutCubic",
            });

            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-we-consult"
      className="py-20 sm:py-24 relative border-t border-border/50"
    >
      <Container className="relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-12">
          <Badge
            variant="outline"
            className="header-item mb-6 opacity-0 text-xs border-border text-muted-foreground bg-foreground/5"
          >
            <Clock className="w-3 h-3 mr-1.5" />
            OUR PROCESS
          </Badge>

          <h2 className="header-item text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-4 sm:mb-6 opacity-0">
            How We Consult
          </h2>

          <p className="header-item text-base sm:text-lg text-muted-foreground opacity-0 max-w-2xl mx-auto px-4 sm:px-0">
            A structured approach to finding the right automation opportunities for your business
          </p>
        </div>

        {/* Process Journey */}
        <div ref={processRef} className="mb-16">
          <h3 className="text-sm font-medium text-foreground/70 uppercase tracking-wider mb-6 text-center">
            Our 4-Step Process
          </h3>

          {/* Process cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {processSteps.map((step, index) => (
              <ProcessStepCard
                key={step.id}
                step={step}
                index={index}
                isActive={activeStep === step.id}
                onClick={() => setActiveStep(step.id)}
              />
            ))}
          </div>

          {/* Hint text - visible on all sizes */}
          <div className="flex items-center justify-center mt-4 sm:mt-6">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <FileText className="w-4 h-4" />
              <span className="sm:hidden">Tap each step to see deliverables</span>
              <span className="hidden sm:inline">Click each step to see deliverables</span>
            </div>
          </div>
        </div>

        {/* Diagnostic Questions */}
        <div ref={diagnosticRef}>
          <h3 className="text-sm font-medium text-foreground/70 uppercase tracking-wider mb-6 text-center">
            Common Challenges We Address
          </h3>

          {/* Questions grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-5 max-w-4xl mx-auto">
            {diagnosticQuestions.map((question) => (
              <DiagnosticCard
                key={question.id}
                question={question}
                isExpanded={expandedQuestion === question.id}
                onClick={() =>
                  setExpandedQuestion(expandedQuestion === question.id ? null : question.id)
                }
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
