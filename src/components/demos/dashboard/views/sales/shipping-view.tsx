"use client";

import { Truck, Package, MapPin, Clock, Search, Filter, MoreHorizontal, Eye, CheckCircle } from "lucide-react";
import { StatCard } from "../../shared/stat-card";

// Shipping stats
const shippingStats = [
  { title: "In Transit", value: "156", change: 12, isPositive: true },
  { title: "Delivered Today", value: "89", change: 23, isPositive: true },
  { title: "Pending Pickup", value: "34", change: -5, isPositive: false },
  { title: "Avg Delivery Time", value: "2.4 days", change: -8, isPositive: true },
];

// Shipments
const shipments = [
  { id: "SHP-2024001", order: "ORD-5678", customer: "John Smith", destination: "New York, NY", carrier: "FedEx", status: "in_transit", eta: "Jan 10, 2026", tracking: "789456123" },
  { id: "SHP-2024002", order: "ORD-5679", customer: "Sarah Chen", destination: "Los Angeles, CA", carrier: "UPS", status: "out_for_delivery", eta: "Today", tracking: "456123789" },
  { id: "SHP-2024003", order: "ORD-5680", customer: "Mike Johnson", destination: "Chicago, IL", carrier: "USPS", status: "delivered", eta: "Delivered", tracking: "123789456" },
  { id: "SHP-2024004", order: "ORD-5681", customer: "Emily Davis", destination: "Houston, TX", carrier: "FedEx", status: "processing", eta: "Jan 12, 2026", tracking: "-" },
  { id: "SHP-2024005", order: "ORD-5682", customer: "Alex Brown", destination: "Phoenix, AZ", carrier: "DHL", status: "in_transit", eta: "Jan 11, 2026", tracking: "321654987" },
];

// Carriers
const carriers = [
  { name: "FedEx", shipments: 234, onTime: "98%", avgTime: "2.1 days" },
  { name: "UPS", shipments: 189, onTime: "96%", avgTime: "2.3 days" },
  { name: "USPS", shipments: 156, onTime: "94%", avgTime: "3.1 days" },
  { name: "DHL", shipments: 78, onTime: "97%", avgTime: "2.5 days" },
];

export function SalesShippingView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {shippingStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Truck : index === 1 ? CheckCircle : index === 2 ? Package : Clock}
              trend={{
                value: Math.abs(stat.change),
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="animate-item opacity-0 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="flex-1 max-w-md flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border">
            <Search className="w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search shipments..."
              className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-colors">
          <Package className="w-4 h-4" />
          Create Shipment
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Shipments List */}
        <div className="animate-item opacity-0 lg:col-span-8 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Active Shipments</h3>
          <div className="space-y-3">
            {shipments.map((shipment) => (
              <div key={shipment.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    shipment.status === "delivered" ? "bg-success/10" :
                    shipment.status === "out_for_delivery" ? "bg-warning/10" :
                    shipment.status === "in_transit" ? "bg-primary/10" :
                    "bg-surface border border-border"
                  }`}>
                    <Truck className={`w-5 h-5 ${
                      shipment.status === "delivered" ? "text-success" :
                      shipment.status === "out_for_delivery" ? "text-warning" :
                      shipment.status === "in_transit" ? "text-primary" :
                      "text-text-muted"
                    }`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-text-primary">{shipment.id}</p>
                      <span className="text-xs text-text-muted">({shipment.order})</span>
                    </div>
                    <p className="text-xs text-text-muted">{shipment.customer}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-text-muted" />
                      <span className="text-sm text-text-secondary">{shipment.destination}</span>
                    </div>
                    <p className="text-xs text-text-muted">{shipment.carrier}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-text-secondary">{shipment.eta}</p>
                    <p className="text-xs text-text-muted">{shipment.tracking !== "-" ? `#${shipment.tracking}` : "No tracking"}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    shipment.status === "delivered" ? "bg-success/10 text-success" :
                    shipment.status === "out_for_delivery" ? "bg-warning/10 text-warning" :
                    shipment.status === "in_transit" ? "bg-primary/10 text-primary" :
                    "bg-surface border border-border text-text-muted"
                  }`}>
                    {shipment.status.replace("_", " ")}
                  </span>
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="View details">
                      <Eye className="w-4 h-4 text-text-muted" />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-surface transition-colors">
                      <MoreHorizontal className="w-4 h-4 text-text-muted" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carriers */}
        <div className="animate-item opacity-0 lg:col-span-4 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Carrier Performance</h3>
          <div className="space-y-4">
            {carriers.map((carrier) => (
              <div key={carrier.name} className="p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-text-primary">{carrier.name}</span>
                  <span className="text-xs text-text-muted">{carrier.shipments} shipments</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-lg font-bold text-success">{carrier.onTime}</p>
                    <p className="text-xs text-text-muted">On-time rate</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-text-primary">{carrier.avgTime}</p>
                    <p className="text-xs text-text-muted">Avg delivery</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
