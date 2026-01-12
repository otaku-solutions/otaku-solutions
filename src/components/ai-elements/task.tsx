"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import {
  CheckCircleIcon,
  ChevronDownIcon,
  CircleIcon,
  FileIcon,
  LoaderIcon,
  XCircleIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export type TaskStatus = "pending" | "in_progress" | "completed" | "error";

export type TaskProps = ComponentProps<typeof Collapsible> & {
  status?: TaskStatus;
};

export const Task = ({
  className,
  status = "pending",
  ...props
}: TaskProps) => (
  <Collapsible
    className={cn(
      "not-prose w-full rounded-md border",
      status === "completed" && "border-green-500/30 bg-green-500/5",
      status === "in_progress" && "border-blue-500/30 bg-blue-500/5",
      status === "error" && "border-red-500/30 bg-red-500/5",
      className
    )}
    {...props}
  />
);

const statusIcons: Record<TaskStatus, ReactNode> = {
  pending: <CircleIcon className="size-4 text-muted-foreground" />,
  in_progress: <LoaderIcon className="size-4 text-blue-600 animate-spin" />,
  completed: <CheckCircleIcon className="size-4 text-green-600" />,
  error: <XCircleIcon className="size-4 text-red-600" />,
};

export type TaskTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
  title: string;
  status?: TaskStatus;
  progress?: { completed: number; total: number };
};

export const TaskTrigger = ({
  className,
  title,
  status = "pending",
  progress,
  ...props
}: TaskTriggerProps) => (
  <CollapsibleTrigger
    className={cn(
      "group flex w-full items-center justify-between gap-4 p-3",
      className
    )}
    {...props}
  >
    <div className="flex items-center gap-3">
      {statusIcons[status]}
      <span
        className={cn(
          "font-medium text-sm",
          status === "completed" && "text-muted-foreground line-through"
        )}
      >
        {title}
      </span>
    </div>
    <div className="flex items-center gap-2">
      {progress && (
        <span className="text-xs text-muted-foreground">
          {progress.completed}/{progress.total}
        </span>
      )}
      <ChevronDownIcon className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
    </div>
  </CollapsibleTrigger>
);

export type TaskContentProps = ComponentProps<typeof CollapsibleContent>;

export const TaskContent = ({ className, ...props }: TaskContentProps) => (
  <CollapsibleContent
    className={cn(
      "data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 outline-none data-[state=closed]:animate-out data-[state=open]:animate-in",
      className
    )}
    {...props}
  >
    <div className="border-t px-3 py-2 space-y-1">{props.children}</div>
  </CollapsibleContent>
);

export type TaskItemProps = ComponentProps<"div"> & {
  status?: TaskStatus;
  bullet?: boolean;
};

export const TaskItem = ({
  className,
  status,
  bullet = true,
  children,
  ...props
}: TaskItemProps) => (
  <div
    className={cn(
      "flex items-start gap-2 py-1 text-sm",
      status === "completed" && "text-muted-foreground",
      className
    )}
    {...props}
  >
    {bullet && (
      <span className="mt-1.5 shrink-0">
        {status ? (
          <span className="block size-1.5 rounded-full bg-current" />
        ) : (
          <span className="block size-1.5 rounded-full bg-muted-foreground/50" />
        )}
      </span>
    )}
    <span className="flex-1">{children}</span>
    {status && <span className="shrink-0">{statusIcons[status]}</span>}
  </div>
);

export type TaskItemFileProps = ComponentProps<"div">;

export const TaskItemFile = ({
  className,
  children,
  ...props
}: TaskItemFileProps) => (
  <span
    className={cn(
      "inline-flex items-center gap-1 rounded bg-muted px-1.5 py-0.5 text-xs font-mono",
      className
    )}
    {...props}
  >
    {children}
  </span>
);

// Task list container
export type TaskListProps = ComponentProps<"div"> & {
  title?: string;
  progress?: { completed: number; total: number };
};

export const TaskList = ({
  className,
  title,
  progress,
  children,
  ...props
}: TaskListProps) => (
  <div className={cn("not-prose space-y-2", className)} {...props}>
    {(title || progress) && (
      <div className="flex items-center justify-between px-1">
        {title && <h4 className="font-medium text-sm">{title}</h4>}
        {progress && (
          <span className="text-xs text-muted-foreground">
            {progress.completed}/{progress.total} completed
          </span>
        )}
      </div>
    )}
    <div className="space-y-2">{children}</div>
  </div>
);

// Simple task item (non-collapsible)
export type SimpleTaskProps = ComponentProps<"div"> & {
  title: string;
  status?: TaskStatus;
  description?: string;
};

export const SimpleTask = ({
  className,
  title,
  status = "pending",
  description,
  ...props
}: SimpleTaskProps) => (
  <div
    className={cn(
      "flex items-start gap-3 rounded-md border p-3",
      status === "completed" && "border-green-500/30 bg-green-500/5",
      status === "in_progress" && "border-blue-500/30 bg-blue-500/5",
      status === "error" && "border-red-500/30 bg-red-500/5",
      className
    )}
    {...props}
  >
    <div className="mt-0.5 shrink-0">{statusIcons[status]}</div>
    <div className="flex-1 min-w-0">
      <div
        className={cn(
          "font-medium text-sm",
          status === "completed" && "text-muted-foreground line-through"
        )}
      >
        {title}
      </div>
      {description && (
        <div className="text-xs text-muted-foreground mt-0.5">{description}</div>
      )}
    </div>
  </div>
);
