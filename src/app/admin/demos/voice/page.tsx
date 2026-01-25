"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import Link from "next/link";
import { ArrowLeft, Phone, Mic, BarChart3, MessageSquare } from "lucide-react";
import { VoiceAgentDashboard } from "@/components/demos/dashboard/layouts/voice-agent-dashboard";

export default function VoiceDemoPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    anime({
      targets: containerRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(100),
      duration: 600,
      easing: "easeOutExpo",
    });
  }, []);

  return (
    <div ref={containerRef} className="p-4">
      {/* Back Link */}
      <Link
        href="/admin/demos"
        className="animate-item opacity-0 inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Demos
      </Link>

      {/* Header */}
      <div className="animate-item opacity-0 mb-6">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Voice AI Dashboard</h1>
        <p className="text-text-secondary">
          AI-powered call center management with real-time metrics, sentiment analysis, and voice agent fleet monitoring.
        </p>
      </div>

      {/* Demo */}
      <div className="animate-item opacity-0 rounded-2xl bg-surface border border-border overflow-hidden">
        <VoiceAgentDashboard />
      </div>

      {/* Features Info */}
      <div className="animate-item opacity-0 mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          {
            icon: Phone,
            title: "Call Metrics",
            description: "Real-time call volume, duration, and resolution tracking",
          },
          {
            icon: Mic,
            title: "Voice Agents",
            description: "Monitor AI agent fleet performance and availability",
          },
          {
            icon: BarChart3,
            title: "Sentiment Analysis",
            description: "Automatic customer mood detection and trends",
          },
          {
            icon: MessageSquare,
            title: "Transcripts",
            description: "Searchable call recordings and transcripts",
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="p-4 rounded-xl bg-surface border border-border"
          >
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
              <feature.icon className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary mb-1">{feature.title}</h3>
            <p className="text-sm text-text-muted">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
