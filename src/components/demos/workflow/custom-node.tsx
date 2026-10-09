"use client";

import { memo } from "react";
import { Handle, Position, type Node } from "@xyflow/react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CustomNodeData {
  label: string;
  icon: LucideIcon;
  status?: "idle" | "running" | "completed" | "error";
  category?: "triggers" | "ai" | "actions" | "logic";
  [key: string]: unknown;
}

export type CustomNodeType = Node<CustomNodeData, "custom">;

interface CustomNodeComponentProps {
  data: CustomNodeData;
  selected?: boolean;
}

const categoryColors = {
  triggers: "border-success/50 hover:border-success",
  ai: "border-primary/50 hover:border-primary",
  actions: "border-accent/50 hover:border-accent",
  logic: "border-warning/50 hover:border-warning",
};

const statusColors = {
  idle: "",
  running: "ring-2 ring-primary ring-offset-2 ring-offset-background",
  completed: "ring-2 ring-success ring-offset-2 ring-offset-background",
  error: "ring-2 ring-destructive ring-offset-2 ring-offset-background",
};

function CustomNodeComponent({ data, selected }: CustomNodeComponentProps) {
  const Icon = data.icon;
  const category = data.category || "actions";
  const status = data.status || "idle";

  return (
    <div
      className={cn(
        "px-4 py-3 rounded-lg bg-surface border-2 transition-all duration-200 min-w-[140px]",
        categoryColors[category],
        statusColors[status],
        selected && "border-primary shadow-lg shadow-primary/20"
      )}
    >
      {/* Input Handle */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-border !border-2 !border-surface-light"
      />

      {/* Content */}
      <div className="flex items-center gap-2">
        <div
          className={cn(
            "w-8 h-8 rounded-md flex items-center justify-center",
            category === "triggers" && "bg-success/10",
            category === "ai" && "bg-primary/10",
            category === "actions" && "bg-accent/10",
            category === "logic" && "bg-warning/10"
          )}
        >
          <Icon
            className={cn(
              "w-4 h-4",
              category === "triggers" && "text-success",
              category === "ai" && "text-primary",
              category === "actions" && "text-accent",
              category === "logic" && "text-warning"
            )}
          />
        </div>
        <div>
          <div className="text-xs font-medium text-text-primary truncate max-w-[100px]">
            {data.label}
          </div>
          {status === "running" && (
            <div className="text-[10px] text-primary animate-pulse">
              Running...
            </div>
          )}
          {status === "completed" && (
            <div className="text-[10px] text-success">Completed</div>
          )}
        </div>
      </div>

      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-border !border-2 !border-surface-light"
      />
    </div>
  );
}

export const CustomNode = memo(CustomNodeComponent);
