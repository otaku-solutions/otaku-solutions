"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { memo, type ElementType, type ComponentProps } from "react";

export type ShimmerProps<T extends ElementType = "p"> = {
  children: string;
  as?: T;
  className?: string;
  duration?: number;
  spread?: number;
} & Omit<ComponentProps<T>, "children" | "className">;

const ShimmerComponent = <T extends ElementType = "p">({
  children,
  as,
  className,
  duration = 2,
  spread = 2,
  ...props
}: ShimmerProps<T>) => {
  const Component = as || "p";
  const textLength = children.length;
  const gradientSpread = textLength * spread;

  return (
    <Component
      className={cn(
        "relative inline-block bg-clip-text text-transparent",
        className
      )}
      style={{
        backgroundImage: `linear-gradient(
          90deg,
          var(--shimmer-color-1, hsl(var(--muted-foreground))) 0%,
          var(--shimmer-color-2, hsl(var(--foreground))) 50%,
          var(--shimmer-color-1, hsl(var(--muted-foreground))) 100%
        )`,
        backgroundSize: `${gradientSpread}% 100%`,
      }}
      {...props}
    >
      <motion.span
        className="absolute inset-0 bg-clip-text text-transparent"
        style={{
          backgroundImage: `linear-gradient(
            90deg,
            transparent 0%,
            var(--shimmer-highlight, hsl(var(--foreground))) 50%,
            transparent 100%
          )`,
          backgroundSize: `${gradientSpread}% 100%`,
        }}
        animate={{
          backgroundPosition: [`-${gradientSpread}% 0%`, `${gradientSpread}% 0%`],
        }}
        transition={{
          duration,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {children}
      </motion.span>
      {children}
    </Component>
  );
};

export const Shimmer = memo(ShimmerComponent) as typeof ShimmerComponent;

// Simple loading text variant
export type ShimmerLoadingProps = {
  text?: string;
  className?: string;
  duration?: number;
};

export const ShimmerLoading = memo(
  ({ text = "Loading...", className, duration = 1.5 }: ShimmerLoadingProps) => (
    <Shimmer as="span" className={className} duration={duration}>
      {text}
    </Shimmer>
  )
);

ShimmerLoading.displayName = "ShimmerLoading";
