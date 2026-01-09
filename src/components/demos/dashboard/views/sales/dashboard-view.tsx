"use client";

import { Wallet, TrendingUp, TrendingDown, Receipt } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { ProductList } from "../../widgets/product-list";
import { OrderStatus } from "../../widgets/order-status";
import { DataTableWidget, StatusBadge } from "../../widgets/data-table-widget";
import {
  salesMetrics,
  revenueData,
  revenueChartConfig,
  revenueTotals,
  products,
  orderStatusData,
  orders,
  orderStatusColors,
  type Order } from "@/lib/demo-data/sales-data";

const metricIcons = [Wallet, TrendingUp, TrendingDown, Receipt];
const metricVariants: ("default" | "accent" | "primary" | "success" | "warning")[] = [
  "primary",
  "success",
  "warning",
  "default",
];

export function SalesDashboardView() {
  const ordersColumns = [
    {
      key: "orderId" as const,
      label: "Order ID",
      render: (item: Order) => (
        <span className="font-medium text-primary">{item.orderId}</span>
      ) },
    {
      key: "customer" as const,
      label: "Customer",
      render: (item: Order) => (
        <div>
          <p className="font-medium text-text-primary">{item.customer}</p>
          <p className="text-xs text-text-muted">{item.email}</p>
        </div>
      ) },
    {
      key: "amount" as const,
      label: "Amount",
      className: "text-right",
      render: (item: Order) => (
        <span className="font-medium text-text-primary">
          ${item.amount.toFixed(2)}
        </span>
      ) },
    {
      key: "status" as const,
      label: "Status",
      render: (item: Order) => (
        <StatusBadge status={item.status} colorMap={orderStatusColors} />
      ) },
  ];

  return (
    <div className="p-3 space-y-3">
      {/* Revenue Chart */}
      <div className="animate-item opacity-0">
        <AreaChartWidget
          data={revenueData}
          config={revenueChartConfig}
          dataKeys={["desktop", "mobile"]}
          xAxisKey="date"
          title="Revenue Overview"
          description={`Total: $${(revenueTotals.total / 1000).toFixed(1)}K | Desktop: $${(revenueTotals.desktop / 1000).toFixed(1)}K | Mobile: $${(revenueTotals.mobile / 1000).toFixed(1)}K`}
        />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {salesMetrics.map((metric, index) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={metricIcons[index]}
              trend={{
                value: metric.change,
                isPositive: metric.isPositive }}
              variant={metricVariants[index]}
            />
          </div>
        ))}
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Best Selling Products */}
        <div className="animate-item opacity-0 lg:col-span-5">
          <ProductList
            products={products}
            title="Best Selling Products"
          />
        </div>

        {/* Order Status */}
        <div className="animate-item opacity-0 lg:col-span-3">
          <OrderStatus
            data={orderStatusData}
            title="Order Status"
          />
        </div>

        {/* Orders Table */}
        <div className="animate-item opacity-0 lg:col-span-4">
          <DataTableWidget
            data={orders.slice(0, 4)}
            columns={ordersColumns}
            title="Recent Orders"
          />
        </div>
      </div>
    </div>
  );
}
