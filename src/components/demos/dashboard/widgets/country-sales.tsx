"use client";

import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface CountrySale {
  country: string;
  flag: string;
  sales: number;
  trend: number;
  revenue: string;
}

interface CountrySalesProps {
  data: CountrySale[];
  title?: string;
  className?: string;
}

export function CountrySales({ data, title, className }: CountrySalesProps) {
  return (
    <div
      className={cn(
        "p-4 rounded-xl bg-surface border border-border",
        className
      )}
    >
      {title && (
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          {title}
        </h3>
      )}

      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="text-text-muted">Country</TableHead>
            <TableHead className="text-text-muted text-right">Sales</TableHead>
            <TableHead className="text-text-muted text-right">Trend</TableHead>
            <TableHead className="text-text-muted text-right">Revenue</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item, index) => (
            <TableRow
              key={index}
              className="border-border hover:bg-surface-light/50"
            >
              <TableCell>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{item.flag}</span>
                  <span className="text-text-primary font-medium">
                    {item.country}
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-right text-text-primary">
                {item.sales.toLocaleString()}
              </TableCell>
              <TableCell className="text-right">
                <div
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-medium",
                    item.trend >= 0 ? "text-success" : "text-destructive"
                  )}
                >
                  {item.trend >= 0 ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  <span>{Math.abs(item.trend)}%</span>
                </div>
              </TableCell>
              <TableCell className="text-right text-text-primary font-medium">
                {item.revenue}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
