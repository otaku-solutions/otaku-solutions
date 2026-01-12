"use client";

import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  CheckCircleIcon,
  ChevronDownIcon,
  CircleIcon,
  ListTodoIcon,
  LoaderIcon,
  XCircleIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export type QueueProps = ComponentProps<typeof Collapsible>;

export const Queue = ({ className, ...props }: QueueProps) => (
  <Collapsible
    className={cn("not-prose mb-4 w-full rounded-md border", className)}
    {...props}
  />
);

export type QueueHeaderProps = {
  title?: string;
  completedCount?: number;
  totalCount?: number;
  className?: string;
};

export const QueueHeader = ({
  className,
  title = "Tasks",
  completedCount = 0,
  totalCount = 0,
  ...props
}: QueueHeaderProps) => {
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <CollapsibleTrigger
      className={cn(
        "flex w-full items-center justify-between gap-4 p-3",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2 flex-1">
        <ListTodoIcon className="size-4 text-muted-foreground" />
        <span className="font-medium text-sm">{title}</span>
        <Badge className="rounded-full text-xs" variant="secondary">
          {completedCount}/{totalCount}
        </Badge>
      </div>
      <div className="flex items-center gap-3 flex-1 max-w-[200px]">
        <Progress value={progress} className="h-1.5" />
        <span className="text-xs text-muted-foreground w-10">
          {Math.round(progress)}%
        </span>
      </div>
      <ChevronDownIcon className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
    </CollapsibleTrigger>
  );
};

export type QueueContentProps = ComponentProps<typeof CollapsibleContent>;

export const QueueContent = ({ className, ...props }: QueueContentProps) => (
  <CollapsibleContent
    className={cn(
      "data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 text-popover-foreground outline-none data-[state=closed]:animate-out data-[state=open]:animate-in",
      className
    )}
    {...props}
  />
);

export type QueueItemsProps = ComponentProps<"div">;

export const QueueItems = ({ className, ...props }: QueueItemsProps) => (
  <div className={cn("divide-y", className)} {...props} />
);

export type QueueItemStatus = "pending" | "in_progress" | "completed" | "failed";

export type QueueItemProps = ComponentProps<"div"> & {
  status?: QueueItemStatus;
  title?: string;
  subtitle?: string;
};

const statusIcons: Record<QueueItemStatus, ReactNode> = {
  pending: <CircleIcon className="size-4 text-muted-foreground" />,
  in_progress: <LoaderIcon className="size-4 text-blue-600 animate-spin" />,
  completed: <CheckCircleIcon className="size-4 text-green-600" />,
  failed: <XCircleIcon className="size-4 text-red-600" />,
};

export const QueueItem = ({
  className,
  status = "pending",
  title,
  subtitle,
  children,
  ...props
}: QueueItemProps) => (
  <div
    className={cn(
      "flex items-start gap-3 p-3",
      status === "completed" && "opacity-60",
      className
    )}
    {...props}
  >
    <div className="mt-0.5 shrink-0">{statusIcons[status]}</div>
    <div className="flex-1 min-w-0">
      {title && (
        <div
          className={cn(
            "text-sm font-medium",
            status === "completed" && "line-through text-muted-foreground",
            status === "failed" && "text-red-600"
          )}
        >
          {title}
        </div>
      )}
      {subtitle && (
        <div className="text-xs text-muted-foreground mt-0.5">{subtitle}</div>
      )}
      {children}
    </div>
  </div>
);

export type QueueSummaryProps = ComponentProps<"div">;

export const QueueSummary = ({ className, ...props }: QueueSummaryProps) => (
  <div
    className={cn(
      "border-t bg-muted/30 p-3 text-sm text-muted-foreground",
      className
    )}
    {...props}
  />
);

// Simple list variant (no collapsible)
export type QueueListProps = ComponentProps<"div"> & {
  title?: string;
  completedCount?: number;
  totalCount?: number;
};

export const QueueList = ({
  className,
  title = "Tasks",
  completedCount = 0,
  totalCount = 0,
  children,
  ...props
}: QueueListProps) => {
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div
      className={cn("not-prose rounded-md border", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-4 p-3 border-b">
        <div className="flex items-center gap-2">
          <ListTodoIcon className="size-4 text-muted-foreground" />
          <span className="font-medium text-sm">{title}</span>
          <Badge className="rounded-full text-xs" variant="secondary">
            {completedCount}/{totalCount}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Progress value={progress} className="h-1.5 w-24" />
          <span className="text-xs text-muted-foreground">
            {Math.round(progress)}%
          </span>
        </div>
      </div>
      <div className="divide-y">{children}</div>
    </div>
  );
};

// Workflow step variant
export type QueueWorkflowProps = ComponentProps<"div"> & {
  title?: string;
};

export const QueueWorkflow = ({
  className,
  title = "Workflow",
  children,
  ...props
}: QueueWorkflowProps) => (
  <div
    className={cn("not-prose rounded-md border", className)}
    {...props}
  >
    <div className="flex items-center gap-2 p-3 border-b">
      <ListTodoIcon className="size-4 text-muted-foreground" />
      <span className="font-medium text-sm">{title}</span>
    </div>
    <div className="p-3 space-y-2">{children}</div>
  </div>
);

export type QueueWorkflowStepProps = ComponentProps<"div"> & {
  number?: number;
  status?: QueueItemStatus;
  isLast?: boolean;
};

export const QueueWorkflowStep = ({
  className,
  number,
  status = "pending",
  isLast = false,
  children,
  ...props
}: QueueWorkflowStepProps) => (
  <div
    className={cn("flex gap-3", !isLast && "pb-3", className)}
    {...props}
  >
    <div className="relative flex flex-col items-center">
      <div
        className={cn(
          "flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium",
          status === "completed" && "border-green-600 bg-green-50 text-green-600",
          status === "in_progress" && "border-blue-600 bg-blue-50 text-blue-600",
          status === "failed" && "border-red-600 bg-red-50 text-red-600",
          status === "pending" && "border-border bg-muted text-muted-foreground"
        )}
      >
        {status === "completed" ? (
          <CheckCircleIcon className="size-3" />
        ) : status === "in_progress" ? (
          <LoaderIcon className="size-3 animate-spin" />
        ) : status === "failed" ? (
          <XCircleIcon className="size-3" />
        ) : (
          number
        )}
      </div>
      {!isLast && (
        <div
          className={cn(
            "absolute top-6 w-px flex-1 h-full",
            status === "completed" ? "bg-green-600" : "bg-border"
          )}
        />
      )}
    </div>
    <div className="flex-1 pt-0.5 text-sm">{children}</div>
  </div>
);
