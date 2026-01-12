"use client";

import { useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import anime from "animejs";
import { cn } from "@/lib/utils";
import { Loader2, Lock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AuthGuardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Authentication guard for playground
 * Shows loading state while checking auth, redirects if not authenticated
 */
export function AuthGuard({ children, className }: AuthGuardProps) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const loadingRef = useRef<HTMLDivElement>(null);

  // Animate loading state
  useEffect(() => {
    if (status === "loading" && loadingRef.current) {
      anime({
        targets: loadingRef.current.querySelectorAll(".animate-item"),
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(100),
        duration: 500,
        easing: "easeOutQuart",
      });
    }
  }, [status]);

  // Loading state
  if (status === "loading") {
    return (
      <div
        ref={loadingRef}
        className={cn(
          "min-h-[400px] flex flex-col items-center justify-center p-8",
          className
        )}
      >
        <div className="animate-item opacity-0 w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
        <h3 className="animate-item opacity-0 text-lg font-medium text-text-primary mb-2">
          Loading Playground
        </h3>
        <p className="animate-item opacity-0 text-sm text-text-muted text-center max-w-sm">
          Checking your authentication status...
        </p>
      </div>
    );
  }

  // Not authenticated
  if (!session) {
    return (
      <div
        className={cn(
          "min-h-[400px] flex flex-col items-center justify-center p-8 rounded-2xl bg-surface border border-border",
          className
        )}
      >
        <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
          <Lock className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          Authentication Required
        </h3>
        <p className="text-sm text-text-muted text-center max-w-sm mb-6">
          Sign in with your Google account to access the AI Playground and start
          your 15-minute demo session.
        </p>

        {/* Features list */}
        <div className="space-y-2 mb-6">
          {[
            "Chat with OpenAI and Anthropic models",
            "Access Google Workspace tools",
            "15-minute interactive session",
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-text-secondary">
              <Sparkles className="w-4 h-4 text-accent" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <Button
          onClick={() => router.push("/playground/login")}
          className="gap-2"
        >
          <Lock className="w-4 h-4" />
          Sign In to Continue
        </Button>
      </div>
    );
  }

  // Authenticated - render children
  return <>{children}</>;
}

export default AuthGuard;
