"use client";

import { CreditCard, DollarSign, TrendingUp, AlertCircle, Search, Filter, Download, MoreHorizontal, CheckCircle, Clock, XCircle } from "lucide-react";
import { StatCard } from "../../shared/stat-card";

// Payment stats
const paymentStats = [
  { title: "Total Revenue", value: "$124.5K", change: 15.2, isPositive: true },
  { title: "Today&apos;s Sales", value: "$8,456", change: 23.1, isPositive: true },
  { title: "Pending", value: "$3,234", change: -5.4, isPositive: false },
  { title: "Refunds", value: "$892", change: 2.1, isPositive: false },
];

// Recent transactions
const transactions = [
  { id: "TXN-001", order: "ORD-5678", customer: "John Smith", amount: "$245.00", method: "Visa •••• 4242", status: "completed", date: "Jan 8, 2026" },
  { id: "TXN-002", order: "ORD-5679", customer: "Sarah Chen", amount: "$1,234.00", method: "Mastercard •••• 5555", status: "completed", date: "Jan 8, 2026" },
  { id: "TXN-003", order: "ORD-5680", customer: "Mike Johnson", amount: "$89.00", method: "PayPal", status: "pending", date: "Jan 8, 2026" },
  { id: "TXN-004", order: "ORD-5681", customer: "Emily Davis", amount: "$456.00", method: "Apple Pay", status: "completed", date: "Jan 7, 2026" },
  { id: "TXN-005", order: "ORD-5682", customer: "Alex Brown", amount: "$123.00", method: "Visa •••• 1234", status: "refunded", date: "Jan 7, 2026" },
  { id: "TXN-006", order: "ORD-5683", customer: "Lisa White", amount: "$567.00", method: "Mastercard •••• 9999", status: "completed", date: "Jan 7, 2026" },
];

// Payment methods
const paymentMethods = [
  { method: "Credit Cards", percentage: 65, transactions: 1234, revenue: "$78.5K" },
  { method: "PayPal", percentage: 20, transactions: 456, revenue: "$24.5K" },
  { method: "Apple Pay", percentage: 10, transactions: 234, revenue: "$12.3K" },
  { method: "Other", percentage: 5, transactions: 89, revenue: "$9.2K" },
];

// Payout schedule
const payouts = [
  { id: 1, amount: "$12,456.00", date: "Jan 15, 2026", status: "scheduled" },
  { id: 2, amount: "$8,234.00", date: "Jan 8, 2026", status: "processing" },
  { id: 3, amount: "$15,890.00", date: "Jan 1, 2026", status: "completed" },
];

export function SalesPaymentsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {paymentStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? DollarSign : index === 1 ? TrendingUp : index === 2 ? Clock : AlertCircle}
              trend={{
                value: Math.abs(stat.change),
                isPositive: stat.isPositive,
              }}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="animate-item opacity-0 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="flex-1 max-w-md flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border">
            <Search className="w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Transactions */}
        <div className="animate-item opacity-0 lg:col-span-8 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Recent Transactions</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Transaction</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Customer</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Method</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-text-muted"></th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => (
                  <tr key={txn.id} className="border-b border-border hover:bg-surface-light transition-colors">
                    <td className="py-3 px-4">
                      <p className="text-sm font-medium text-text-primary">{txn.id}</p>
                      <p className="text-xs text-text-muted">{txn.date}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-sm text-text-primary">{txn.customer}</p>
                      <p className="text-xs text-text-muted">{txn.order}</p>
                    </td>
                    <td className="py-3 px-4 text-sm font-medium text-text-primary">{txn.amount}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-text-muted" />
                        <span className="text-sm text-text-secondary">{txn.method}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                        txn.status === "completed" ? "bg-success/10 text-success" :
                        txn.status === "pending" ? "bg-warning/10 text-warning" :
                        "bg-destructive/10 text-destructive"
                      }`}>
                        {txn.status === "completed" ? <CheckCircle className="w-3 h-3" /> :
                         txn.status === "pending" ? <Clock className="w-3 h-3" /> :
                         <XCircle className="w-3 h-3" />}
                        {txn.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="p-1.5 rounded-lg hover:bg-surface transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-text-muted" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar */}
        <div className="animate-item opacity-0 lg:col-span-4 space-y-4">
          {/* Payment Methods */}
          <div className="p-4 rounded-xl bg-surface border border-border">
            <h3 className="font-semibold text-text-primary mb-4">Payment Methods</h3>
            <div className="space-y-4">
              {paymentMethods.map((method) => (
                <div key={method.method}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-text-secondary">{method.method}</span>
                    <span className="text-sm font-medium text-text-primary">{method.revenue}</span>
                  </div>
                  <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${method.percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-text-muted mt-1">{method.transactions} transactions ({method.percentage}%)</p>
                </div>
              ))}
            </div>
          </div>

          {/* Payouts */}
          <div className="p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary">Payouts</h3>
              <button className="text-sm text-primary hover:underline">View All</button>
            </div>
            <div className="space-y-3">
              {payouts.map((payout) => (
                <div key={payout.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{payout.amount}</p>
                    <p className="text-xs text-text-muted">{payout.date}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    payout.status === "completed" ? "bg-success/10 text-success" :
                    payout.status === "processing" ? "bg-warning/10 text-warning" :
                    "bg-primary/10 text-primary"
                  }`}>
                    {payout.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
