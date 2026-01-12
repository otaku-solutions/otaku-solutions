"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BookmarkIcon, RotateCcwIcon, ClockIcon } from "lucide-react";
import type { ComponentProps } from "react";

export type CheckpointProps = ComponentProps<"div"> & {
  isActive?: boolean;
};

export const Checkpoint = ({
  className,
  isActive = false,
  ...props
}: CheckpointProps) => (
  <div
    className={cn(
      "not-prose flex items-center gap-3 rounded-md border p-3",
      isActive ? "border-primary/50 bg-primary/5" : "bg-muted/30",
      className
    )}
    {...props}
  />
);

export type CheckpointIconProps = ComponentProps<"div">;

export const CheckpointIcon = ({ className, ...props }: CheckpointIconProps) => (
  <div
    className={cn(
      "flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10",
      className
    )}
    {...props}
  >
    <BookmarkIcon className="size-4 text-primary" />
  </div>
);

export type CheckpointContentProps = ComponentProps<"div">;

export const CheckpointContent = ({
  className,
  ...props
}: CheckpointContentProps) => (
  <div className={cn("flex-1 min-w-0", className)} {...props} />
);

export type CheckpointTitleProps = ComponentProps<"div">;

export const CheckpointTitle = ({
  className,
  ...props
}: CheckpointTitleProps) => (
  <div
    className={cn("font-medium text-sm text-foreground truncate", className)}
    {...props}
  />
);

export type CheckpointMetaProps = ComponentProps<"div">;

export const CheckpointMeta = ({ className, ...props }: CheckpointMetaProps) => (
  <div
    className={cn(
      "flex items-center gap-2 text-xs text-muted-foreground",
      className
    )}
    {...props}
  />
);

export type CheckpointTimestampProps = ComponentProps<"span"> & {
  date?: Date;
};

export const CheckpointTimestamp = ({
  className,
  date,
  children,
  ...props
}: CheckpointTimestampProps) => (
  <span className={cn("flex items-center gap-1", className)} {...props}>
    <ClockIcon className="size-3" />
    {date
      ? date.toLocaleString(undefined, {
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
        })
      : children}
  </span>
);

export type CheckpointMessageCountProps = ComponentProps<"span"> & {
  count?: number;
};

export const CheckpointMessageCount = ({
  className,
  count,
  children,
  ...props
}: CheckpointMessageCountProps) => (
  <span className={cn("", className)} {...props}>
    {count !== undefined ? `${count} messages` : children}
  </span>
);

export type CheckpointActionsProps = ComponentProps<"div">;

export const CheckpointActions = ({
  className,
  ...props
}: CheckpointActionsProps) => (
  <div className={cn("flex items-center gap-2 shrink-0", className)} {...props} />
);

export type CheckpointRestoreButtonProps = ComponentProps<typeof Button> & {
  onRestore?: () => void;
};

export const CheckpointRestoreButton = ({
  className,
  onRestore,
  children = "Restore",
  ...props
}: CheckpointRestoreButtonProps) => (
  <Button
    variant="outline"
    size="sm"
    className={cn("gap-1.5", className)}
    onClick={onRestore}
    {...props}
  >
    <RotateCcwIcon className="size-3" />
    {children}
  </Button>
);
