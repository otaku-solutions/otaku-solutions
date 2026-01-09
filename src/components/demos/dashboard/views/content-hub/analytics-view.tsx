"use client";

import { BarChart3, Eye, Heart, Share2, TrendingUp, ArrowUpRight, Users } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { BarChartWidget } from "../../widgets/bar-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";

// Analytics stats
const analyticsStats = [
  { title: "Total Views", value: "124.5K", change: 23.8, isPositive: true },
  { title: "Engagements", value: "8,942", change: 15.2, isPositive: true },
  { title: "Avg. Read Time", value: "4:32", change: 8.5, isPositive: true },
  { title: "Bounce Rate", value: "28%", change: -5.3, isPositive: true },
];

// Views over time
const viewsData = [
  { date: "Week 1", views: 18500, engagement: 1200 },
  { date: "Week 2", views: 22400, engagement: 1450 },
  { date: "Week 3", views: 28900, engagement: 1890 },
  { date: "Week 4", views: 35200, engagement: 2340 },
];

const viewsConfig = {
  views: { label: "Views", color: "hsl(var(--primary))" },
  engagement: { label: "Engagements", color: "hsl(var(--accent))" } };

// Content performance
const contentPerformance = [
  { title: "Developer Documentation", views: 4520 },
  { title: "The Future of Automation", views: 3210 },
  { title: "Marketing Strategy Guide", views: 2890 },
  { title: "10 Tips for Remote Work", views: 2340 },
  { title: "AI in Business: 2024 Trends", views: 1890 },
];

const performanceConfig = {
  views: { label: "Views", color: "hsl(var(--accent))" } };

// Traffic sources
const trafficSources = [
  { name: "Organic Search", value: 42, color: "hsl(var(--primary))" },
  { name: "Direct", value: 28, color: "hsl(var(--accent))" },
  { name: "Social Media", value: 18, color: "hsl(var(--success))" },
  { name: "Email", value: 12, color: "hsl(var(--warning))" },
];

const sourcesConfig = {
  "Organic Search": { label: "Organic Search", color: "hsl(var(--primary))" },
  "Direct": { label: "Direct", color: "hsl(var(--accent))" },
  "Social Media": { label: "Social Media", color: "hsl(var(--success))" },
  "Email": { label: "Email", color: "hsl(var(--warning))" } };

// Platform breakdown
const platformBreakdown = [
  { platform: "Blog", views: 45230, change: 18.5 },
  { platform: "YouTube", views: 32150, change: 24.2 },
  { platform: "Newsletter", views: 28900, change: 12.8 },
  { platform: "LinkedIn", views: 18640, change: 32.1 },
];

// Top engaging posts
const topEngaging = [
  { title: "The Future of Automation", likes: 245, shares: 67, comments: 34 },
  { title: "Developer Documentation", likes: 312, shares: 89, comments: 56 },
  { title: "Marketing Strategy Guide", likes: 178, shares: 56, comments: 28 },
  { title: "10 Tips for Remote Work", likes: 156, shares: 45, comments: 23 },
];

export function ContentHubAnalyticsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {analyticsStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Eye : index === 1 ? Heart : index === 2 ? BarChart3 : TrendingUp}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : index === 1 ? "accent" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Views Chart */}
      <div className="animate-item opacity-0">
        <AreaChartWidget
          data={viewsData}
          config={viewsConfig}
          dataKeys={["views", "engagement"]}
          xAxisKey="date"
          title="Content Performance Trend"
          description="Views and engagements over the past month"
        />
      </div>

      {/* Performance and Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Top Performing Content */}
        <div className="animate-item opacity-0 lg:col-span-8">
          <BarChartWidget
            data={contentPerformance}
            config={performanceConfig}
            dataKeys={["views"]}
            xAxisKey="title"
            title="Top Performing Content"
            description="Most viewed posts this month"
          />
        </div>

        {/* Traffic Sources */}
        <div className="animate-item opacity-0 lg:col-span-4">
          <DonutChartWidget
            data={trafficSources}
            config={sourcesConfig}
            title="Traffic Sources"
            description="Where readers come from"
            centerValue="42%"
            centerLabel="Organic"
          />
        </div>
      </div>

      {/* Platform and Engagement */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Platform Breakdown */}
        <div className="animate-item opacity-0 lg:col-span-6 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Platform Performance</h3>
          <div className="space-y-4">
            {platformBreakdown.map((platform) => (
              <div key={platform.platform} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-text-primary">{platform.platform}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-text-primary">{platform.views.toLocaleString()}</span>
                      <span className="flex items-center text-xs text-success">
                        <ArrowUpRight className="w-3 h-3" />
                        {platform.change}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${(platform.views / 50000) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Engaging Posts */}
        <div className="animate-item opacity-0 lg:col-span-6 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Most Engaging Content</h3>
          <div className="space-y-3">
            {topEngaging.map((post) => (
              <div key={post.title} className="p-3 rounded-lg bg-surface-light">
                <p className="text-sm font-medium text-text-primary mb-2 truncate">{post.title}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-sm text-text-muted">
                    <Heart className="w-4 h-4 text-destructive" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-text-muted">
                    <Share2 className="w-4 h-4 text-accent" />
                    <span>{post.shares}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-text-muted">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{post.comments}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="animate-item opacity-0 p-4 rounded-xl bg-success/5 border border-success/20">
          <div className="flex items-center gap-2 mb-2">
            <ArrowUpRight className="w-5 h-5 text-success" />
            <span className="text-sm font-medium text-success">Best Day</span>
          </div>
          <p className="text-2xl font-bold text-text-primary mb-1">Thursday</p>
          <p className="text-sm text-text-muted">Highest engagement at 2PM</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-primary/5 border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">Top Category</span>
          </div>
          <p className="text-2xl font-bold text-text-primary mb-1">Technology</p>
          <p className="text-sm text-text-muted">42% of total views</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-accent/5 border border-accent/20">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-accent">Avg. Session</span>
          </div>
          <p className="text-2xl font-bold text-text-primary mb-1">4:32</p>
          <p className="text-sm text-text-muted">+15% vs last month</p>
        </div>
      </div>
    </div>
  );
}
