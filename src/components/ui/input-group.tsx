import * as React from "react";
import { cn } from "@/lib/utils";

interface InputGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  hasError?: boolean;
}

function InputGroup({ className, hasError, ...props }: InputGroupProps) {
  return (
    <div
      data-slot="input-group"
      data-error={hasError || undefined}
      className={cn(
        "relative flex items-stretch",
        "rounded-lg",
        "bg-surface/30",
        "border border-white/[0.08]",
        "shadow-[0_0_0_1px_rgba(0,0,0,0.5),0_2px_4px_rgba(0,0,0,0.1)]",
        "transition-all duration-200 ease-out",
        // Hover state
        "hover:border-white/[0.12] hover:bg-surface/40",
        // Focus-within state
        "focus-within:border-primary/50 focus-within:bg-surface/50",
        "focus-within:shadow-[0_0_0_1px_rgba(0,0,0,0.5),0_0_0_3px_rgba(99,102,241,0.15)]",
        // Error state
        hasError && [
          "border-red-500/40",
          "focus-within:border-red-500/60",
          "focus-within:shadow-[0_0_0_1px_rgba(0,0,0,0.5),0_0_0_3px_rgba(239,68,68,0.15)]",
        ],
        // Remove inner borders for seamless look
        "[&>*]:border-0 [&>*]:shadow-none [&>*]:bg-transparent",
        "[&>*]:focus:ring-0 [&>*]:focus-visible:ring-0",
        "[&>input]:rounded-none [&>input]:rounded-r-lg",
        "[&>button]:rounded-none [&>button]:rounded-l-lg",
        className
      )}
      {...props}
    />
  );
}

interface InputGroupTextProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "left" | "right";
}

function InputGroupText({
  className,
  ...props
}: InputGroupTextProps) {
  return (
    <div
      data-slot="input-group-text"
      className={cn(
        "flex items-center justify-center",
        "px-3",
        "text-text-muted/60",
        "border-r border-white/[0.06]",
        "[&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  );
}

export { InputGroup, InputGroupText };
