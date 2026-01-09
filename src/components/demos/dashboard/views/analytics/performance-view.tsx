"use client";

import { Gauge, Zap, Clock, AlertTriangle, CheckCircle } from "lucide-react";
import { StatCard } from "../../shared/stat-card";

// Performance stats
const performanceStats = [
  { title: "Page Speed Score", value: "92", change: 4.2, isPositive: true },
  { title: "Avg Load Time", value: "1.8s", change: -12.5, isPositive: true },
  { title: "Time to Interactive", value: "2.4s", change: -8.3, isPositive: true },
  { title: "Core Web Vitals", value: "Good", change: 0, isPositive: true },
];

// Core Web Vitals
const webVitals = [
  { name: "LCP", label: "Largest Contentful Paint", value: "1.8s", threshold: "< 2.5s", status: "good" },
  { name: "FID", label: "First Input Delay", value: "45ms", threshold: "< 100ms", status: "good" },
  { name: "CLS", label: "Cumulative Layout Shift", value: "0.08", threshold: "< 0.1", status: "good" },
  { name: "TTFB", label: "Time to First Byte", value: "320ms", threshold: "< 600ms", status: "good" },
];

// Page performance
const pagePerformance = [
  { page: "/", name: "Homepage", loadTime: "1.2s", score: 95, requests: 24, size: "1.8 MB" },
  { page: "/products", name: "Products", loadTime: "2.1s", score: 88, requests: 42, size: "3.2 MB" },
  { page: "/blog", name: "Blog", loadTime: "1.5s", score: 92, requests: 28, size: "2.1 MB" },
  { page: "/contact", name: "Contact", loadTime: "0.9s", score: 98, requests: 18, size: "1.2 MB" },
  { page: "/checkout", name: "Checkout", loadTime: "1.8s", score: 90, requests: 35, size: "2.4 MB" },
];

// Issues found
const issues = [
  { id: 1, severity: "warning", title: "Large images detected", description: "5 images on /products exceed 500KB", impact: "Medium" },
  { id: 2, severity: "info", title: "Unused JavaScript", description: "12% of loaded JS is unused on initial page load", impact: "Low" },
  { id: 3, severity: "warning", title: "Third-party scripts", description: "4 external scripts blocking render", impact: "Medium" },
];

export function AnalyticsPerformanceView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Gauge : index === 1 ? Clock : index === 2 ? Zap : CheckCircle}
              trend={stat.change !== 0 ? {
                value: Math.abs(stat.change),
                isPositive: stat.isPositive } : undefined}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Core Web Vitals */}
        <div className="animate-item opacity-0 lg:col-span-2 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary">Core Web Vitals</h3>
            <span className="px-2 py-1 rounded text-xs font-medium bg-success/10 text-success">All Passed</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {webVitals.map((vital) => (
              <div key={vital.name} className="p-4 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-text-muted">{vital.name}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    vital.status === "good" ? "bg-success/10 text-success" :
                    vital.status === "needs-improvement" ? "bg-warning/10 text-warning" :
                    "bg-destructive/10 text-destructive"
                  }`}>
                    {vital.status === "good" ? "Good" : vital.status === "needs-improvement" ? "Needs Work" : "Poor"}
                  </span>
                </div>
                <p className="text-2xl font-bold text-text-primary mb-1">{vital.value}</p>
                <p className="text-xs text-text-muted">{vital.label}</p>
                <p className="text-xs text-text-muted mt-1">Target: {vital.threshold}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Issues */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary">Issues Found</h3>
            <span className="text-sm text-text-muted">{issues.length} issues</span>
          </div>
          <div className="space-y-3">
            {issues.map((issue) => (
              <div key={issue.id} className="p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-start gap-3">
                  <AlertTriangle className={`w-4 h-4 mt-0.5 ${
                    issue.severity === "warning" ? "text-warning" : "text-primary"
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary">{issue.title}</p>
                    <p className="text-xs text-text-muted mt-0.5">{issue.description}</p>
                    <span className={`inline-block mt-2 px-2 py-0.5 rounded text-xs ${
                      issue.impact === "High" ? "bg-destructive/10 text-destructive" :
                      issue.impact === "Medium" ? "bg-warning/10 text-warning" :
                      "bg-primary/10 text-primary"
                    }`}>
                      {issue.impact} Impact
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Page Performance */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">Page Performance</h3>
          <button className="text-sm text-primary hover:underline">View All Pages</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Page</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Load Time</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Score</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Requests</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Size</th>
              </tr>
            </thead>
            <tbody>
              {pagePerformance.map((page) => (
                <tr key={page.page} className="border-b border-border hover:bg-surface-light transition-colors">
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-sm font-medium text-text-primary">{page.name}</p>
                      <p className="text-xs text-text-muted">{page.page}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-text-secondary">{page.loadTime}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-surface-light overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            page.score >= 90 ? "bg-success" : page.score >= 70 ? "bg-warning" : "bg-destructive"
                          }`}
                          style={{ width: `${page.score}%` }}
                        />
                      </div>
                      <span className="text-sm text-text-secondary">{page.score}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-text-secondary">{page.requests}</td>
                  <td className="py-3 px-4 text-sm text-text-secondary">{page.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
