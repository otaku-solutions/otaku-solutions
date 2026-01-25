"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const sizeClasses = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

interface StarRatingProps {
  value: number;
  onChange?: (value: number) => void;
  readonly?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

function StarRating({
  value,
  onChange,
  readonly = false,
  size = "md",
  className,
}: StarRatingProps) {
  const isInteractive = !readonly && onChange;

  return (
    <div
      className={cn("flex items-center gap-1", className)}
      role={isInteractive ? "radiogroup" : "img"}
      aria-label={`Rating: ${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((starValue) => {
        const isFilled = starValue <= value;

        if (isInteractive) {
          return (
            <button
              key={starValue}
              type="button"
              role="radio"
              aria-checked={starValue === value}
              aria-label={`${starValue} star${starValue > 1 ? "s" : ""}`}
              onClick={() => onChange(starValue)}
              className="p-0.5 hover:scale-110 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
            >
              <Star
                className={cn(
                  sizeClasses[size],
                  "transition-colors",
                  isFilled
                    ? "fill-yellow-500 text-yellow-500"
                    : "text-muted-foreground hover:text-yellow-400"
                )}
              />
            </button>
          );
        }

        return (
          <Star
            key={starValue}
            className={cn(
              sizeClasses[size],
              isFilled
                ? "fill-yellow-500 text-yellow-500"
                : "text-muted-foreground"
            )}
          />
        );
      })}
    </div>
  );
}

export { StarRating };
export type { StarRatingProps };
