"use client";

import { Pie, PieChart, Cell } from "recharts";
import { cn } from "@/lib/utils";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent } from "@/components/ui/chart";

interface DonutChartWidgetProps {
  data: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  config: ChartConfig;
  title?: string;
  description?: string;
  className?: string;
  showLegend?: boolean;
  centerLabel?: string;
  centerValue?: string;
}

export function DonutChartWidget({
  data,
  config,
  title,
  description,
  className,
  showLegend = true,
  centerLabel,
  centerValue }: DonutChartWidgetProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div
      className={cn(
        "p-4 rounded-xl bg-surface border border-border overflow-hidden",
        className
      )}
    >
      {(title || description) && (
        <div className="mb-4">
          {title && (
            <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          )}
          {description && (
            <p className="text-sm text-text-muted">{description}</p>
          )}
        </div>
      )}

      <div className="flex flex-col lg:flex-row items-center gap-4">
        <div className="relative">
          <ChartContainer config={config} className="h-[180px] w-[180px]">
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={2}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>

          {/* Center text */}
          {(centerLabel || centerValue) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              {centerValue && (
                <span className="text-2xl font-bold text-text-primary">
                  {centerValue}
                </span>
              )}
              {centerLabel && (
                <span className="text-xs text-text-muted">{centerLabel}</span>
              )}
            </div>
          )}
        </div>

        {/* Legend */}
        {showLegend && (
          <div className="flex-1 min-w-0 space-y-2">
            {data.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-text-secondary truncate">
                    {item.name}
                  </span>
                </div>
                <span className="text-sm font-medium text-text-primary">
                  {((item.value / total) * 100).toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
