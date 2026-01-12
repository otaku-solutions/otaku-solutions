"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Clock, RotateCcw, Sparkles } from "lucide-react";

interface SessionExpiredProps {
  isOpen: boolean;
  onStartNew: () => void;
  className?: string;
}

export function SessionExpired({
  isOpen,
  onStartNew,
  className,
}: SessionExpiredProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen || !contentRef.current) return;

    anime({
      targets: contentRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(100, { start: 200 }),
      duration: 500,
      easing: "easeOutQuart",
    });
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center p-4",
        className
      )}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        style={{
          animation: "fadeIn 0.3s ease-out forwards",
        }}
      />

      {/* Modal Content */}
      <div
        ref={contentRef}
        className="relative z-10 w-full max-w-md rounded-2xl bg-surface border border-border p-6 shadow-2xl"
        style={{
          animation: "scaleIn 0.3s ease-out forwards",
        }}
      >
        {/* Icon */}
        <div className="animate-item opacity-0 flex justify-center mb-6">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <Clock className="w-8 h-8 text-red-400" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold">!</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="animate-item opacity-0 text-2xl font-bold text-center text-text-primary mb-2">
          Session Expired
        </h2>

        {/* Description */}
        <p className="animate-item opacity-0 text-center text-text-secondary mb-6">
          Your 15-minute demo session has ended. Don&apos;t worry, you can start
          a new session to continue exploring our AI capabilities.
        </p>

        {/* Features list */}
        <div className="animate-item opacity-0 space-y-2 mb-6">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Each session includes 15 minutes of AI interaction</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Switch between OpenAI and Anthropic models</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Explore MCP tool integrations</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="animate-item opacity-0">
          <Button
            onClick={onStartNew}
            className="w-full h-11 gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Start New Session
          </Button>
        </div>

        {/* Footer note */}
        <p className="animate-item opacity-0 text-center text-xs text-text-muted mt-4">
          Your previous conversation will not be saved
        </p>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}

export default SessionExpired;
