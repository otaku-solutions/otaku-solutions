"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  TaskList,
  SimpleTask,
  type TaskStatus,
} from "@/components/ai-elements/task";
import { LoaderDots } from "@/components/ai-elements/loader";
import {
  Wrench,
  ChevronDown,
} from "lucide-react";

export interface ToolCall {
  id: string;
  name: string;
  status: "pending" | "running" | "completed" | "failed";
  startedAt?: Date;
  completedAt?: Date;
  result?: string;
  error?: string;
}

// Map our status to TaskStatus
function mapToTaskStatus(status: ToolCall["status"]): TaskStatus {
  switch (status) {
    case "pending":
      return "pending";
    case "running":
      return "in_progress";
    case "completed":
      return "completed";
    case "failed":
      return "error";
    default:
      return "pending";
  }
}

interface ToolActivityProps {
  toolCalls: ToolCall[];
  className?: string;
}

export function ToolActivity({ toolCalls, className }: ToolActivityProps) {
  const [isOpen, setIsOpen] = useState(true);

  const hasActivity = toolCalls.length > 0;
  const runningCount = toolCalls.filter((t) => t.status === "running").length;
  const completedCount = toolCalls.filter((t) => t.status === "completed").length;

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className={cn(
        "rounded-lg border border-border bg-surface overflow-hidden",
        className
      )}
    >
      <CollapsibleTrigger className="flex items-center justify-between w-full px-3 py-2 hover:bg-surface-light transition-colors">
        <div className="flex items-center gap-2">
          <Wrench className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-text-primary">
            Tool Activity
          </span>

          {hasActivity && (
            <div className="flex items-center gap-2">
              {runningCount > 0 && (
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/10 border border-accent/20 text-[10px] text-accent">
                  <LoaderDots className="scale-75" />
                  {runningCount} running
                </span>
              )}
              {completedCount > 0 && (
                <span className="text-[10px] text-text-muted">
                  {completedCount} completed
                </span>
              )}
            </div>
          )}
        </div>

        <ChevronDown
          className={cn(
            "w-4 h-4 text-text-muted transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </CollapsibleTrigger>

      <CollapsibleContent>
        <div className="px-3 pb-3 border-t border-border pt-2">
          {!hasActivity ? (
            <div className="flex items-center justify-center py-6 text-text-muted text-sm">
              No tool activity yet
            </div>
          ) : (
            <TaskList
              progress={{
                completed: completedCount,
                total: toolCalls.length,
              }}
              className="max-h-48 overflow-y-auto"
            >
              {toolCalls.map((tool) => (
                <SimpleTask
                  key={tool.id}
                  title={tool.name}
                  status={mapToTaskStatus(tool.status)}
                  description={
                    tool.status === "running"
                      ? "Executing..."
                      : tool.status === "completed" && tool.result
                      ? `Result: ${tool.result}`
                      : tool.status === "failed" && tool.error
                      ? `Error: ${tool.error}`
                      : tool.completedAt
                      ? `Completed at ${tool.completedAt.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                        })}`
                      : undefined
                  }
                />
              ))}
            </TaskList>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export default ToolActivity;
