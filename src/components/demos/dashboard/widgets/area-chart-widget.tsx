"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { cn } from "@/lib/utils";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent } from "@/components/ui/chart";

interface AreaChartWidgetProps {
  data: Array<{
    [key: string]: string | number;
  }>;
  config: ChartConfig;
  dataKeys: string[];
  xAxisKey: string;
  title?: string;
  description?: string;
  className?: string;
  stacked?: boolean;
}

export function AreaChartWidget({
  data,
  config,
  dataKeys,
  xAxisKey,
  title,
  description,
  className,
  stacked = true }: AreaChartWidgetProps) {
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
        <AreaChart data={data} accessibilityLayer>
          <defs>
            {dataKeys.map((key) => (
              <linearGradient
                key={key}
                id={`fill${key}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor={`var(--color-${key})`}
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor={`var(--color-${key})`}
                  stopOpacity={0.1}
                />
              </linearGradient>
            ))}
          </defs>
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
            cursor={{ stroke: "hsl(var(--border))" }}
            content={<ChartTooltipContent />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          {dataKeys.map((key, _index) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={`var(--color-${key})`}
              fill={`url(#fill${key})`}
              strokeWidth={2}
              stackId={stacked ? "stack" : undefined}
            />
          ))}
        </AreaChart>
      </ChartContainer>
    </div>
  );
}
