"use client";

import { Users, UserPlus, Star, TrendingUp, Search, Filter, Mail, DollarSign } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";
import { orders } from "@/lib/demo-data/sales-data";

// Customer stats
const customerStats = [
  { title: "Total Customers", value: "8,429", change: 12.5, isPositive: true },
  { title: "New This Month", value: "342", change: 8.3, isPositive: true },
  { title: "VIP Customers", value: "156", change: 5.2, isPositive: true },
  { title: "Repeat Rate", value: "68%", change: 3.1, isPositive: true },
];

// Customer segments
const customerSegments = [
  { name: "Regular", value: 62, color: "hsl(var(--primary))" },
  { name: "VIP", value: 18, color: "hsl(var(--accent))" },
  { name: "New", value: 15, color: "hsl(var(--success))" },
  { name: "Inactive", value: 5, color: "hsl(var(--destructive))" },
];

const segmentConfig = {
  Regular: { label: "Regular", color: "hsl(var(--primary))" },
  VIP: { label: "VIP", color: "hsl(var(--accent))" },
  New: { label: "New", color: "hsl(var(--success))" },
  Inactive: { label: "Inactive", color: "hsl(var(--destructive))" } };

// Top customers
const topCustomers = [
  { name: "Eva Martinez", email: "eva@email.com", orders: 24, spent: 4250, isVip: true },
  { name: "Alice Johnson", email: "alice@email.com", orders: 18, spent: 3120, isVip: true },
  { name: "Bob Smith", email: "bob@email.com", orders: 15, spent: 2450, isVip: false },
  { name: "Carol Davis", email: "carol@email.com", orders: 12, spent: 1980, isVip: false },
  { name: "David Lee", email: "david@email.com", orders: 10, spent: 1650, isVip: false },
];

// Recent customers from orders
const recentCustomers = orders.map(order => ({
  name: order.customer,
  email: order.email,
  lastOrder: order.date,
  amount: order.amount })).slice(0, 6);

export function SalesCustomersView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {customerStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Users : index === 1 ? UserPlus : index === 2 ? Star : TrendingUp}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : index === 2 ? "accent" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Search Bar */}
      <div className="animate-item opacity-0 flex items-center gap-3 p-4 rounded-xl bg-surface border border-border">
        <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-light border border-border">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search customers by name or email..."
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-light border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
          <UserPlus className="w-4 h-4" />
          Add Customer
        </button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Customer Segments Chart */}
        <div className="animate-item opacity-0 lg:col-span-4">
          <DonutChartWidget
            data={customerSegments}
            config={segmentConfig}
            title="Customer Segments"
            description="Distribution by type"
            centerValue="8.4K"
            centerLabel="Total"
          />
        </div>

        {/* Top Customers */}
        <div className="animate-item opacity-0 lg:col-span-4 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary">Top Customers</h3>
            <Star className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="space-y-3">
            {topCustomers.map((customer, _index) => (
              <div key={customer.email} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-light transition-colors">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="text-sm font-medium text-primary">
                    {customer.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-text-primary">{customer.name}</p>
                    {customer.isVip && (
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    )}
                  </div>
                  <p className="text-xs text-text-muted">{customer.orders} orders</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-success">${customer.spent.toLocaleString()}</p>
                  <p className="text-xs text-text-muted">lifetime</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Customers */}
        <div className="animate-item opacity-0 lg:col-span-4 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Recent Customers</h3>
          <div className="space-y-3">
            {recentCustomers.map((customer, index) => (
              <div key={index} className="flex items-center gap-3 p-2 rounded-lg bg-surface-light">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="text-sm font-medium text-accent">
                    {customer.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{customer.name}</p>
                  <p className="text-xs text-text-muted">{customer.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-text-primary">${customer.amount.toFixed(2)}</p>
                  <p className="text-xs text-text-muted">{customer.lastOrder}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center hover:border-primary/50 transition-colors cursor-pointer">
          <Mail className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="text-sm font-medium text-text-primary">Email All</p>
          <p className="text-xs text-text-muted">Send campaign</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center hover:border-accent/50 transition-colors cursor-pointer">
          <UserPlus className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-sm font-medium text-text-primary">Import</p>
          <p className="text-xs text-text-muted">Upload CSV</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center hover:border-success/50 transition-colors cursor-pointer">
          <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <p className="text-sm font-medium text-text-primary">VIP Program</p>
          <p className="text-xs text-text-muted">Manage tiers</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center hover:border-warning/50 transition-colors cursor-pointer">
          <DollarSign className="w-8 h-8 text-success mx-auto mb-2" />
          <p className="text-sm font-medium text-text-primary">Rewards</p>
          <p className="text-xs text-text-muted">View points</p>
        </div>
      </div>
    </div>
  );
}
