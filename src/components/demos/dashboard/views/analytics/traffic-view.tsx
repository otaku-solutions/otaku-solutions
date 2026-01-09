"use client";

import { Globe, ExternalLink, Share2, Search, Link2, Mail, TrendingUp, TrendingDown } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";

// Mock data for Traffic view
const trafficStats = [
  { title: "Total Traffic", value: "156.8K", change: 12.5, isPositive: true },
  { title: "Organic Search", value: "68.2K", change: 18.3, isPositive: true },
  { title: "Direct", value: "42.1K", change: 5.2, isPositive: true },
  { title: "Referral", value: "28.4K", change: -3.1, isPositive: false },
];

const sourceData = [
  { name: "Organic Search", value: 43.5, color: "hsl(var(--primary))" },
  { name: "Direct", value: 26.8, color: "hsl(var(--accent))" },
  { name: "Referral", value: 18.1, color: "hsl(var(--success))" },
  { name: "Social", value: 8.2, color: "hsl(142 76% 36%)" },
  { name: "Email", value: 3.4, color: "hsl(var(--destructive))" },
];

const sourceConfig = {
  "Organic Search": { label: "Organic Search", color: "hsl(var(--primary))" },
  "Direct": { label: "Direct", color: "hsl(var(--accent))" },
  "Referral": { label: "Referral", color: "hsl(var(--success))" },
  "Social": { label: "Social", color: "hsl(142 76% 36%)" },
  "Email": { label: "Email", color: "hsl(var(--destructive))" },
};

const trafficTrendData = [
  { date: "Week 1", organic: 15200, direct: 9800, referral: 6400, social: 2100 },
  { date: "Week 2", organic: 16800, direct: 10200, referral: 7100, social: 2400 },
  { date: "Week 3", organic: 17400, direct: 10800, referral: 6800, social: 2200 },
  { date: "Week 4", organic: 18800, direct: 11300, referral: 8100, social: 2500 },
];

const trafficTrendConfig = {
  organic: { label: "Organic", color: "hsl(var(--primary))" },
  direct: { label: "Direct", color: "hsl(var(--accent))" },
  referral: { label: "Referral", color: "hsl(var(--success))" },
  social: { label: "Social", color: "hsl(142 76% 36%)" },
};

const topReferrers = [
  { site: "google.com", visits: 42500, change: 12.4, isUp: true },
  { site: "twitter.com", visits: 8200, change: 8.1, isUp: true },
  { site: "linkedin.com", visits: 6800, change: 15.2, isUp: true },
  { site: "github.com", visits: 5400, change: -2.3, isUp: false },
  { site: "producthunt.com", visits: 3200, change: 28.7, isUp: true },
];

const topSearchTerms = [
  { term: "automation software", visits: 12400, position: 3 },
  { term: "ai training platform", visits: 8600, position: 5 },
  { term: "workflow automation", visits: 6200, position: 2 },
  { term: "no-code automation", visits: 4800, position: 8 },
  { term: "business process automation", visits: 3400, position: 12 },
];

const sourceIcons = {
  "Organic Search": Search,
  "Direct": Link2,
  "Referral": Share2,
  "Social": Globe,
  "Email": Mail,
};

export function AnalyticsTrafficView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {trafficStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={Globe}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive,
              }}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Traffic Sources Donut */}
        <div className="animate-item opacity-0 lg:col-span-5">
          <DonutChartWidget
            data={sourceData}
            config={sourceConfig}
            title="Traffic Sources"
            description="Breakdown by acquisition channel"
            centerValue="156.8K"
            centerLabel="Total"
          />
        </div>

        {/* Traffic Trend */}
        <div className="animate-item opacity-0 lg:col-span-7">
          <AreaChartWidget
            data={trafficTrendData}
            config={trafficTrendConfig}
            dataKeys={["organic", "direct", "referral", "social"]}
            xAxisKey="date"
            title="Traffic Trend"
            description="Weekly breakdown by source"
          />
        </div>
      </div>

      {/* Source Details & Referrers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Referrers */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <ExternalLink className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-text-primary">Top Referrers</h3>
          </div>
          <div className="space-y-3">
            {topReferrers.map((referrer, index) => (
              <div key={referrer.site} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-surface-light flex items-center justify-center text-xs text-text-muted font-medium">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-text-primary font-medium">{referrer.site}</span>
                    <span className="text-sm text-text-muted">{referrer.visits.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 bg-surface-light rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${(referrer.visits / topReferrers[0].visits) * 100}%` }}
                    />
                  </div>
                </div>
                <div className={`flex items-center gap-1 text-xs ${referrer.isUp ? "text-success" : "text-destructive"}`}>
                  {referrer.isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {referrer.change}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Search Terms */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Search className="w-5 h-5 text-accent" />
            <h3 className="font-semibold text-text-primary">Top Search Terms</h3>
          </div>
          <div className="space-y-3">
            {topSearchTerms.map((term) => (
              <div key={term.term} className="flex items-center gap-3 p-3 rounded-lg bg-surface-light">
                <div className="flex-1">
                  <p className="text-sm text-text-primary font-medium">{term.term}</p>
                  <p className="text-xs text-text-muted">{term.visits.toLocaleString()} visits</p>
                </div>
                <div className="px-2 py-1 rounded bg-accent/10 text-accent text-xs font-medium">
                  #{term.position}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Channel Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {sourceData.map((source) => {
          const Icon = sourceIcons[source.name as keyof typeof sourceIcons] || Globe;
          return (
            <div key={source.name} className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center">
              <div
                className="w-10 h-10 rounded-lg mx-auto mb-2 flex items-center justify-center"
                style={{ backgroundColor: `${source.color}20` }}
              >
                <Icon className="w-5 h-5" style={{ color: source.color }} />
              </div>
              <p className="text-lg font-bold text-text-primary">{source.value}%</p>
              <p className="text-xs text-text-muted">{source.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
