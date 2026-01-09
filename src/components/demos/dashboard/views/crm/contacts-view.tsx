"use client";

import { Users, Building2, Search, Filter, Star, StarOff } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { DataTableWidget, StatusBadge } from "../../widgets/data-table-widget";
import {
  leads,
  statusColors,
  type Lead } from "@/lib/demo-data/crm-data";

// Extended contact data
const contactStats = [
  { title: "Total Contacts", value: "2,847", change: 8.5, isPositive: true },
  { title: "New This Week", value: "124", change: 15.2, isPositive: true },
  { title: "Active Contacts", value: "1,842", change: 4.3, isPositive: true },
  { title: "Response Rate", value: "68%", change: 2.1, isPositive: true },
];

const recentActivity = [
  { name: "Sarah Johnson", action: "Email opened", time: "2 min ago", company: "Acme Corp" },
  { name: "Michael Chen", action: "Meeting scheduled", time: "15 min ago", company: "TechStart Inc" },
  { name: "Emily Rodriguez", action: "Proposal viewed", time: "1 hour ago", company: "GlobalTech" },
  { name: "David Kim", action: "Call completed", time: "2 hours ago", company: "Innovate Co" },
  { name: "Lisa Thompson", action: "Contract signed", time: "3 hours ago", company: "Enterprise LLC" },
];

const topContacts = [
  { name: "Sarah Johnson", company: "Acme Corp", value: 45000, deals: 3, starred: true },
  { name: "Emily Rodriguez", company: "GlobalTech", value: 78000, deals: 2, starred: true },
  { name: "Lisa Thompson", company: "Enterprise LLC", value: 92000, deals: 4, starred: false },
  { name: "Michael Chen", company: "TechStart Inc", value: 32000, deals: 1, starred: false },
];

export function CRMContactsView() {
  const contactColumns = [
    {
      key: "name" as const,
      label: "Contact",
      render: (item: Lead) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <span className="text-sm font-medium text-primary">
              {item.name.split(" ").map(n => n[0]).join("")}
            </span>
          </div>
          <div>
            <p className="font-medium text-text-primary">{item.name}</p>
            <p className="text-xs text-text-muted">{item.email}</p>
          </div>
        </div>
      ) },
    {
      key: "company" as const,
      label: "Company",
      render: (item: Lead) => (
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-text-muted" />
          <span className="text-text-primary">{item.company}</span>
        </div>
      ) },
    {
      key: "status" as const,
      label: "Status",
      render: (item: Lead) => (
        <StatusBadge status={item.status} colorMap={statusColors} />
      ) },
    {
      key: "source" as const,
      label: "Source",
      render: (item: Lead) => (
        <span className="text-text-muted">{item.source}</span>
      ) },
    {
      key: "amount" as const,
      label: "Value",
      className: "text-right",
      render: (item: Lead) => (
        <span className="font-medium text-text-primary">
          ${item.amount.toLocaleString()}
        </span>
      ) },
  ];

  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {contactStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={Users}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="animate-item opacity-0 flex items-center gap-3 p-4 rounded-xl bg-surface border border-border">
        <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-light border border-border">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search contacts..."
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-light border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Contacts Table */}
        <div className="animate-item opacity-0 lg:col-span-8">
          <DataTableWidget
            data={leads}
            columns={contactColumns}
            title="All Contacts"
            description="Manage your contact database"
          />
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          {/* Top Contacts */}
          <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary">Top Contacts</h3>
              <Star className="w-4 h-4 text-yellow-500" />
            </div>
            <div className="space-y-3">
              {topContacts.map((contact) => (
                <div key={contact.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-light transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent/20 to-success/20 flex items-center justify-center">
                    <span className="text-xs font-medium text-accent">
                      {contact.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary">{contact.name}</p>
                    <p className="text-xs text-text-muted">${contact.value.toLocaleString()}</p>
                  </div>
                  {contact.starred ? (
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ) : (
                    <StarOff className="w-4 h-4 text-text-muted" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <h3 className="font-semibold text-text-primary mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2" />
                  <div className="flex-1">
                    <p className="text-sm text-text-primary">
                      <span className="font-medium">{activity.name}</span>
                      {" "}{activity.action}
                    </p>
                    <p className="text-xs text-text-muted">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
