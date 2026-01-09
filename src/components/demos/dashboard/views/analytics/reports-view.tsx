"use client";

import { FileText, Download, Calendar, Clock, Plus, Filter, Search, MoreHorizontal, Eye } from "lucide-react";

// Report types
const reportTypes = [
  { id: "traffic", label: "Traffic Report", count: 5 },
  { id: "conversion", label: "Conversion Report", count: 3 },
  { id: "audience", label: "Audience Report", count: 4 },
  { id: "performance", label: "Performance Report", count: 2 },
  { id: "custom", label: "Custom Reports", count: 2 },
];

// Generated reports
const reports = [
  { id: 1, name: "Weekly Traffic Summary", type: "Traffic Report", created: "Jan 6, 2026", status: "ready", size: "2.4 MB", format: "PDF" },
  { id: 2, name: "Q4 2025 Conversion Analysis", type: "Conversion Report", created: "Jan 3, 2026", status: "ready", size: "5.1 MB", format: "PDF" },
  { id: 3, name: "Monthly Audience Insights", type: "Audience Report", created: "Jan 1, 2026", status: "ready", size: "3.2 MB", format: "Excel" },
  { id: 4, name: "Performance Benchmark", type: "Performance Report", created: "Dec 28, 2025", status: "ready", size: "1.8 MB", format: "PDF" },
  { id: 5, name: "Custom Campaign Report", type: "Custom Reports", created: "Dec 25, 2025", status: "ready", size: "4.5 MB", format: "PDF" },
  { id: 6, name: "Year-End Summary 2025", type: "Traffic Report", created: "Dec 20, 2025", status: "processing", size: "-", format: "PDF" },
];

// Scheduled reports
const scheduledReports = [
  { id: 1, name: "Weekly Traffic Summary", frequency: "Every Monday", nextRun: "Jan 13, 2026", recipients: 3 },
  { id: 2, name: "Monthly Performance", frequency: "1st of month", nextRun: "Feb 1, 2026", recipients: 5 },
  { id: 3, name: "Daily Conversion Snapshot", frequency: "Daily at 8 AM", nextRun: "Tomorrow", recipients: 2 },
];

export function AnalyticsReportsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="animate-item opacity-0 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Reports</h2>
          <p className="text-sm text-text-muted">Generate and manage analytics reports</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          Create Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Report Types Sidebar */}
        <div className="animate-item opacity-0 lg:col-span-3 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Report Types</h3>
          <div className="space-y-2">
            {reportTypes.map((type) => (
              <button
                key={type.id}
                className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors ${
                  type.id === "traffic" ? "bg-primary/10 text-primary" : "hover:bg-surface-light text-text-secondary"
                }`}
              >
                <span className="text-sm font-medium">{type.label}</span>
                <span className={`px-2 py-0.5 rounded text-xs ${
                  type.id === "traffic" ? "bg-primary/20 text-primary" : "bg-surface-light text-text-muted"
                }`}>
                  {type.count}
                </span>
              </button>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-6 pt-4 border-t border-border space-y-2">
            <h4 className="text-sm font-medium text-text-primary mb-3">Quick Actions</h4>
            <button className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-surface-light text-text-secondary transition-colors text-left">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">Schedule Report</span>
            </button>
            <button className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-surface-light text-text-secondary transition-colors text-left">
              <FileText className="w-4 h-4" />
              <span className="text-sm">Report Templates</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="animate-item opacity-0 lg:col-span-9 space-y-4">
          {/* Search and Filter */}
          <div className="flex items-center gap-3">
            <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border">
              <Search className="w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search reports..."
                className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* Generated Reports */}
          <div className="p-4 rounded-xl bg-surface border border-border">
            <h3 className="font-semibold text-text-primary mb-4">Generated Reports</h3>
            <div className="space-y-3">
              {reports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{report.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-text-muted">{report.type}</span>
                        <span className="text-xs text-text-muted">•</span>
                        <span className="text-xs text-text-muted">{report.created}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      report.status === "ready" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                    }`}>
                      {report.status === "ready" ? "Ready" : "Processing"}
                    </span>
                    <span className="text-sm text-text-muted">{report.size}</span>
                    <span className="px-2 py-0.5 rounded text-xs bg-surface border border-border text-text-muted">
                      {report.format}
                    </span>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="Preview">
                        <Eye className="w-4 h-4 text-text-muted" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="Download">
                        <Download className="w-4 h-4 text-text-muted" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-surface transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-text-muted" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scheduled Reports */}
          <div className="p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary">Scheduled Reports</h3>
              <button className="text-sm text-primary hover:underline">Manage Schedules</button>
            </div>
            <div className="space-y-3">
              {scheduledReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{report.name}</p>
                      <p className="text-xs text-text-muted mt-0.5">{report.frequency}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-text-secondary">Next: {report.nextRun}</p>
                      <p className="text-xs text-text-muted">{report.recipients} recipients</p>
                    </div>
                    <button className="p-1.5 rounded-lg hover:bg-surface transition-colors">
                      <MoreHorizontal className="w-4 h-4 text-text-muted" />
                    </button>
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
