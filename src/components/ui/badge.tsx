import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-3 py-1 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3.5 gap-1.5 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] transition-all duration-300 overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-gradient-to-r from-primary to-primary/90 text-white shadow-[0_2px_8px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_12px_rgba(99,102,241,0.35)]",
        secondary:
          "border-border bg-surface-light text-text-secondary hover:bg-surface hover:border-border-light hover:shadow-sm",
        destructive:
          "border-transparent bg-destructive text-white hover:bg-destructive/90 shadow-[0_2px_8px_rgba(239,68,68,0.25)]",
        outline:
          "border-border text-text-primary hover:bg-surface-light hover:border-border-light",
        accent:
          "border-accent/30 bg-accent/15 text-accent hover:bg-accent/25 hover:border-accent/50 hover:shadow-[0_0_12px_rgba(34,211,238,0.2)]",
        success:
          "border-success/30 bg-success/15 text-success hover:bg-success/25 hover:border-success/50 hover:shadow-[0_0_12px_rgba(16,185,129,0.2)]",
        glow:
          "border-primary/40 bg-primary/10 text-primary backdrop-blur-sm hover:bg-primary/20 hover:border-primary/60 hover:shadow-[0_0_20px_rgba(99,102,241,0.25)] shadow-[0_0_10px_rgba(99,102,241,0.15)]",
        gradient:
          "border-transparent bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] text-white animate-[gradientShift_4s_ease_infinite] shadow-[0_2px_10px_rgba(99,102,241,0.3)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
