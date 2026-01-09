"use client";

import { Package, DollarSign, TrendingUp, AlertTriangle, Search, Plus, Grid, List } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { products, type Product } from "@/lib/demo-data/sales-data";

// Product stats
const productStats = [
  { title: "Total Products", value: "248", change: 8.5, isPositive: true },
  { title: "In Stock", value: "215", change: 3.2, isPositive: true },
  { title: "Low Stock", value: "18", change: 12.5, isPositive: false },
  { title: "Out of Stock", value: "15", change: -5.1, isPositive: true },
];

// Extended products with more data
const extendedProducts: (Product & { status: "in_stock" | "low_stock" | "out_of_stock" })[] = [
  ...products.map(p => ({ ...p, status: p.stock > 50 ? "in_stock" as const : p.stock > 20 ? "low_stock" as const : "low_stock" as const })),
  {
    id: "6",
    name: "Monitor Stand",
    category: "Accessories",
    sales: 432,
    revenue: 17280,
    stock: 12,
    status: "low_stock"
  },
  {
    id: "7",
    name: "Webcam Pro",
    category: "Electronics",
    sales: 567,
    revenue: 34020,
    stock: 0,
    status: "out_of_stock"
  },
  {
    id: "8",
    name: "Desk Mat XL",
    category: "Accessories",
    sales: 789,
    revenue: 23670,
    stock: 156,
    status: "in_stock"
  },
];

const statusColors = {
  in_stock: "bg-green-500/10 text-green-500 border-green-500/20",
  low_stock: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  out_of_stock: "bg-red-500/10 text-red-500 border-red-500/20",
};

const statusLabels = {
  in_stock: "In Stock",
  low_stock: "Low Stock",
  out_of_stock: "Out of Stock",
};

// Top categories
const categories = [
  { name: "Electronics", products: 124, revenue: 245000 },
  { name: "Accessories", products: 86, revenue: 78000 },
  { name: "Software", products: 24, revenue: 32000 },
  { name: "Services", products: 14, revenue: 18000 },
];

export function SalesProductsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {productStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Package : index === 1 ? TrendingUp : index === 2 ? AlertTriangle : Package}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive,
              }}
              variant={index === 0 ? "primary" : index === 2 ? "warning" : index === 3 ? "accent" : "success"}
            />
          </div>
        ))}
      </div>

      {/* Actions Bar */}
      <div className="animate-item opacity-0 flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search products..."
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          Add Product
        </button>
        <div className="flex items-center gap-1 p-1 rounded-lg bg-surface border border-border">
          <button className="p-2 rounded bg-primary/10 text-primary">
            <Grid className="w-4 h-4" />
          </button>
          <button className="p-2 rounded text-text-muted hover:text-text-primary transition-colors">
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Products Grid */}
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extendedProducts.map((product) => (
              <div key={product.id} className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border hover:border-primary/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <Package className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4 className="font-semibold text-text-primary">{product.name}</h4>
                        <p className="text-xs text-text-muted">{product.category}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs border ${statusColors[product.status]}`}>
                        {statusLabels[product.status]}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-3">
                      <div>
                        <p className="text-lg font-bold text-text-primary">{product.sales}</p>
                        <p className="text-xs text-text-muted">Sales</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold text-success">${(product.revenue / 1000).toFixed(1)}K</p>
                        <p className="text-xs text-text-muted">Revenue</p>
                      </div>
                      <div>
                        <p className={`text-lg font-bold ${product.stock === 0 ? "text-destructive" : product.stock < 50 ? "text-warning" : "text-text-primary"}`}>
                          {product.stock}
                        </p>
                        <p className="text-xs text-text-muted">Stock</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          {/* Categories */}
          <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <h3 className="font-semibold text-text-primary mb-4">Categories</h3>
            <div className="space-y-3">
              {categories.map((cat) => (
                <div key={cat.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-light transition-colors cursor-pointer">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary">{cat.name}</p>
                    <p className="text-xs text-text-muted">{cat.products} products</p>
                  </div>
                  <span className="text-sm font-medium text-success">${(cat.revenue / 1000).toFixed(0)}K</span>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock Alert */}
          <div className="animate-item opacity-0 p-4 rounded-xl bg-warning/5 border border-warning/20">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-warning" />
              <h3 className="font-semibold text-text-primary">Low Stock Alert</h3>
            </div>
            <div className="space-y-2">
              {extendedProducts.filter(p => p.status !== "in_stock").slice(0, 3).map((product) => (
                <div key={product.id} className="flex items-center justify-between p-2 rounded-lg bg-surface">
                  <span className="text-sm text-text-primary">{product.name}</span>
                  <span className={`text-sm font-bold ${product.stock === 0 ? "text-destructive" : "text-warning"}`}>
                    {product.stock} left
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center">
            <DollarSign className="w-10 h-10 text-success mx-auto mb-2" />
            <p className="text-3xl font-bold text-text-primary">$373K</p>
            <p className="text-sm text-text-muted">Total Inventory Value</p>
          </div>
        </div>
      </div>
    </div>
  );
}
