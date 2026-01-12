"use client";

import { Search, Plus, Copy, FileText, MoreVertical } from "lucide-react";
import { templates } from "@/lib/demo-data/support-tickets-data";
import { Button } from "@/components/ui/button";

const categoryColors: Record<string, string> = {
  General: "bg-blue-500/10 text-blue-500",
  Account: "bg-purple-500/10 text-purple-500",
  Technical: "bg-amber-500/10 text-amber-500",
  Product: "bg-green-500/10 text-green-500",
  Billing: "bg-orange-500/10 text-orange-500",
};

export function TemplatesView() {
  return (
    <div className="p-3 space-y-3">
      {/* Header */}
      <div className="animate-item opacity-0 flex flex-col sm:flex-row gap-2 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search templates..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-amber-500/50"
          />
        </div>
        <Button className="bg-amber-500 hover:bg-amber-600 text-white gap-2">
          <Plus className="w-4 h-4" />
          New Template
        </Button>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {templates.map((template) => (
          <div
            key={template.id}
            className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border hover:border-amber-500/30 transition-colors group"
          >
            {/* Template Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-text-primary">{template.name}</h4>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${categoryColors[template.category]}`}>
                    {template.category}
                  </span>
                </div>
              </div>
              <button className="p-1 hover:bg-surface-light rounded transition-colors opacity-0 group-hover:opacity-100">
                <MoreVertical className="w-4 h-4 text-text-muted" />
              </button>
            </div>

            {/* Template Content Preview */}
            <div className="p-3 rounded-lg bg-surface-light mb-3">
              <p className="text-sm text-text-secondary line-clamp-3">{template.content}</p>
            </div>

            {/* Template Footer */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted">
                Used {template.usageCount.toLocaleString()} times
              </span>
              <button className="flex items-center gap-1 text-xs text-amber-500 hover:text-amber-400 transition-colors">
                <Copy className="w-3.5 h-3.5" />
                Copy
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Templates Info */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
        <h4 className="text-sm font-semibold text-amber-500 mb-2">Template Variables</h4>
        <p className="text-sm text-text-secondary mb-3">
          Use placeholders in your templates that will be automatically replaced:
        </p>
        <div className="flex flex-wrap gap-2">
          {["[CUSTOMER_NAME]", "[TICKET_ID]", "[SLA_TIME]", "[RESET_LINK]", "[BILLING_DETAILS]"].map((variable) => (
            <code key={variable} className="px-2 py-1 rounded bg-surface text-xs font-mono text-amber-500">
              {variable}
            </code>
          ))}
        </div>
      </div>
    </div>
  );
}
