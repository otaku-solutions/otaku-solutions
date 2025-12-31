"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cardVariants = cva(
  "rounded-xl border text-card-foreground transition-all duration-300 transform-gpu relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-surface border-border shadow-subtle",
        glass: "bg-surface/50 backdrop-blur-xl border-border/50 shadow-subtle",
        elevated: "bg-surface border-border shadow-elevated",
        ghost: "bg-transparent border-transparent",
        gradient: "bg-gradient-to-br from-surface via-surface to-surface-light border-border shadow-subtle",
      },
      hover: {
        true: [
          "hover:border-primary/30 hover:shadow-[0_8px_30px_rgba(99,102,241,0.12)]",
          "hover:-translate-y-1.5",
          "before:absolute before:inset-0 before:rounded-xl before:opacity-0 before:transition-opacity before:duration-300",
          "before:bg-gradient-to-br before:from-primary/5 before:via-transparent before:to-accent/5",
          "hover:before:opacity-100",
        ].join(" "),
        false: "",
      },
      glow: {
        true: [
          "after:absolute after:inset-[-1px] after:rounded-xl after:-z-10",
          "after:bg-gradient-to-r after:from-primary/20 after:via-accent/20 after:to-primary/20",
          "after:opacity-0 after:transition-opacity after:duration-500",
          "hover:after:opacity-100",
          "after:blur-sm",
        ].join(" "),
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      hover: false,
      glow: false,
    },
  }
);

interface CardProps
  extends React.ComponentProps<"div">,
    VariantProps<typeof cardVariants> {}

function Card({ className, variant, hover, glow, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      className={cn(cardVariants({ variant, hover, glow }), className)}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col gap-1.5 p-6", className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("text-lg font-semibold leading-none text-text-primary", className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-text-secondary", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("ml-auto", className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("p-6 pt-0", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center p-6 pt-0", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  cardVariants,
};
export type { CardProps };
