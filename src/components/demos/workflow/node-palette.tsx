"use client";

import { DragEvent } from "react";
import { cn } from "@/lib/utils";
import { nodeTypes, getCategoryLabel, type NodeType } from "@/lib/demo-data/workflow";

interface NodePaletteProps {
  className?: string;
}

export function NodePalette({ className }: NodePaletteProps) {
  const onDragStart = (event: DragEvent<HTMLDivElement>, nodeType: NodeType) => {
    event.dataTransfer.setData("application/reactflow", JSON.stringify(nodeType));
    event.dataTransfer.effectAllowed = "move";
  };

  // Group nodes by category
  const groupedNodes = nodeTypes.reduce(
    (acc, node) => {
      if (!acc[node.category]) {
        acc[node.category] = [];
      }
      acc[node.category].push(node);
      return acc;
    },
    {} as Record<string, NodeType[]>
  );

  const categoryOrder: NodeType["category"][] = ["triggers", "ai", "actions", "logic"];

  return (
    <div className={cn("w-48 bg-surface border-r border-border overflow-y-auto", className)}>
      <div className="p-3 border-b border-border">
        <h4 className="text-xs font-medium text-text-muted uppercase tracking-wider">
          Node Palette
        </h4>
        <p className="text-[10px] text-text-muted mt-1">Drag nodes to canvas</p>
      </div>

      <div className="p-2 space-y-4">
        {categoryOrder.map((category) => {
          const nodes = groupedNodes[category];
          if (!nodes) return null;

          return (
            <div key={category}>
              <h5 className="text-[10px] font-medium text-text-muted uppercase tracking-wider px-2 mb-2">
                {getCategoryLabel(category)}
              </h5>
              <div className="space-y-1">
                {nodes.map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.type}
                      draggable
                      onDragStart={(e) => onDragStart(e, node)}
                      className={cn(
                        "flex items-center gap-2 p-2 rounded-md cursor-grab transition-all",
                        "bg-surface-light border border-transparent",
                        "hover:border-border hover:bg-surface",
                        "active:cursor-grabbing"
                      )}
                    >
                      <div
                        className={cn(
                          "w-6 h-6 rounded flex items-center justify-center",
                          category === "triggers" && "bg-success/10",
                          category === "ai" && "bg-primary/10",
                          category === "actions" && "bg-accent/10",
                          category === "logic" && "bg-warning/10"
                        )}
                      >
                        <Icon
                          className={cn(
                            "w-3 h-3",
                            category === "triggers" && "text-success",
                            category === "ai" && "text-primary",
                            category === "actions" && "text-accent",
                            category === "logic" && "text-warning"
                          )}
                        />
                      </div>
                      <span className="text-xs text-text-primary">{node.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
