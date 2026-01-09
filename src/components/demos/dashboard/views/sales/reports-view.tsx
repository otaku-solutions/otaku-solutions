"use client";

import { DollarSign, ShoppingCart, Users, TrendingUp, Download, Calendar, Filter, BarChart3, PieChart, LineChart } from "lucide-react";
import { StatCard } from "../../shared/stat-card";

// Report stats
const reportStats = [
  { title: "Total Revenue", value: "$124.5K", change: 15.2, isPositive: true },
  { title: "Total Orders", value: "1,456", change: 8.4, isPositive: true },
  { title: "Avg Order Value", value: "$85.50", change: 6.3, isPositive: true },
  { title: "Conversion Rate", value: "3.2%", change: 0.5, isPositive: true },
];

// Quick reports
const quickReports = [
  { id: 1, name: "Revenue Overview", icon: BarChart3, description: "Daily, weekly, monthly revenue" },
  { id: 2, name: "Product Performance", icon: PieChart, description: "Best and worst sellers" },
  { id: 3, name: "Sales Trends", icon: LineChart, description: "Historical sales data" },
  { id: 4, name: "Customer Insights", icon: Users, description: "Customer behavior analysis" },
];

// Top products
const topProducts = [
  { rank: 1, name: "Premium Widget Pro", category: "Electronics", sold: 234, revenue: "$23,400" },
  { rank: 2, name: "Deluxe Gadget Plus", category: "Electronics", sold: 189, revenue: "$17,010" },
  { rank: 3, name: "Basic Starter Kit", category: "Bundles", sold: 156, revenue: "$7,800" },
  { rank: 4, name: "Professional Tool Set", category: "Tools", sold: 134, revenue: "$13,400" },
  { rank: 5, name: "Essential Accessory Pack", category: "Accessories", sold: 112, revenue: "$3,360" },
];

// Revenue by category
const revenueByCategory = [
  { category: "Electronics", revenue: "$45,600", percentage: 37 },
  { category: "Clothing", revenue: "$32,100", percentage: 26 },
  { category: "Home & Garden", revenue: "$24,500", percentage: 20 },
  { category: "Sports", revenue: "$12,300", percentage: 10 },
  { category: "Other", revenue: "$10,000", percentage: 7 },
];

// Sales by region
const salesByRegion = [
  { region: "North America", orders: 567, revenue: "$56,700" },
  { region: "Europe", orders: 345, revenue: "$34,500" },
  { region: "Asia Pacific", orders: 234, revenue: "$23,400" },
  { region: "Latin America", orders: 123, revenue: "$12,300" },
];

export function SalesReportsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? DollarSign : index === 1 ? ShoppingCart : index === 2 ? TrendingUp : Users}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="animate-item opacity-0 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <Calendar className="w-4 h-4" />
            Last 30 Days
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-colors">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      {/* Quick Reports */}
      <div className="animate-item opacity-0 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickReports.map((report) => (
          <button
            key={report.id}
            className="p-4 rounded-xl bg-surface border border-border hover:border-primary/50 transition-colors text-left group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
              <report.icon className="w-5 h-5 text-primary" />
            </div>
            <p className="text-sm font-medium text-text-primary">{report.name}</p>
            <p className="text-xs text-text-muted mt-1">{report.description}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Products */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary">Top Selling Products</h3>
            <button className="text-sm text-primary hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {topProducts.map((product) => (
              <div key={product.rank} className="flex items-center gap-3 p-3 rounded-lg bg-surface-light border border-border">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">#{product.rank}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{product.name}</p>
                  <p className="text-xs text-text-muted">{product.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-success">{product.revenue}</p>
                  <p className="text-xs text-text-muted">{product.sold} sold</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue by Category */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Revenue by Category</h3>
          <div className="space-y-4">
            {revenueByCategory.map((item) => (
              <div key={item.category}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-text-secondary">{item.category}</span>
                  <span className="text-sm font-medium text-text-primary">{item.revenue}</span>
                </div>
                <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-text-muted mt-1">{item.percentage}% of total</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sales by Region */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="font-semibold text-text-primary mb-4">Sales by Region</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {salesByRegion.map((region) => (
            <div key={region.region} className="p-4 rounded-lg bg-surface-light border border-border">
              <p className="text-sm font-medium text-text-primary mb-2">{region.region}</p>
              <p className="text-2xl font-bold text-text-primary">{region.revenue}</p>
              <p className="text-sm text-text-muted">{region.orders} orders</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
