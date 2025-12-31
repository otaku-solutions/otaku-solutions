"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";

interface AnimatedTextProps {
  text: string;
  animation?: "words" | "chars" | "lines";
  delay?: number;
  staggerDelay?: number;
  duration?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  easing?: string;
  onComplete?: () => void;
}

export function AnimatedText({
  text,
  animation = "words",
  delay = 0,
  staggerDelay = 60,
  duration = 600,
  className = "",
  as: Component = "span",
  easing = "easeOutQuart",
  onComplete,
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!containerRef.current || hasAnimated.current) return;

    const elements = containerRef.current.querySelectorAll(".animate-unit");
    if (elements.length === 0) return;

    hasAnimated.current = true;

    anime({
      targets: elements,
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(staggerDelay, { start: delay }),
      duration,
      easing,
      complete: onComplete,
    });
  }, [delay, staggerDelay, duration, easing, onComplete]);

  const renderContent = () => {
    if (animation === "chars") {
      return text.split("").map((char, i) => (
        <span
          key={i}
          className="animate-unit inline-block opacity-0"
          style={{ whiteSpace: char === " " ? "pre" : undefined }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ));
    }

    if (animation === "words") {
      return text.split(" ").map((word, i, arr) => (
        <span key={i} className="inline-block">
          <span className="animate-unit inline-block opacity-0">{word}</span>
          {i < arr.length - 1 && <span>&nbsp;</span>}
        </span>
      ));
    }

    if (animation === "lines") {
      return text.split("\n").map((line, i) => (
        <span key={i} className="animate-unit block opacity-0">
          {line}
        </span>
      ));
    }

    return text;
  };

  return (
    <Component
      ref={containerRef as React.RefObject<HTMLElement & HTMLDivElement>}
      className={className}
    >
      {renderContent()}
    </Component>
  );
}

// Gradient animated text component
interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
}

export function GradientText({
  children,
  className = "",
  animate = false,
}: GradientTextProps) {
  return (
    <span
      className={`${
        animate ? "text-gradient-animated" : "text-gradient"
      } ${className}`}
    >
      {children}
    </span>
  );
}
