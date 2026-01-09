"use client";

import { Users, MapPin, Monitor, Smartphone, Tablet, Globe } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";
import { BarChartWidget } from "../../widgets/bar-chart-widget";

// Mock data for Audience view
const audienceStats = [
  { title: "Total Users", value: "42.3K", change: 8.2, isPositive: true },
  { title: "New Users", value: "12.8K", change: 15.4, isPositive: true },
  { title: "Returning", value: "29.5K", change: 4.1, isPositive: true },
  { title: "Avg. Age", value: "28-34", change: 0, isPositive: true },
];

const deviceData = [
  { name: "Desktop", value: 58, color: "hsl(var(--primary))" },
  { name: "Mobile", value: 35, color: "hsl(var(--accent))" },
  { name: "Tablet", value: 7, color: "hsl(var(--success))" },
];

const deviceConfig = {
  Desktop: { label: "Desktop", color: "hsl(var(--primary))" },
  Mobile: { label: "Mobile", color: "hsl(var(--accent))" },
  Tablet: { label: "Tablet", color: "hsl(var(--success))" },
};

const ageData = [
  { age: "18-24", users: 8200 },
  { age: "25-34", users: 14500 },
  { age: "35-44", users: 11200 },
  { age: "45-54", users: 5800 },
  { age: "55-64", users: 2100 },
  { age: "65+", users: 500 },
];

const ageChartConfig = {
  users: { label: "Users", color: "hsl(var(--primary))" },
};

const geoData = [
  { country: "United States", users: 18420, flag: "🇺🇸", percentage: 43.5 },
  { country: "United Kingdom", users: 8640, flag: "🇬🇧", percentage: 20.4 },
  { country: "Germany", users: 5280, flag: "🇩🇪", percentage: 12.5 },
  { country: "Canada", users: 4120, flag: "🇨🇦", percentage: 9.7 },
  { country: "Australia", users: 3240, flag: "🇦🇺", percentage: 7.7 },
  { country: "Other", users: 2600, flag: "🌍", percentage: 6.2 },
];

const browserData = [
  { browser: "Chrome", users: 24800, share: "58.6%" },
  { browser: "Safari", users: 8900, share: "21.0%" },
  { browser: "Firefox", users: 4200, share: "9.9%" },
  { browser: "Edge", users: 3100, share: "7.3%" },
  { browser: "Other", users: 1300, share: "3.2%" },
];

export function AnalyticsAudienceView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {audienceStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={Users}
              trend={stat.change > 0 ? {
                value: stat.change,
                isPositive: stat.isPositive,
              } : undefined}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Device Breakdown */}
        <div className="animate-item opacity-0 lg:col-span-5">
          <DonutChartWidget
            data={deviceData}
            config={deviceConfig}
            title="Device Breakdown"
            description="User distribution by device type"
            centerValue="42.3K"
            centerLabel="Total"
          />
        </div>

        {/* Age Demographics */}
        <div className="animate-item opacity-0 lg:col-span-7">
          <BarChartWidget
            data={ageData}
            config={ageChartConfig}
            dataKeys={["users"]}
            xAxisKey="age"
            title="Age Demographics"
            description="User distribution by age group"
          />
        </div>
      </div>

      {/* Geographic Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-text-primary">Top Countries</h3>
          </div>
          <div className="space-y-3">
            {geoData.map((country) => (
              <div key={country.country} className="flex items-center gap-3">
                <span className="text-xl">{country.flag}</span>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-text-primary">{country.country}</span>
                    <span className="text-sm text-text-muted">{country.users.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-surface-light rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${country.percentage}%` }}
                    />
                  </div>
                </div>
                <span className="text-xs text-text-muted w-12 text-right">{country.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-accent" />
            <h3 className="font-semibold text-text-primary">Browser Usage</h3>
          </div>
          <div className="space-y-3">
            {browserData.map((browser, index) => (
              <div key={browser.browser} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  index === 0 ? "bg-primary/10" :
                  index === 1 ? "bg-accent/10" :
                  index === 2 ? "bg-success/10" : "bg-surface-light"
                }`}>
                  <Monitor className={`w-4 h-4 ${
                    index === 0 ? "text-primary" :
                    index === 1 ? "text-accent" :
                    index === 2 ? "text-success" : "text-text-muted"
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <span className="text-sm text-text-primary">{browser.browser}</span>
                    <span className="text-sm text-text-muted">{browser.share}</span>
                  </div>
                  <p className="text-xs text-text-muted">{browser.users.toLocaleString()} users</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Device Icons Row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center">
          <Monitor className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">58%</p>
          <p className="text-xs text-text-muted">Desktop Users</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center">
          <Smartphone className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">35%</p>
          <p className="text-xs text-text-muted">Mobile Users</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center">
          <Tablet className="w-8 h-8 text-success mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">7%</p>
          <p className="text-xs text-text-muted">Tablet Users</p>
        </div>
      </div>
    </div>
  );
}
