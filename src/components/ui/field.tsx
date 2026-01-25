import * as React from "react";
import { cn } from "@/lib/utils";

interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
}

function Field({ className, disabled, ...props }: FieldProps) {
  return (
    <div
      data-slot="field"
      data-disabled={disabled || undefined}
      className={cn(
        "space-y-2.5",
        "transition-opacity duration-200",
        disabled && "opacity-40 pointer-events-none",
        className
      )}
      {...props}
    />
  );
}

function FieldLabel({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      data-slot="field-label"
      className={cn(
        "block text-[13px] font-medium tracking-wide text-text-primary/90",
        "transition-colors duration-150",
        className
      )}
      {...props}
    />
  );
}

function FieldDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-[12px] leading-relaxed text-text-muted/80",
        "tracking-wide",
        className
      )}
      {...props}
    />
  );
}

function FieldError({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="field-error"
      role="alert"
      className={cn(
        "text-[12px] font-medium text-red-400",
        "flex items-center gap-1.5",
        "animate-in fade-in-0 slide-in-from-top-1 duration-200",
        className
      )}
      {...props}
    />
  );
}

export { Field, FieldLabel, FieldDescription, FieldError };
