"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import anime from "animejs";
import {
  Lock,
  Clock,
  Shield,
  Sparkles,
  Mail,
  FileText,
  Video,
  Search,
  HardDrive,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Google Icon SVG Component
function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

const scopeFeatures = [
  {
    icon: Mail,
    title: "Gmail Access",
    description: "Read emails and attachments",
    scope: "gmail.readonly",
  },
  {
    icon: HardDrive,
    title: "Google Drive",
    description: "Access files and folders",
    scope: "drive.readonly",
  },
  {
    icon: FileText,
    title: "Google Docs",
    description: "Read document content",
    scope: "documents.readonly",
  },
  {
    icon: Search,
    title: "Search Console",
    description: "View website analytics",
    scope: "webmasters.readonly",
  },
  {
    icon: Video,
    title: "YouTube",
    description: "Access channel data",
    scope: "youtube.readonly",
  },
];

const securityFeatures = [
  {
    icon: Clock,
    title: "15-Minute Session",
    description: "Sessions automatically expire for security",
  },
  {
    icon: Shield,
    title: "Read-Only Access",
    description: "We only request read permissions",
  },
  {
    icon: Lock,
    title: "Secure Authentication",
    description: "OAuth 2.0 with encrypted tokens",
  },
];

function LoginContent() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/playground";
  const error = searchParams.get("error");

  useEffect(() => {
    if (!pageRef.current) return;

    anime({
      targets: pageRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(80),
      duration: 700,
      easing: "easeOutQuart",
    });
  }, []);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn("google", { callbackUrl });
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-grid-tech opacity-10" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/15 blur-[120px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border mb-6">
                <Lock className="w-4 h-4 text-accent" />
                <span className="text-sm text-text-secondary">
                  Secure Authentication
                </span>
              </div>

              <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                Sign in to{" "}
                <span className="text-gradient">Playground</span>
              </h1>

              <p className="animate-item opacity-0 text-xl text-text-secondary max-w-2xl mx-auto">
                Connect your Google account to unlock AI-powered tools that
                integrate with your Google services.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="animate-item opacity-0 mb-8 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-center">
                <p className="text-destructive">
                  {error === "OAuthAccountNotLinked"
                    ? "This email is already associated with another account."
                    : "An error occurred during authentication. Please try again."}
                </p>
              </div>
            )}

            {/* Main Login Card */}
            <Card className="animate-item opacity-0 mb-12 bg-surface/80 backdrop-blur-sm border-border">
              <CardContent className="p-8 md:p-12">
                <div className="flex flex-col items-center">
                  {/* Google Sign In Button */}
                  <Button
                    onClick={handleGoogleSignIn}
                    disabled={isLoading}
                    size="lg"
                    className="w-full max-w-md h-14 text-lg bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 shadow-sm transition-all duration-300 hover:shadow-md"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-gray-400 border-t-gray-800 rounded-full animate-spin" />
                    ) : (
                      <>
                        <GoogleIcon className="w-6 h-6 mr-3" />
                        Continue with Google
                      </>
                    )}
                  </Button>

                  {/* Scope Description */}
                  <p className="mt-6 text-sm text-text-muted text-center max-w-md">
                    By signing in, you grant read-only access to the following
                    Google services for this session only.
                  </p>
                </div>

                {/* Scope Features Grid */}
                <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-4">
                  {scopeFeatures.map((feature) => (
                    <div
                      key={feature.scope}
                      className="flex flex-col items-center p-4 rounded-xl bg-surface-light/50 border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                        <feature.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-text-primary text-center">
                        {feature.title}
                      </span>
                      <span className="text-xs text-text-muted text-center mt-1">
                        {feature.description}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Security Features */}
            <div className="animate-item opacity-0 grid md:grid-cols-3 gap-6">
              {securityFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-4 p-6 rounded-xl bg-surface/50 border border-border"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Demo Notice */}
            <div className="animate-item opacity-0 mt-12 p-6 rounded-xl bg-primary/5 border border-primary/20 text-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="font-semibold text-text-primary">
                  Demo Session
                </span>
              </div>
              <p className="text-sm text-text-secondary max-w-xl mx-auto">
                This is a demonstration environment. Your session will
                automatically expire after 15 minutes. All data is processed
                securely and not stored beyond the session.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default function PlaygroundLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <LoginContent />
    </Suspense>
  );
}
