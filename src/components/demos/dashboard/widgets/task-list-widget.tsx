"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: "high" | "medium" | "low";
  dueDate: string;
}

interface TaskListWidgetProps {
  tasks: Task[];
  title?: string;
  className?: string;
  onTaskToggle?: (taskId: string, completed: boolean) => void;
}

const priorityStyles = {
  high: "bg-destructive/10 text-destructive border-destructive/20",
  medium: "bg-warning/10 text-warning border-warning/20",
  low: "bg-text-muted/10 text-text-muted border-text-muted/20",
};

export function TaskListWidget({
  tasks: initialTasks,
  title,
  className,
  onTaskToggle,
}: TaskListWidgetProps) {
  const [tasks, setTasks] = useState(initialTasks);

  const handleToggle = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
    const task = tasks.find((t) => t.id === taskId);
    if (task && onTaskToggle) {
      onTaskToggle(taskId, !task.completed);
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div
      className={cn(
        "p-4 rounded-xl bg-surface border border-border",
        className
      )}
    >
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          <span className="text-xs text-text-muted">
            {completedCount}/{tasks.length} completed
          </span>
        </div>
      )}

      <div className="space-y-2">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={cn(
              "flex items-start gap-3 p-3 rounded-lg border transition-all duration-200",
              task.completed
                ? "bg-surface-light/50 border-border opacity-60"
                : "bg-surface border-border hover:border-border-light"
            )}
          >
            <Checkbox
              id={task.id}
              checked={task.completed}
              onCheckedChange={() => handleToggle(task.id)}
              className="mt-0.5"
            />

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <label
                  htmlFor={task.id}
                  className={cn(
                    "text-sm font-medium cursor-pointer",
                    task.completed
                      ? "text-text-muted line-through"
                      : "text-text-primary"
                  )}
                >
                  {task.title}
                </label>
                <Badge
                  variant="outline"
                  className={cn("text-[10px] px-1.5 py-0", priorityStyles[task.priority])}
                >
                  {task.priority}
                </Badge>
              </div>
              <p className="text-xs text-text-muted truncate">
                {task.description}
              </p>
            </div>

            <span className="text-xs text-text-muted whitespace-nowrap">
              {task.dueDate}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
