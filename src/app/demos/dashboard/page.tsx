"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import anime from "animejs";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";

const DashboardSelector = dynamic(
  () => import("@/components/demos/dashboard/dashboard-selector").then((mod) => mod.DashboardSelector),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[600px] rounded-2xl bg-surface border border-border flex items-center justify-center">
        <div className="text-text-muted">Loading dashboards...</div>
      </div>
    ),
  }
);

export default function DashboardDemoPage() {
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
    <section className="py-12">
      <Container ref={containerRef} className="max-w-[1400px]">
        {/* Back Link */}
        <Link
          href="/demos"
          className="animate-item opacity-0 inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Demos
        </Link>

        {/* Header */}
        <div className="animate-item opacity-0 mb-6">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Dashboard Demos
          </h1>
          <p className="text-text-secondary">
            Explore 6 unique dashboard layouts, each with functional sidebar navigation and animated view transitions.
          </p>
        </div>

        {/* Dashboard Selector */}
        <div className="animate-item opacity-0 rounded-2xl bg-surface border border-border overflow-hidden">
          <DashboardSelector />
        </div>

        {/* Info Section */}
        <div className="animate-item opacity-0 mt-8 p-6 rounded-2xl bg-surface border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Dashboard Features
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm text-text-secondary">
            <div>
              <h4 className="font-medium text-text-primary mb-2">Overview</h4>
              <ul className="space-y-1">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  4 views: Dashboard, Automations, Integrations, Analytics
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  System status & activity feed
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-text-primary mb-2">Voice Agent</h4>
              <ul className="space-y-1">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  4 views: Dashboard, Calls, Agents, Analytics
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Sentiment analysis & call logs
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-text-primary mb-2">Content Hub</h4>
              <ul className="space-y-1">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                  4 views: Dashboard, Posts, Scheduled, Analytics
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                  Publishing calendar & content queue
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-text-primary mb-2">Website Analytics</h4>
              <ul className="space-y-1">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  4 views: Dashboard, Analytics, Audience, Traffic
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Traffic sources & conversion metrics
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-text-primary mb-2">CRM</h4>
              <ul className="space-y-1">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  4 views: Dashboard, Contacts, Deals, Tasks
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Sales pipeline & lead management
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-text-primary mb-2">Sales</h4>
              <ul className="space-y-1">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-warning" />
                  4 views: Dashboard, Orders, Products, Customers
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-warning" />
                  E-commerce orders & inventory
                </li>
              </ul>
            </div>
          </div>
          <p className="mt-4 text-xs text-text-muted border-t border-border pt-4">
            Each dashboard has a functional sidebar - click menu items to switch between views with animated transitions.
          </p>
        </div>
      </Container>
    </section>
  );
}
