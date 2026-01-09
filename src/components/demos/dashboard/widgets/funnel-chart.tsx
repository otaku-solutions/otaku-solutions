"use client";

import { cn } from "@/lib/utils";

interface FunnelStage {
  stage: string;
  count: number;
  value: number;
  percentage: number;
  color: string;
}

interface FunnelChartProps {
  data: FunnelStage[];
  title?: string;
  description?: string;
  className?: string;
}

export function FunnelChart({
  data,
  title,
  description,
  className,
}: FunnelChartProps) {
  const maxCount = Math.max(...data.map((d) => d.count));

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

      <div className="space-y-3">
        {data.map((stage, index) => {
          const width = (stage.count / maxCount) * 100;

          return (
            <div key={stage.stage} className="relative">
              {/* Stage info */}
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-text-primary">
                    {stage.stage}
                  </span>
                  <span className="text-xs text-text-muted">
                    ({stage.count})
                  </span>
                </div>
                <span className="text-sm font-medium text-text-primary">
                  ${(stage.value / 1000).toFixed(0)}K
                </span>
              </div>

              {/* Bar */}
              <div className="relative h-8 bg-surface-light rounded-lg overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-lg transition-all duration-500 flex items-center justify-end pr-3"
                  style={{
                    width: `${width}%`,
                    backgroundColor: stage.color,
                    minWidth: "60px",
                  }}
                >
                  <span className="text-xs font-medium text-white">
                    {stage.percentage}%
                  </span>
                </div>
              </div>

              {/* Connector line */}
              {index < data.length - 1 && (
                <div className="absolute left-1/2 -bottom-3 w-px h-3 bg-border" />
              )}
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-sm">
        <span className="text-text-muted">Conversion Rate</span>
        <span className="font-semibold text-success">
          {data.length > 0
            ? ((data[data.length - 1].count / data[0].count) * 100).toFixed(1)
            : 0}
          %
        </span>
      </div>
    </div>
  );
}
