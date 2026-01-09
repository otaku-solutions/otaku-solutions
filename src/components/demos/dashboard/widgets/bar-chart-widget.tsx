"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { cn } from "@/lib/utils";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";

interface BarChartWidgetProps {
  data: Record<string, string | number>[];
  config: ChartConfig;
  dataKeys: string[];
  xAxisKey: string;
  title?: string;
  description?: string;
  className?: string;
  stacked?: boolean;
}

export function BarChartWidget({
  data,
  config,
  dataKeys,
  xAxisKey,
  title,
  description,
  className,
  stacked = true,
}: BarChartWidgetProps) {
  return (
    <div
      className={cn(
        "p-4 rounded-xl bg-surface border border-border",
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

      <ChartContainer config={config} className="h-[280px] w-full">
        <BarChart data={data} accessibilityLayer>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="hsl(var(--border))"
          />
          <XAxis
            dataKey={xAxisKey}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            fontSize={12}
            stroke="hsl(var(--text-muted))"
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            fontSize={12}
            stroke="hsl(var(--text-muted))"
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          <ChartTooltip
            cursor={{ fill: "hsl(var(--surface-light))" }}
            content={<ChartTooltipContent />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          {dataKeys.map((key, index) => (
            <Bar
              key={key}
              dataKey={key}
              fill={`var(--color-${key})`}
              radius={index === dataKeys.length - 1 ? [4, 4, 0, 0] : 0}
              stackId={stacked ? "stack" : undefined}
            />
          ))}
        </BarChart>
      </ChartContainer>
    </div>
  );
}
