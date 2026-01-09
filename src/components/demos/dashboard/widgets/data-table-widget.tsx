"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (item: T) => React.ReactNode;
  className?: string;
}

interface DataTableWidgetProps<T> {
  data: T[];
  columns: Column<T>[];
  title?: string;
  description?: string;
  className?: string;
}

export function DataTableWidget<T extends { id: string }>({
  data,
  columns,
  title,
  description,
  className,
}: DataTableWidgetProps<T>) {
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

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              {columns.map((column) => (
                <TableHead
                  key={String(column.key)}
                  className={cn("text-text-muted", column.className)}
                >
                  {column.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow
                key={item.id}
                className="border-border hover:bg-surface-light/50"
              >
                {columns.map((column) => (
                  <TableCell
                    key={`${item.id}-${String(column.key)}`}
                    className={column.className}
                  >
                    {column.render
                      ? column.render(item)
                      : String(item[column.key as keyof T] ?? "")}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// Helper component for status badges
interface StatusBadgeProps {
  status: string;
  colorMap: Record<string, string>;
}

export function StatusBadge({ status, colorMap }: StatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("capitalize text-xs", colorMap[status])}
    >
      {status}
    </Badge>
  );
}
