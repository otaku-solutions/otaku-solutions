"use client";

import { ShoppingCart, Package, Clock, CheckCircle2, XCircle, Truck, Search, Filter, CreditCard } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { DataTableWidget, StatusBadge } from "../../widgets/data-table-widget";
import { BarChartWidget } from "../../widgets/bar-chart-widget";
import {
  orders,
  orderStatusColors,
  paymentMethods,
  type Order,
} from "@/lib/demo-data/sales-data";

// Order stats
const orderStats = [
  { title: "Total Orders", value: "1,284", change: 12.5, isPositive: true },
  { title: "Pending", value: "156", change: 5.2, isPositive: false },
  { title: "Shipped", value: "342", change: 18.3, isPositive: true },
  { title: "Delivered", value: "786", change: 8.7, isPositive: true },
];

// Weekly orders data
const weeklyOrders = [
  { day: "Mon", orders: 42, revenue: 4200 },
  { day: "Tue", orders: 38, revenue: 3800 },
  { day: "Wed", orders: 56, revenue: 5600 },
  { day: "Thu", orders: 48, revenue: 4800 },
  { day: "Fri", orders: 62, revenue: 6200 },
  { day: "Sat", orders: 35, revenue: 3500 },
  { day: "Sun", orders: 28, revenue: 2800 },
];

const ordersChartConfig = {
  orders: { label: "Orders", color: "hsl(var(--primary))" },
  revenue: { label: "Revenue", color: "hsl(var(--accent))" },
};

export function SalesOrdersView() {
  const ordersColumns = [
    {
      key: "orderId" as const,
      label: "Order ID",
      render: (item: Order) => (
        <span className="font-medium text-primary">{item.orderId}</span>
      ),
    },
    {
      key: "customer" as const,
      label: "Customer",
      render: (item: Order) => (
        <div>
          <p className="font-medium text-text-primary">{item.customer}</p>
          <p className="text-xs text-text-muted">{item.email}</p>
        </div>
      ),
    },
    {
      key: "items" as const,
      label: "Items",
      className: "text-center",
      render: (item: Order) => (
        <span className="text-text-primary">{item.items}</span>
      ),
    },
    {
      key: "amount" as const,
      label: "Amount",
      className: "text-right",
      render: (item: Order) => (
        <span className="font-medium text-text-primary">
          ${item.amount.toFixed(2)}
        </span>
      ),
    },
    {
      key: "method" as const,
      label: "Payment",
      render: (item: Order) => (
        <div className="flex items-center gap-2">
          <CreditCard className="w-3 h-3 text-text-muted" />
          <span className="text-text-muted text-sm">
            {paymentMethods[item.method]}
          </span>
        </div>
      ),
    },
    {
      key: "status" as const,
      label: "Status",
      render: (item: Order) => (
        <StatusBadge status={item.status} colorMap={orderStatusColors} />
      ),
    },
  ];

  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {orderStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? ShoppingCart : index === 1 ? Clock : index === 2 ? Truck : CheckCircle2}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive,
              }}
              variant={index === 0 ? "primary" : index === 3 ? "success" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Chart and Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Weekly Orders Chart */}
        <div className="animate-item opacity-0 lg:col-span-8">
          <BarChartWidget
            data={weeklyOrders}
            config={ordersChartConfig}
            dataKeys={["orders"]}
            xAxisKey="day"
            title="Orders This Week"
            description="Daily order volume"
          />
        </div>

        {/* Order Status Breakdown */}
        <div className="animate-item opacity-0 lg:col-span-4 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Order Status</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-500" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-text-primary">Pending</p>
                <p className="text-xs text-text-muted">Awaiting processing</p>
              </div>
              <span className="text-lg font-bold text-text-primary">156</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Package className="w-5 h-5 text-blue-500" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-text-primary">Processing</p>
                <p className="text-xs text-text-muted">Being prepared</p>
              </div>
              <span className="text-lg font-bold text-text-primary">98</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Truck className="w-5 h-5 text-purple-500" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-text-primary">Shipped</p>
                <p className="text-xs text-text-muted">In transit</p>
              </div>
              <span className="text-lg font-bold text-text-primary">342</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-text-primary">Delivered</p>
                <p className="text-xs text-text-muted">Completed</p>
              </div>
              <span className="text-lg font-bold text-text-primary">786</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <XCircle className="w-5 h-5 text-red-500" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-text-primary">Cancelled</p>
                <p className="text-xs text-text-muted">Refunded</p>
              </div>
              <span className="text-lg font-bold text-text-primary">23</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="animate-item opacity-0 flex items-center gap-3 p-4 rounded-xl bg-surface border border-border">
        <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-light border border-border">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search orders..."
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-light border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {/* Full Orders Table */}
      <div className="animate-item opacity-0">
        <DataTableWidget
          data={orders}
          columns={ordersColumns}
          title="All Orders"
          description="Complete list of recent orders"
        />
      </div>
    </div>
  );
}
