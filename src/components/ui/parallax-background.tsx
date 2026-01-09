"use client";

import { useEffect, useMemo, useRef } from "react";

interface ParallaxBackgroundProps {
  className?: string;
  showGrid?: boolean;
  showParticles?: boolean;
  particleCount?: number;
}

export function ParallaxBackground({
  className = "",
  showGrid = true,
  showParticles = true,
  particleCount = 15,
}: ParallaxBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId: number;

    const handleScroll = () => {
      rafId = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const elements = container.querySelectorAll(".parallax-layer");

        elements.forEach((el, i) => {
          const element = el as HTMLElement;
          const speed = 0.03 + i * 0.02;
          const yPos = scrollY * speed;
          element.style.transform = `translateY(${yPos}px)`;
        });
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Generate random particles once
  const particles = useMemo(() => Array.from({ length: particleCount }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: 2 + Math.random() * 3,
    opacity: 0.1 + Math.random() * 0.2,
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${3 + Math.random() * 4}s`,
  })), [particleCount]);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 pointer-events-none overflow-hidden -z-10 ${className}`}
    >
      {/* Gradient orbs with parallax */}
      <div
        className="parallax-layer absolute top-[5%] left-[10%] w-[600px] h-[600px] rounded-full blur-[180px] opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%)",
        }}
      />
      <div
        className="parallax-layer absolute top-[30%] right-[5%] w-[500px] h-[500px] rounded-full blur-[150px] opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.25) 0%, transparent 70%)",
        }}
      />
      <div
        className="parallax-layer absolute bottom-[10%] left-[25%] w-[700px] h-[700px] rounded-full blur-[200px] opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%)",
        }}
      />

      {/* Subtle grid pattern */}
      {showGrid && (
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(var(--border) 1px, transparent 1px),
              linear-gradient(90deg, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      )}

      {/* Floating particles */}
      {showParticles &&
        particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full animate-float"
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: "var(--accent)",
              opacity: particle.opacity,
              animationDelay: particle.animationDelay,
              animationDuration: particle.animationDuration,
            }}
          />
        ))}
    </div>
  );
}

// Simpler version for specific sections
interface SectionBackgroundProps {
  variant?: "primary" | "accent" | "mixed";
  position?: "left" | "right" | "center";
  className?: string;
}

export function SectionBackground({
  variant = "primary",
  position = "center",
  className = "",
}: SectionBackgroundProps) {
  const positionClasses = {
    left: "left-0",
    right: "right-0",
    center: "left-1/2 -translate-x-1/2",
  };

  const gradients = {
    primary:
      "radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)",
    accent:
      "radial-gradient(circle, rgba(34, 211, 238, 0.12) 0%, transparent 70%)",
    mixed:
      "radial-gradient(ellipse, rgba(99, 102, 241, 0.1) 0%, rgba(34, 211, 238, 0.05) 50%, transparent 70%)",
  };

  return (
    <div
      className={`absolute top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] pointer-events-none ${positionClasses[position]} ${className}`}
      style={{ background: gradients[variant] }}
    />
  );
}
