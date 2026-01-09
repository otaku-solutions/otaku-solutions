"use client";

import { CreditCard, Truck, Bell, Store, Globe, Save, RotateCcw } from "lucide-react";

// Store settings
const storeSettings = [
  { id: "name", label: "Store Name", value: "My Awesome Store" },
  { id: "email", label: "Contact Email", value: "store@example.com" },
  { id: "currency", label: "Default Currency", value: "USD ($)" },
  { id: "timezone", label: "Timezone", value: "UTC-5 (Eastern Time)" },
];

// Payment settings
const paymentSettings = [
  { id: "stripe", name: "Stripe", status: "connected", icon: "Stripe" },
  { id: "paypal", name: "PayPal", status: "connected", icon: "PayPal" },
  { id: "apple-pay", name: "Apple Pay", status: "connected", icon: "Apple Pay" },
  { id: "google-pay", name: "Google Pay", status: "disconnected", icon: "Google Pay" },
];

// Shipping settings
const shippingSettings = [
  { id: "free-shipping", label: "Free Shipping Threshold", description: "Minimum order for free shipping", value: "$50.00" },
  { id: "handling-time", label: "Handling Time", description: "Processing time before shipping", value: "1-2 business days" },
  { id: "return-window", label: "Return Window", description: "Days allowed for returns", value: "30 days" },
];

// Notification settings
const notificationSettings = [
  { id: "new-order", label: "New Order Notifications", description: "Get notified for new orders", enabled: true },
  { id: "low-stock", label: "Low Stock Alerts", description: "Alert when products are running low", enabled: true },
  { id: "customer-review", label: "Customer Reviews", description: "Notify when customers leave reviews", enabled: false },
  { id: "daily-summary", label: "Daily Sales Summary", description: "Receive daily sales report", enabled: true },
];

// Tax rates
const taxRates = [
  { region: "United States", rate: "Varies by state", status: "active" },
  { region: "European Union", rate: "VAT (varies)", status: "active" },
  { region: "Canada", rate: "GST/HST", status: "active" },
  { region: "Australia", rate: "10% GST", status: "inactive" },
];

export function SalesSettingsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="animate-item opacity-0 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Sales Settings</h2>
          <p className="text-sm text-text-muted">Configure your store and sales preferences</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-colors">
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Store Information */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Store className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary">Store Information</h3>
          </div>
          <div className="space-y-4">
            {storeSettings.map((setting) => (
              <div key={setting.id} className="flex items-center justify-between">
                <label className="text-sm text-text-secondary">{setting.label}</label>
                <input
                  type="text"
                  defaultValue={setting.value}
                  className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary text-right w-48"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary">Payment Methods</h3>
          </div>
          <div className="space-y-3">
            {paymentSettings.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center">
                    <CreditCard className="w-4 h-4 text-text-muted" />
                  </div>
                  <span className="text-sm font-medium text-text-primary">{payment.name}</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  payment.status === "connected" ? "bg-success/10 text-success" : "bg-surface border border-border text-text-muted"
                }`}>
                  {payment.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Settings */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
              <Truck className="w-4 h-4 text-success" />
            </div>
            <h3 className="font-semibold text-text-primary">Shipping Settings</h3>
          </div>
          <div className="space-y-4">
            {shippingSettings.map((setting) => (
              <div key={setting.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-primary">{setting.label}</p>
                  <p className="text-xs text-text-muted">{setting.description}</p>
                </div>
                <input
                  type="text"
                  defaultValue={setting.value}
                  className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary text-right w-40"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
              <Bell className="w-4 h-4 text-warning" />
            </div>
            <h3 className="font-semibold text-text-primary">Notifications</h3>
          </div>
          <div className="space-y-4">
            {notificationSettings.map((setting) => (
              <div key={setting.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-primary">{setting.label}</p>
                  <p className="text-xs text-text-muted">{setting.description}</p>
                </div>
                <button className={`w-11 h-6 rounded-full relative ${setting.enabled ? "bg-primary" : "bg-surface-light border border-border"}`}>
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${setting.enabled ? "right-1" : "left-1"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tax Settings */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
            <Globe className="w-4 h-4 text-destructive" />
          </div>
          <h3 className="font-semibold text-text-primary">Tax Configuration</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {taxRates.map((tax) => (
            <div key={tax.region} className="p-3 rounded-lg bg-surface-light border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-text-primary">{tax.region}</p>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  tax.status === "active" ? "bg-success/10 text-success" : "bg-surface border border-border text-text-muted"
                }`}>
                  {tax.status}
                </span>
              </div>
              <p className="text-sm text-text-muted">{tax.rate}</p>
            </div>
          ))}
        </div>
        <button className="mt-4 w-full py-2 rounded-lg border border-dashed border-border text-sm text-text-muted hover:text-text-primary hover:border-primary transition-colors">
          + Add Tax Region
        </button>
      </div>
    </div>
  );
}
