"use client";

import { cn } from "@/lib/utils";
import { Package, TrendingUp } from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  sales: number;
  revenue: number;
  stock: number;
}

interface ProductListProps {
  products: Product[];
  title?: string;
  className?: string;
}

export function ProductList({ products, title, className }: ProductListProps) {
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

      <div className="space-y-3">
        {products.map((product, index) => (
          <div
            key={product.id}
            className="flex items-center gap-3 p-3 rounded-lg bg-surface-light/50 border border-border hover:border-border-light transition-colors"
          >
            {/* Rank */}
            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">
                {index + 1}
              </span>
            </div>

            {/* Product Icon */}
            <div className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center">
              <Package className="w-5 h-5 text-text-muted" />
            </div>

            {/* Product Info */}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-text-primary truncate">
                {product.name}
              </p>
              <p className="text-xs text-text-muted">{product.category}</p>
            </div>

            {/* Stats */}
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <TrendingUp className="w-3 h-3 text-success" />
                <span className="text-sm font-medium text-text-primary">
                  {product.sales.toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-text-muted">
                ${(product.revenue / 1000).toFixed(1)}K
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
