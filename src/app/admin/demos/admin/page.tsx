"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import anime from "animejs";
import Link from "next/link";
import { ArrowLeft, BarChart3, Phone, Users, Settings } from "lucide-react";

const AdminDashboard = dynamic(
  () => import("@/components/demos/dashboard/layouts/admin-dashboard").then((mod) => mod.AdminDashboard),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[550px] rounded-2xl bg-surface border border-border flex items-center justify-center">
        <div className="text-text-muted">Loading admin dashboard...</div>
      </div>
    ),
  }
);

export default function AdminDemoPage() {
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
        <h1 className="text-3xl font-bold text-text-primary mb-2">Admin Dashboard</h1>
        <p className="text-text-secondary">
          Comprehensive admin panel with real-time analytics, voice AI metrics, user management, and platform settings.
        </p>
      </div>

      {/* Demo */}
      <div className="animate-item opacity-0 rounded-2xl bg-surface border border-border overflow-hidden">
        <AdminDashboard />
      </div>

      {/* Features Info */}
      <div className="animate-item opacity-0 mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          {
            icon: BarChart3,
            title: "Analytics Overview",
            description: "Real-time platform metrics, user activity, and revenue tracking",
          },
          {
            icon: Phone,
            title: "Voice AI Metrics",
            description: "Call volume, sentiment analysis, and agent performance",
          },
          {
            icon: Users,
            title: "User Management",
            description: "Manage users, roles, and subscription tiers",
          },
          {
            icon: Settings,
            title: "Platform Settings",
            description: "Security, notifications, and data configuration",
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="p-4 rounded-xl bg-surface border border-border"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center mb-3">
              <feature.icon className="w-5 h-5 text-amber-500" />
            </div>
            <h3 className="font-semibold text-text-primary mb-1">{feature.title}</h3>
            <p className="text-sm text-text-muted">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
