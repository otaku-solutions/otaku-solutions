"use client";

import { Check, Edit, Users } from "lucide-react";
import { plans } from "@/lib/demo-data/billing-admin-data";
import { Button } from "@/components/ui/button";

export function PlansView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">Pricing Plans</h3>
        <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white">
          Create Plan
        </Button>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {plans.map((plan, index) => (
          <div
            key={plan.id}
            className={`animate-item opacity-0 p-4 rounded-xl border transition-colors ${
              index === 2
                ? "bg-amber-500/10 border-amber-500/30"
                : "bg-surface border-border hover:border-amber-500/30"
            }`}
          >
            {index === 2 && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-500 text-white mb-2">
                Popular
              </span>
            )}

            <h4 className="text-lg font-semibold text-text-primary">{plan.name}</h4>
            <div className="flex items-baseline gap-1 mt-1 mb-3">
              <span className="text-2xl font-bold text-text-primary">
                {plan.price === 0 ? "Free" : `$${plan.price}`}
              </span>
              {plan.price > 0 && (
                <span className="text-sm text-text-muted">/{plan.interval}</span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-xs text-text-muted mb-4">
              <Users className="w-3.5 h-3.5" />
              <span>{plan.activeCount} active subscribers</span>
            </div>

            <ul className="space-y-2 mb-4">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-text-secondary">
                  <Check className="w-4 h-4 text-green-500 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Button variant="outline" size="sm" className="w-full gap-2">
              <Edit className="w-4 h-4" />
              Edit Plan
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
