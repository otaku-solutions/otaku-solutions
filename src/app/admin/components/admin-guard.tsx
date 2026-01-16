"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import anime from "animejs";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface AdminGuardProps {
  children: React.ReactNode;
  className?: string;
}

interface AdminSession {
  userId: string;
  email: string;
  role: string;
}

/**
 * Admin guard for admin-only routes
 * Uses separate admin auth (email/password), not OAuth
 */
export function AdminGuard({ children, className }: AdminGuardProps) {
  const router = useRouter();
  const loadingRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<AdminSession | null>(null);

  // Check admin session
  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/admin/auth");
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.user) {
            setSession(data.user);
          } else {
            router.push("/admin/login");
          }
        } else {
          router.push("/admin/login");
        }
      } catch {
        router.push("/admin/login");
      } finally {
        setIsLoading(false);
      }
    }
    checkSession();
  }, [router]);

  // Animate loading state
  useEffect(() => {
    if (isLoading && loadingRef.current) {
      anime({
        targets: loadingRef.current.querySelectorAll(".animate-item"),
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(100),
        duration: 500,
        easing: "easeOutQuart",
      });
    }
  }, [isLoading]);

  // Loading state
  if (isLoading) {
    return (
      <div
        ref={loadingRef}
        className={cn(
          "min-h-screen flex flex-col items-center justify-center p-8 bg-background",
          className
        )}
      >
        <div className="animate-item opacity-0 w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
        <h3 className="animate-item opacity-0 text-lg font-medium text-text-primary mb-2">
          Checking Access
        </h3>
        <p className="animate-item opacity-0 text-sm text-text-muted text-center max-w-sm">
          Verifying your admin credentials...
        </p>
      </div>
    );
  }

  // Not authenticated (will redirect)
  if (!session) {
    return null;
  }

  // Authenticated admin - render children
  return <>{children}</>;
}

export default AdminGuard;
