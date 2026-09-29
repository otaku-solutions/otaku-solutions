"use client";

import {
  Plan,
  PlanHeader,
  PlanContent,
  PlanSteps,
  PlanStep,
  PlanSummary,
  type PlanStatus,
} from "@/components/ai-elements/plan";
import { cn } from "@/lib/utils";
import type { PlanStepStatus } from "@/mastra/types/stream-events";

export interface PlanStepData {
  number: number;
  title: string;
  status: PlanStepStatus;
  agentId?: string;
  result?: string;
}

export interface PlanDisplayProps {
  planId: string;
  title: string;
  status: PlanStepStatus;
  steps: PlanStepData[];
  currentStep: number;
  totalSteps: number;
  className?: string;
  defaultOpen?: boolean;
}

// Map our step status to Plan component status
function mapStatus(status: PlanStepStatus): PlanStatus {
  switch (status) {
    case "pending":
      return "pending";
    case "in_progress":
      return "in_progress";
    case "completed":
      return "completed";
    case "failed":
      return "failed";
    default:
      return "pending";
  }
}

export function PlanDisplay({
  planId: _planId,
  title,
  status,
  steps,
  currentStep,
  totalSteps,
  className,
  defaultOpen = true,
}: PlanDisplayProps) {
  const completedCount = steps.filter((s) => s.status === "completed").length;

  return (
    <Plan defaultOpen={defaultOpen} className={cn("my-3", className)}>
      <PlanHeader
        title={title}
        status={mapStatus(status)}
        stepsCompleted={completedCount}
        totalSteps={totalSteps}
      />

      <PlanContent>
        <PlanSteps>
          {steps.map((step, index) => (
            <PlanStep
              key={step.number}
              number={step.number}
              title={step.title}
              status={mapStatus(step.status)}
              isLast={index === steps.length - 1}
            >
              {/* Agent badge */}
              {step.agentId && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted text-[10px] text-muted-foreground">
                  Agent: {step.agentId}
                </span>
              )}

              {/* Result preview */}
              {step.result && (
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {step.result}
                </p>
              )}
            </PlanStep>
          ))}
        </PlanSteps>

        <PlanSummary>
          <div className="flex items-center justify-between text-xs">
            <span>
              Step {currentStep} of {totalSteps}
            </span>
            <span
              className={cn(
                "font-medium",
                status === "completed"
                  ? "text-green-600"
                  : status === "failed"
                    ? "text-red-600"
                    : "text-blue-600"
              )}
            >
              {status === "completed"
                ? "Completed"
                : status === "failed"
                  ? "Failed"
                  : status === "in_progress"
                    ? "In progress..."
                    : "Pending"}
            </span>
          </div>
        </PlanSummary>
      </PlanContent>
    </Plan>
  );
}

export default PlanDisplay;
