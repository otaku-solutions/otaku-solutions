"use client";

/* eslint-disable react-hooks/immutability */
import React, { useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

// Configuration
const ROWS = 150;
const COLS = 100;
const NUM_WANDERERS = 5;
const FADE_DURATION = 2000;

// Colors
const colors = [
  "rgba(99, 102, 241, 0.4)",   // indigo
  "rgba(99, 102, 241, 0.5)",
  "rgba(99, 102, 241, 0.6)",
  "rgba(34, 211, 238, 0.35)",  // cyan
  "rgba(34, 211, 238, 0.45)",
];

interface Wanderer {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface BackgroundBoxesProps {
  className?: string;
}

export function BackgroundBoxes({ className }: BackgroundBoxesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const boxesRef = useRef<HTMLDivElement[][]>([]);
  const wanderersRef = useRef<Wanderer[]>([]);
  const activationsRef = useRef<Map<string, { color: string; startTime: number }>>(new Map());
  const animationRef = useRef<number>(0);

  // Initialize wanderers
  useEffect(() => {
    wanderersRef.current = Array.from({ length: NUM_WANDERERS }, () => ({
      x: Math.random() * COLS,
      y: Math.random() * ROWS,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: 3 + Math.random() * 4,
    }));
  }, []);

  // Animation loop using direct DOM manipulation
  useEffect(() => {
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const delta = currentTime - lastTime;

      if (delta > 30) {
        lastTime = currentTime;
        const now = Date.now();

        // Update wanderers
        wanderersRef.current = wanderersRef.current.map(w => {
          const ax = (Math.random() - 0.5) * 0.04;
          const ay = (Math.random() - 0.5) * 0.04;
          let newVx = (w.vx + ax) * 0.98;
          let newVy = (w.vy + ay) * 0.98;
          const maxSpeed = 0.35;
          newVx = Math.max(-maxSpeed, Math.min(maxSpeed, newVx));
          newVy = Math.max(-maxSpeed, Math.min(maxSpeed, newVy));
          return {
            ...w,
            x: (w.x + newVx + COLS) % COLS,
            y: (w.y + newVy + ROWS) % ROWS,
            vx: newVx,
            vy: newVy,
          };
        });

        // Light up boxes near wanderers
        wanderersRef.current.forEach(w => {
          const cx = Math.floor(w.x);
          const cy = Math.floor(w.y);

          for (let dx = -Math.ceil(w.radius); dx <= Math.ceil(w.radius); dx++) {
            for (let dy = -Math.ceil(w.radius); dy <= Math.ceil(w.radius); dy++) {
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist <= w.radius && Math.random() > 0.65) {
                const bx = (cx + dx + COLS) % COLS;
                const by = (cy + dy + ROWS) % ROWS;
                const key = `${by}-${bx}`;

                if (!activationsRef.current.has(key)) {
                  const color = colors[Math.floor(Math.random() * colors.length)];
                  activationsRef.current.set(key, { color, startTime: now });

                  // Direct DOM update
                  const box = boxesRef.current[by]?.[bx];
                  if (box) {
                    box.style.backgroundColor = color;
                    box.style.opacity = "1";
                  }
                }
              }
            }
          }
        });

        // Fade out old activations
        activationsRef.current.forEach((activation, key) => {
          const age = now - activation.startTime;
          const opacity = Math.max(0, 1 - age / FADE_DURATION);

          if (opacity <= 0.01) {
            activationsRef.current.delete(key);
            const [row, col] = key.split("-").map(Number);
            const box = boxesRef.current[row]?.[col];
            if (box) {
              box.style.backgroundColor = "transparent";
              box.style.opacity = "0";
            }
          } else {
            const [row, col] = key.split("-").map(Number);
            const box = boxesRef.current[row]?.[col];
            if (box) {
              box.style.opacity = String(opacity);
            }
          }
        });
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  // Handle hover
  const handleHover = useCallback((row: number, col: number) => {
    const now = Date.now();
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const bx = (col + dx + COLS) % COLS;
        const by = (row + dy + ROWS) % ROWS;
        const key = `${by}-${bx}`;
        const color = "rgba(99, 102, 241, 0.7)";
        activationsRef.current.set(key, { color, startTime: now });
        const box = boxesRef.current[by]?.[bx];
        if (box) {
          box.style.backgroundColor = color;
          box.style.opacity = "1";
        }
      }
    }
  }, []);

  // Store box refs - intentionally mutating refs for performance
  const setBoxRef = useCallback((row: number, col: number, el: HTMLDivElement | null) => {
    if (!boxesRef.current[row]) {
      boxesRef.current[row] = [];
    }
    if (el) {
      boxesRef.current[row][col] = el;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "absolute -top-1/4 left-1/4 z-0 flex h-full w-full -translate-x-1/2 -translate-y-1/2 p-4",
        className
      )}
      style={{
        transform: "translate(-40%, -60%) skewX(-48deg) skewY(14deg) scale(0.675) rotate(0deg) translateZ(0)",
      }}
    >
      {Array.from({ length: ROWS }).map((_, rowIdx) => (
        <div key={`row-${rowIdx}`} className="relative h-8 w-16 border-l border-slate-700">
          {Array.from({ length: COLS }).map((_, colIdx) => (
            <div
              key={`col-${colIdx}`}
              ref={(el) => setBoxRef(rowIdx, colIdx, el)}
              className="relative h-8 w-16 border-t border-r border-slate-700 transition-opacity duration-200"
              style={{ backgroundColor: "transparent", opacity: 0 }}
              onMouseEnter={() => handleHover(rowIdx, colIdx)}
            >
              {colIdx % 2 === 0 && rowIdx % 2 === 0 && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="pointer-events-none absolute -top-[14px] -left-[22px] h-6 w-10 stroke-[1px] text-slate-700"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                </svg>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export const Boxes = React.memo(BackgroundBoxes);
