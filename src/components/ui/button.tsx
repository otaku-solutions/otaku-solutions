"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background transform-gpu overflow-hidden",
  {
    variants: {
      variant: {
        default: cn(
          "bg-gradient-to-r from-primary to-primary/90 text-white",
          "shadow-[0_2px_10px_rgba(99,102,241,0.3)]",
          "hover:shadow-[0_4px_20px_rgba(99,102,241,0.4)] hover:from-primary hover:to-primary",
          "hover:scale-[1.02]",
          "active:scale-[0.98] active:shadow-[0_1px_5px_rgba(99,102,241,0.2)]"
        ),
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20",
        outline: cn(
          "bg-transparent text-primary border border-primary/50",
          "hover:bg-primary/5 hover:border-primary",
          "hover:shadow-[0_0_25px_rgba(99,102,241,0.2)]",
          "hover:scale-[1.02]",
          "active:scale-[0.98]"
        ),
        secondary: cn(
          "bg-surface text-text-primary border border-border",
          "hover:bg-surface-light hover:border-border-light",
          "hover:shadow-[0_4px_15px_rgba(0,0,0,0.1)]",
          "hover:scale-[1.02]",
          "active:scale-[0.98]"
        ),
        ghost: cn(
          "bg-transparent text-text-secondary",
          "hover:text-text-primary hover:bg-surface/50",
          "active:scale-[0.98]"
        ),
        link: "text-primary underline-offset-4 hover:underline",
        glow: cn(
          "bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%]",
          "text-white font-semibold",
          "shadow-[0_0_20px_rgba(99,102,241,0.4)]",
          "hover:shadow-[0_0_30px_rgba(99,102,241,0.6)]",
          "hover:animate-[gradientShift_3s_ease_infinite]",
          "hover:scale-[1.03]",
          "active:scale-[0.98]"
        ),
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 rounded-md gap-1.5 px-3 text-xs",
        lg: "h-12 rounded-lg px-8 py-3.5 text-base gap-2.5",
        xl: "h-14 rounded-xl px-10 py-4 text-lg gap-3",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
  shine?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      isLoading = false,
      shine = true,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        data-slot="button"
        className={cn(
          buttonVariants({ variant, size }),
          shine && variant === "default" && "btn-shine",
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        <span className="relative z-10 flex items-center gap-inherit">
          {children}
        </span>
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
export type { ButtonProps };
