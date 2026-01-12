"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import {
  AlertCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  ShieldIcon,
  XIcon,
} from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { CodeBlock } from "./code-block";

export type ConfirmationProps = ComponentProps<typeof Collapsible>;

export const Confirmation = ({ className, ...props }: ConfirmationProps) => (
  <Collapsible
    className={cn(
      "not-prose mb-4 w-full rounded-md border border-yellow-500/30 bg-yellow-500/5",
      className
    )}
    {...props}
  />
);

export type ConfirmationHeaderProps = {
  title?: string;
  toolName?: string;
  status?: "pending" | "approved" | "denied";
  className?: string;
};

const statusConfig = {
  pending: {
    badge: "Awaiting Approval",
    icon: <AlertCircleIcon className="size-4 text-yellow-600" />,
    badgeVariant: "outline" as const,
  },
  approved: {
    badge: "Approved",
    icon: <CheckIcon className="size-4 text-green-600" />,
    badgeVariant: "secondary" as const,
  },
  denied: {
    badge: "Denied",
    icon: <XIcon className="size-4 text-red-600" />,
    badgeVariant: "secondary" as const,
  },
};

export const ConfirmationHeader = ({
  className,
  title,
  toolName,
  status = "pending",
  ...props
}: ConfirmationHeaderProps) => {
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
        <ShieldIcon className="size-4 text-yellow-600" />
        <span className="font-medium text-sm">
          {title ?? `Approve: ${toolName}`}
        </span>
        <Badge
          className="gap-1.5 rounded-full text-xs"
          variant={config.badgeVariant}
        >
          {config.icon}
          {config.badge}
        </Badge>
      </div>
      <ChevronDownIcon className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
    </CollapsibleTrigger>
  );
};

export type ConfirmationContentProps = ComponentProps<typeof CollapsibleContent>;

export const ConfirmationContent = ({
  className,
  ...props
}: ConfirmationContentProps) => (
  <CollapsibleContent
    className={cn(
      "data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 text-popover-foreground outline-none data-[state=closed]:animate-out data-[state=open]:animate-in",
      className
    )}
    {...props}
  />
);

export type ConfirmationDescriptionProps = ComponentProps<"div">;

export const ConfirmationDescription = ({
  className,
  ...props
}: ConfirmationDescriptionProps) => (
  <div
    className={cn("px-4 py-2 text-sm text-muted-foreground", className)}
    {...props}
  />
);

export type ConfirmationDetailsProps = ComponentProps<"div"> & {
  input?: Record<string, unknown>;
};

export const ConfirmationDetails = ({
  className,
  input,
  ...props
}: ConfirmationDetailsProps) => (
  <div className={cn("space-y-2 overflow-hidden p-4", className)} {...props}>
    <h4 className="font-medium text-muted-foreground text-xs uppercase tracking-wide">
      Tool Parameters
    </h4>
    <div className="rounded-md bg-muted/50">
      <CodeBlock code={JSON.stringify(input, null, 2)} language="json" />
    </div>
  </div>
);

export type ConfirmationActionsProps = ComponentProps<"div">;

export const ConfirmationActions = ({
  className,
  ...props
}: ConfirmationActionsProps) => (
  <div
    className={cn(
      "flex items-center justify-end gap-2 border-t p-3",
      className
    )}
    {...props}
  />
);

export type ConfirmationApproveButtonProps = ComponentProps<typeof Button> & {
  onApprove?: () => void;
};

export const ConfirmationApproveButton = ({
  className,
  onApprove,
  children = "Approve",
  ...props
}: ConfirmationApproveButtonProps) => (
  <Button
    variant="default"
    size="sm"
    className={cn("gap-1.5 bg-green-600 hover:bg-green-700", className)}
    onClick={onApprove}
    {...props}
  >
    <CheckIcon className="size-3" />
    {children}
  </Button>
);

export type ConfirmationDenyButtonProps = ComponentProps<typeof Button> & {
  onDeny?: () => void;
};

export const ConfirmationDenyButton = ({
  className,
  onDeny,
  children = "Deny",
  ...props
}: ConfirmationDenyButtonProps) => (
  <Button
    variant="outline"
    size="sm"
    className={cn("gap-1.5", className)}
    onClick={onDeny}
    {...props}
  >
    <XIcon className="size-3" />
    {children}
  </Button>
);
