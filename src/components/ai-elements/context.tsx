"use client";

import { cn } from "@/lib/utils";
import { CoinsIcon, FileTextIcon, ZapIcon } from "lucide-react";
import type { ComponentProps } from "react";

export type ContextProps = ComponentProps<"div">;

export const Context = ({ className, ...props }: ContextProps) => (
  <div
    className={cn(
      "not-prose flex flex-wrap items-center gap-4 rounded-md border bg-muted/30 px-4 py-2",
      className
    )}
    {...props}
  />
);

export type ContextItemProps = ComponentProps<"div">;

export const ContextItem = ({ className, ...props }: ContextItemProps) => (
  <div
    className={cn("flex items-center gap-2 text-sm", className)}
    {...props}
  />
);

export type ContextIconProps = ComponentProps<"div">;

export const ContextIcon = ({ className, children, ...props }: ContextIconProps) => (
  <div
    className={cn("flex items-center text-muted-foreground", className)}
    {...props}
  >
    {children}
  </div>
);

export type ContextLabelProps = ComponentProps<"span">;

export const ContextLabel = ({ className, ...props }: ContextLabelProps) => (
  <span
    className={cn("text-muted-foreground", className)}
    {...props}
  />
);

export type ContextValueProps = ComponentProps<"span">;

export const ContextValue = ({ className, ...props }: ContextValueProps) => (
  <span
    className={cn("font-medium text-foreground", className)}
    {...props}
  />
);

export type ContextDividerProps = ComponentProps<"div">;

export const ContextDivider = ({ className, ...props }: ContextDividerProps) => (
  <div
    className={cn("h-4 w-px bg-border", className)}
    {...props}
  />
);

// Preset context items

export type ContextTokensProps = ComponentProps<"div"> & {
  inputTokens?: number;
  outputTokens?: number;
  totalTokens?: number;
};

export const ContextTokens = ({
  className,
  inputTokens,
  outputTokens,
  totalTokens,
  ...props
}: ContextTokensProps) => {
  const total = totalTokens ?? (inputTokens ?? 0) + (outputTokens ?? 0);

  return (
    <ContextItem className={className} {...props}>
      <ContextIcon>
        <FileTextIcon className="size-4" />
      </ContextIcon>
      <ContextLabel>Tokens:</ContextLabel>
      <ContextValue>
        {total.toLocaleString()}
        {inputTokens !== undefined && outputTokens !== undefined && (
          <span className="text-xs text-muted-foreground ml-1">
            ({inputTokens.toLocaleString()} in / {outputTokens.toLocaleString()} out)
          </span>
        )}
      </ContextValue>
    </ContextItem>
  );
};

export type ContextCostProps = ComponentProps<"div"> & {
  cost?: number;
  currency?: string;
};

export const ContextCost = ({
  className,
  cost = 0,
  currency = "USD",
  ...props
}: ContextCostProps) => {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 4,
    maximumFractionDigits: 6,
  }).format(cost);

  return (
    <ContextItem className={className} {...props}>
      <ContextIcon>
        <CoinsIcon className="size-4" />
      </ContextIcon>
      <ContextLabel>Cost:</ContextLabel>
      <ContextValue>{formatted}</ContextValue>
    </ContextItem>
  );
};

export type ContextLatencyProps = ComponentProps<"div"> & {
  latencyMs?: number;
};

export const ContextLatency = ({
  className,
  latencyMs = 0,
  ...props
}: ContextLatencyProps) => {
  const formatted =
    latencyMs >= 1000
      ? `${(latencyMs / 1000).toFixed(2)}s`
      : `${latencyMs}ms`;

  return (
    <ContextItem className={className} {...props}>
      <ContextIcon>
        <ZapIcon className="size-4" />
      </ContextIcon>
      <ContextLabel>Latency:</ContextLabel>
      <ContextValue>{formatted}</ContextValue>
    </ContextItem>
  );
};

export type ContextModelProps = ComponentProps<"div"> & {
  model?: string;
};

export const ContextModel = ({
  className,
  model,
  ...props
}: ContextModelProps) => (
  <ContextItem className={className} {...props}>
    <ContextLabel>Model:</ContextLabel>
    <ContextValue className="font-mono text-xs">{model}</ContextValue>
  </ContextItem>
);
