"use client";

import { FileText, Eye, Heart, Calendar, Clock } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";

// Content metrics
const contentMetrics = [
  { title: "Published Posts", value: "47", change: 12.5, isPositive: true },
  { title: "Total Views", value: "124.5K", change: 23.8, isPositive: true },
  { title: "Engagement Rate", value: "4.8%", change: 8.2, isPositive: true },
  { title: "Scheduled", value: "12", change: 5, isPositive: true },
];

// Engagement over time
const engagementData = [
  { date: "Mon", views: 4500, likes: 320, shares: 45 },
  { date: "Tue", views: 5200, likes: 380, shares: 52 },
  { date: "Wed", views: 4800, likes: 350, shares: 48 },
  { date: "Thu", views: 6100, likes: 420, shares: 65 },
  { date: "Fri", views: 7200, likes: 480, shares: 78 },
  { date: "Sat", views: 5600, likes: 390, shares: 58 },
  { date: "Sun", views: 4200, likes: 310, shares: 42 },
];

const engagementConfig = {
  views: { label: "Views", color: "hsl(var(--primary))" },
  likes: { label: "Likes", color: "hsl(var(--accent))" } };

// Content types
const contentTypes = [
  { name: "Articles", value: 45, color: "hsl(var(--primary))" },
  { name: "Videos", value: 25, color: "hsl(var(--accent))" },
  { name: "Infographics", value: 18, color: "hsl(var(--success))" },
  { name: "Podcasts", value: 12, color: "hsl(var(--warning))" },
];

const typesConfig = {
  Articles: { label: "Articles", color: "hsl(var(--primary))" },
  Videos: { label: "Videos", color: "hsl(var(--accent))" },
  Infographics: { label: "Infographics", color: "hsl(var(--success))" },
  Podcasts: { label: "Podcasts", color: "hsl(var(--warning))" } };

// Recent posts (reduced for compact view)
const recentPosts = [
  { id: 1, title: "10 Tips for Remote Work", status: "published", views: 2340, likes: 156, date: "2 hours ago" },
  { id: 2, title: "AI in Business: 2024 Trends", status: "published", views: 1890, likes: 134, date: "5 hours ago" },
  { id: 3, title: "The Future of Automation", status: "published", views: 3210, likes: 245, date: "1 day ago" },
];

// Upcoming schedule (reduced for compact view)
const upcomingPosts = [
  { id: 1, title: "Weekly Newsletter", platform: "Email", time: "Tomorrow 9:00 AM" },
  { id: 2, title: "Product Update Video", platform: "YouTube", time: "Wed 2:00 PM" },
  { id: 3, title: "Industry Report", platform: "Blog", time: "Thu 10:00 AM" },
];

export function ContentHubDashboardView() {
  return (
    <div className="p-3 space-y-3 w-full">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {contentMetrics.map((metric, index) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={index === 0 ? FileText : index === 1 ? Eye : index === 2 ? Heart : Calendar}
              trend={{
                value: metric.change,
                isPositive: metric.isPositive }}
              variant={index === 0 ? "primary" : index === 2 ? "accent" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Engagement Chart */}
        <div className="animate-item opacity-0 lg:col-span-8 min-w-0">
          <AreaChartWidget
            data={engagementData}
            config={engagementConfig}
            dataKeys={["views"]}
            xAxisKey="date"
            title="Weekly Engagement"
            description="Content views over the past week"
          />
        </div>

        {/* Content Types */}
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0">
          <DonutChartWidget
            data={contentTypes}
            config={typesConfig}
            title="Content Mix"
            description="Distribution by type"
            centerValue="47"
            centerLabel="Posts"
          />
        </div>
      </div>

      {/* Recent and Scheduled */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Recent Posts */}
        <div className="animate-item opacity-0 lg:col-span-7 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-text-primary">Recent Posts</h3>
            <button className="text-sm text-primary hover:underline">View All</button>
          </div>
          <div className="space-y-2">
            {recentPosts.map((post) => (
              <div key={post.id} className="flex items-center gap-3 p-3 rounded-lg bg-surface-light">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{post.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                      post.status === "published" ? "bg-success/10 text-success" :
                      post.status === "scheduled" ? "bg-accent/10 text-accent" :
                      "bg-yellow-500/10 text-yellow-500"
                    }`}>
                      {post.status}
                    </span>
                    <span className="text-xs text-text-muted">{post.date}</span>
                  </div>
                </div>
                {post.status === "published" && (
                  <div className="flex items-center gap-4 text-sm text-text-muted">
                    <div className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {post.views.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      {post.likes}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Schedule */}
        <div className="animate-item opacity-0 lg:col-span-5 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-text-primary">Upcoming Schedule</h3>
            <Calendar className="w-4 h-4 text-text-muted" />
          </div>
          <div className="space-y-2">
            {upcomingPosts.map((post) => (
              <div key={post.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-light transition-colors">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-accent" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{post.title}</p>
                  <p className="text-xs text-text-muted">{post.platform}</p>
                </div>
                <span className="text-xs text-accent font-medium">{post.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
