"use client";

import { Badge } from "@/components/ui/badge";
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
  ClipboardListIcon,
  LoaderIcon,
  XCircleIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export type PlanProps = ComponentProps<typeof Collapsible>;

export const Plan = ({ className, ...props }: PlanProps) => (
  <Collapsible
    className={cn("not-prose mb-4 w-full rounded-md border", className)}
    {...props}
  />
);

export type PlanStatus = "pending" | "in_progress" | "completed" | "failed";

export type PlanHeaderProps = {
  title?: string;
  status?: PlanStatus;
  stepsCompleted?: number;
  totalSteps?: number;
  className?: string;
};

const statusConfig: Record<
  PlanStatus,
  { label: string; icon: ReactNode; className: string }
> = {
  pending: {
    label: "Pending",
    icon: <CircleIcon className="size-4" />,
    className: "text-muted-foreground",
  },
  in_progress: {
    label: "In Progress",
    icon: <LoaderIcon className="size-4 animate-spin" />,
    className: "text-blue-600",
  },
  completed: {
    label: "Completed",
    icon: <CheckCircleIcon className="size-4 text-green-600" />,
    className: "text-green-600",
  },
  failed: {
    label: "Failed",
    icon: <XCircleIcon className="size-4 text-red-600" />,
    className: "text-red-600",
  },
};

export const PlanHeader = ({
  className,
  title = "Execution Plan",
  status = "pending",
  stepsCompleted,
  totalSteps,
  ...props
}: PlanHeaderProps) => {
  const config = statusConfig[status];

  return (
    <CollapsibleTrigger
      className={cn(
        "flex w-full items-center justify-between gap-4 p-3",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        <ClipboardListIcon className="size-4 text-muted-foreground" />
        <span className="font-medium text-sm">{title}</span>
        {stepsCompleted !== undefined && totalSteps !== undefined && (
          <span className="text-xs text-muted-foreground">
            ({stepsCompleted}/{totalSteps})
          </span>
        )}
        <Badge
          className={cn("gap-1.5 rounded-full text-xs", config.className)}
          variant="secondary"
        >
          {config.icon}
          {config.label}
        </Badge>
      </div>
      <ChevronDownIcon className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
    </CollapsibleTrigger>
  );
};

export type PlanContentProps = ComponentProps<typeof CollapsibleContent>;

export const PlanContent = ({ className, ...props }: PlanContentProps) => (
  <CollapsibleContent
    className={cn(
      "data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 text-popover-foreground outline-none data-[state=closed]:animate-out data-[state=open]:animate-in",
      className
    )}
    {...props}
  />
);

export type PlanStepsProps = ComponentProps<"div">;

export const PlanSteps = ({ className, ...props }: PlanStepsProps) => (
  <div className={cn("space-y-0 p-4", className)} {...props} />
);

export type PlanStepProps = ComponentProps<"div"> & {
  number?: number;
  title?: string;
  status?: PlanStatus;
  isLast?: boolean;
};

export const PlanStep = ({
  className,
  number,
  title,
  status = "pending",
  isLast = false,
  children,
  ...props
}: PlanStepProps) => {
  const _config = statusConfig[status];

  return (
    <div
      className={cn("relative flex gap-3 pb-4", !isLast && "border-l border-border ml-3", className)}
      {...props}
    >
      <div
        className={cn(
          "absolute -left-3 flex size-6 shrink-0 items-center justify-center rounded-full border bg-background",
          status === "completed" && "border-green-600 bg-green-50",
          status === "in_progress" && "border-blue-600 bg-blue-50",
          status === "failed" && "border-red-600 bg-red-50"
        )}
      >
        {status === "pending" && (
          <span className="text-xs font-medium text-muted-foreground">{number}</span>
        )}
        {status === "in_progress" && (
          <LoaderIcon className="size-3 animate-spin text-blue-600" />
        )}
        {status === "completed" && (
          <CheckCircleIcon className="size-3 text-green-600" />
        )}
        {status === "failed" && (
          <XCircleIcon className="size-3 text-red-600" />
        )}
      </div>
      <div className="flex-1 pt-0.5 pl-6">
        {title && (
          <div
            className={cn(
              "font-medium text-sm",
              status === "completed" && "text-muted-foreground line-through",
              status === "failed" && "text-red-600"
            )}
          >
            {title}
          </div>
        )}
        {children && (
          <div className="text-sm text-muted-foreground mt-1">{children}</div>
        )}
      </div>
    </div>
  );
};

export type PlanSummaryProps = ComponentProps<"div">;

export const PlanSummary = ({ className, ...props }: PlanSummaryProps) => (
  <div
    className={cn(
      "border-t bg-muted/30 p-3 text-sm text-muted-foreground",
      className
    )}
    {...props}
  />
);
