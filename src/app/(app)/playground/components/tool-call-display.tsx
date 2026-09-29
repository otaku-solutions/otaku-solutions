"use client";

import {
  Tool,
  ToolHeader,
  ToolContent,
  ToolInput,
  ToolOutput,
} from "@/components/ai-elements/tool";
import { cn } from "@/lib/utils";
import type { ToolUIPart } from "ai";

export interface ToolCallDisplayProps {
  /** Tool name */
  toolName: string;
  /** Tool state */
  state: ToolUIPart["state"];
  /** Tool input/arguments */
  input?: Record<string, unknown>;
  /** Tool output/result */
  output?: unknown;
  /** Error message if failed */
  errorText?: string;
  /** Whether to start expanded */
  defaultOpen?: boolean;
  className?: string;
}

/**
 * Displays a tool call with input parameters and output results
 */
export function ToolCallDisplay({
  toolName,
  state,
  input,
  output,
  errorText,
  defaultOpen = false,
  className,
}: ToolCallDisplayProps) {
  return (
    <Tool defaultOpen={defaultOpen} className={cn("my-3", className)}>
      <ToolHeader
        title={formatToolName(toolName)}
        type="tool-invocation"
        state={state}
      />
      <ToolContent>
        {input && Object.keys(input).length > 0 && (
          <ToolInput input={input} />
        )}
        {(output || errorText) && (
          <ToolOutput output={output} errorText={errorText} />
        )}
      </ToolContent>
    </Tool>
  );
}

/**
 * Format tool name for display (e.g., "scrape_url" -> "Scrape URL")
 */
function formatToolName(name: string): string {
  return name
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Multiple tool calls display
 */
export interface ToolCallsListProps {
  toolCalls: Array<{
    id: string;
    toolName: string;
    state: ToolUIPart["state"];
    input?: Record<string, unknown>;
    output?: unknown;
    errorText?: string;
  }>;
  className?: string;
}

export function ToolCallsList({ toolCalls, className }: ToolCallsListProps) {
  if (toolCalls.length === 0) return null;

  return (
    <div className={cn("space-y-2", className)}>
      {toolCalls.map((call) => (
        <ToolCallDisplay
          key={call.id}
          toolName={call.toolName}
          state={call.state}
          input={call.input}
          output={call.output}
          errorText={call.errorText}
        />
      ))}
    </div>
  );
}

export default ToolCallDisplay;
