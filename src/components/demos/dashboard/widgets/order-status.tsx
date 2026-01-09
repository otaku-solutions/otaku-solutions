"use client";

import { cn } from "@/lib/utils";

interface OrderStatusItem {
  status: string;
  count: number;
  percentage: number;
  color: string;
}

interface OrderStatusProps {
  data: OrderStatusItem[];
  title?: string;
  className?: string;
}

export function OrderStatus({ data, title, className }: OrderStatusProps) {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div
      className={cn(
        "p-4 rounded-xl bg-surface border border-border",
        className
      )}
    >
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          <span className="text-sm text-text-muted">{total} total</span>
        </div>
      )}

      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.status}>
            {/* Label and count */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-primary">{item.status}</span>
              <span className="text-sm font-medium text-text-primary">
                {item.count}
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-2 bg-surface-light rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Summary bar at bottom */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex h-3 rounded-full overflow-hidden">
          {data.map((item, index) => (
            <div
              key={item.status}
              className="h-full transition-all duration-500"
              style={{
                width: `${item.percentage}%`,
                backgroundColor: item.color,
                marginLeft: index > 0 ? "2px" : 0,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
