"use client";

import { useEffect, useRef, useCallback } from "react";
import anime from "animejs";
import { cn } from "@/lib/utils";

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  opacity: number;
  velocityX: number;
  velocityY: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
}

interface ParticleFieldProps {
  className?: string;
  particleCount?: number;
  mouseInteraction?: boolean;
  mouseRadius?: number;
  mouseForce?: number;
  scrollEffect?: boolean;
}

export function ParticleField({
  className,
  particleCount = 50, // Reduced from 100 for subtlety
  mouseInteraction = true,
  mouseRadius = 150,
  mouseForce = 0.3, // Gentler mouse interaction
  scrollEffect = true,
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, isActive: false });
  const scrollRef = useRef(0);
  const animationFrameRef = useRef<number>(0);
  const animateFnRef = useRef<() => void>(() => {});
  const isInitializedRef = useRef(false);

  // Colors for particles - subtle and understated
  const primaryColor = "rgba(148, 163, 184,"; // subtle gray (text-muted)
  const accentColor = "rgba(34, 211, 238,"; // --accent cyan (rare)
  const primaryPurple = "rgba(139, 92, 246,"; // purple accent (very rare)

  // Initialize particles
  const initParticles = useCallback(
    (width: number, height: number) => {
      // Reduce count on mobile for performance
      const isMobile = window.innerWidth < 768;
      const adjustedCount = isMobile
        ? Math.floor(particleCount * 0.4)
        : particleCount;

      const particles: Particle[] = [];

      for (let i = 0; i < adjustedCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;

        // Color distribution: 85% white/gray, 10% cyan, 5% purple (very subtle accents)
        const colorRoll = Math.random();
        let color: string;
        if (colorRoll < 0.85) {
          color = primaryColor;
        } else if (colorRoll < 0.95) {
          color = accentColor;
        } else {
          color = primaryPurple;
        }

        // Size distribution: mostly small, uniform stars
        const sizeRoll = Math.random();
        let size: number;
        if (sizeRoll < 0.6) {
          size = 0.8 + Math.random() * 0.4; // 0.8-1.2px (majority tiny)
        } else if (sizeRoll < 0.9) {
          size = 1.2 + Math.random() * 0.6; // 1.2-1.8px (small)
        } else {
          size = 1.8 + Math.random() * 0.7; // 1.8-2.5px (few slightly larger)
        }

        particles.push({
          x,
          y,
          baseX: x,
          baseY: y,
          size,
          opacity: 0.15 + Math.random() * 0.25, // 0.15-0.4 (much more subtle)
          velocityX: (Math.random() - 0.5) * 0.15, // slower drift
          velocityY: (Math.random() - 0.5) * 0.15,
          twinkleSpeed: 0.005 + Math.random() * 0.01, // gentler twinkle
          twinklePhase: Math.random() * Math.PI * 2,
          color,
        });
      }

      particlesRef.current = particles;
    },
    [particleCount, primaryColor, accentColor, primaryPurple]
  );

  // Animation loop
  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const particles = particlesRef.current;
    const mouse = mouseRef.current;
    const scrollY = scrollRef.current;
    const dpr = Math.min(window.devicePixelRatio, 2);

    particles.forEach((particle) => {
      // 1. Apply base drift movement
      particle.x += particle.velocityX;
      particle.y += particle.velocityY;

      // 2. Apply scroll effect (particles drift up as page scrolls)
      if (scrollEffect) {
        particle.y -= scrollY * 0.0002;
      }

      // 3. Apply mouse interaction (gentle repulsion)
      if (mouse.isActive && mouseInteraction) {
        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouseRadius && distance > 0) {
          const force = (1 - distance / mouseRadius) * mouseForce;
          particle.x += (dx / distance) * force;
          particle.y += (dy / distance) * force;
        }
      }

      // 4. Gently return to base position when mouse inactive
      if (!mouse.isActive) {
        particle.x += (particle.baseX - particle.x) * 0.01;
        particle.y += (particle.baseY - particle.y) * 0.01;
      }

      // 5. Wrap around edges
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      if (particle.x < 0) {
        particle.x = width;
        particle.baseX = width;
      }
      if (particle.x > width) {
        particle.x = 0;
        particle.baseX = 0;
      }
      if (particle.y < 0) {
        particle.y = height;
        particle.baseY = height;
      }
      if (particle.y > height) {
        particle.y = 0;
        particle.baseY = 0;
      }

      // 6. Twinkle effect (very gentle opacity variation)
      particle.twinklePhase += particle.twinkleSpeed;
      const twinkle = Math.sin(particle.twinklePhase) * 0.1 + 0.9; // 0.8-1.0 range
      const currentOpacity = particle.opacity * twinkle;

      // 7. Draw particle
      ctx.beginPath();
      ctx.arc(
        particle.x * dpr,
        particle.y * dpr,
        particle.size * dpr,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = `${particle.color}${currentOpacity})`;
      ctx.fill();
    });

    animationFrameRef.current = requestAnimationFrame(() => animateFnRef.current());
  }, [mouseInteraction, mouseRadius, mouseForce, scrollEffect]);

  // Keep the ref updated with the latest animate function
  animateFnRef.current = animate;

  // Setup canvas and start animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Setup canvas size with device pixel ratio
    const setupCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      // Use window dimensions for full-page coverage
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      // Set CSS dimensions to match
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Reinitialize particles if already initialized
      if (isInitializedRef.current) {
        initParticles(width, height);
      }

      return { width, height };
    };

    // Initial setup with a small delay to ensure parent is rendered
    const initTimeout = setTimeout(() => {
      const { width, height } = setupCanvas();
      initParticles(width, height);
      isInitializedRef.current = true;
      animate();
    }, 100);

    // Throttled resize handler
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(setupCanvas, 100);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameRef.current);
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
      clearTimeout(initTimeout);
    };
  }, [initParticles, animate]);

  // Mouse interaction
  useEffect(() => {
    if (!mouseInteraction) return;

    const handleMouseMove = (e: MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        isActive: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.isActive = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseInteraction]);

  // Scroll effect
  useEffect(() => {
    if (!scrollEffect) return;

    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      scrollRef.current = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      // Reset scroll delta after a short time
      setTimeout(() => {
        scrollRef.current = 0;
      }, 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrollEffect]);

  // Pause animation when tab not visible
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameRef.current);
      } else {
        animate();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [animate]);

  // Entrance animation with anime.js
  useEffect(() => {
    if (canvasRef.current) {
      anime({
        targets: canvasRef.current,
        opacity: [0, 1],
        duration: 1500,
        easing: "easeOutQuart",
        delay: 300,
      });
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={cn("absolute top-0 left-0 w-full h-full pointer-events-none", className)}
      style={{ opacity: 0, willChange: "transform" }}
      aria-hidden="true"
    />
  );
}
