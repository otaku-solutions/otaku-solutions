"use client";

import { cn } from "@/lib/utils";
import type { HTMLAttributes, SVGAttributes } from "react";

export type LoaderIconProps = SVGAttributes<SVGSVGElement> & {
  size?: number;
};

export const LoaderIcon = ({
  className,
  size = 16,
  ...props
}: LoaderIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("animate-spin", className)}
    {...props}
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

export type LoaderProps = HTMLAttributes<HTMLDivElement> & {
  size?: number;
  text?: string;
};

export const Loader = ({
  className,
  size = 16,
  text,
  ...props
}: LoaderProps) => (
  <div
    className={cn(
      "flex items-center justify-start gap-2 text-muted-foreground",
      className
    )}
    {...props}
  >
    <LoaderIcon size={size} />
    {text && <span className="text-sm">{text}</span>}
  </div>
);

// Centered loader variant
export type LoaderCenteredProps = HTMLAttributes<HTMLDivElement> & {
  size?: number;
  text?: string;
};

export const LoaderCentered = ({
  className,
  size = 24,
  text,
  ...props
}: LoaderCenteredProps) => (
  <div
    className={cn(
      "flex flex-col items-center justify-center gap-3 py-8 text-muted-foreground",
      className
    )}
    {...props}
  >
    <LoaderIcon size={size} />
    {text && <span className="text-sm">{text}</span>}
  </div>
);

// Inline loader for buttons/text
export type LoaderInlineProps = HTMLAttributes<HTMLSpanElement> & {
  size?: number;
};

export const LoaderInline = ({
  className,
  size = 14,
  ...props
}: LoaderInlineProps) => (
  <span
    className={cn("inline-flex items-center", className)}
    {...props}
  >
    <LoaderIcon size={size} />
  </span>
);

// Dots loader variant
export type LoaderDotsProps = HTMLAttributes<HTMLDivElement>;

export const LoaderDots = ({ className, ...props }: LoaderDotsProps) => (
  <div
    className={cn("flex items-center gap-1", className)}
    {...props}
  >
    <span className="size-1.5 rounded-full bg-current animate-bounce [animation-delay:-0.3s]" />
    <span className="size-1.5 rounded-full bg-current animate-bounce [animation-delay:-0.15s]" />
    <span className="size-1.5 rounded-full bg-current animate-bounce" />
  </div>
);

// Pulse loader variant
export type LoaderPulseProps = HTMLAttributes<HTMLDivElement> & {
  size?: number;
};

export const LoaderPulse = ({
  className,
  size = 8,
  ...props
}: LoaderPulseProps) => (
  <div
    className={cn("flex items-center justify-center", className)}
    {...props}
  >
    <span
      className="rounded-full bg-current animate-pulse"
      style={{ width: size, height: size }}
    />
  </div>
);
