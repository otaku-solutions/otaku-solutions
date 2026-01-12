"use client";

import { Download, Send, Search } from "lucide-react";
import { invoices, invoiceStatusColors } from "@/lib/demo-data/billing-admin-data";
import { Button } from "@/components/ui/button";

export function InvoicesView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex flex-col sm:flex-row gap-2 justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search invoices..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-amber-500/50"
          />
        </div>
        <select className="px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-text-primary">
          <option>All Status</option>
          <option>Paid</option>
          <option>Pending</option>
          <option>Overdue</option>
          <option>Failed</option>
        </select>
      </div>

      {/* Invoices Table */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Invoice #</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Customer</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Amount</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Status</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Due Date</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Paid Date</th>
                  <th className="text-right py-3 px-2 text-xs font-medium text-text-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-border/50 hover:bg-surface-light/50 transition-colors">
                    <td className="py-3 px-2">
                      <span className="text-sm font-mono font-medium text-amber-500">{invoice.invoiceNumber}</span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-primary">{invoice.customer}</td>
                    <td className="py-3 px-2 text-sm font-medium text-text-primary">${invoice.amount.toFixed(2)}</td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${invoiceStatusColors[invoice.status as keyof typeof invoiceStatusColors]}`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-muted">{invoice.dueDate}</td>
                    <td className="py-3 px-2 text-sm text-text-muted">{invoice.paidDate || "—"}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors" title="Download">
                          <Download className="w-4 h-4 text-text-muted" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors" title="Resend">
                          <Send className="w-4 h-4 text-text-muted" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
