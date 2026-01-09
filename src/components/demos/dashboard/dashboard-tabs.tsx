"use client";

import { useState, useEffect, useRef } from "react";
import anime from "animejs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardDemo } from "./dashboard-demo";
import {
  dashboardVariants,
  type DashboardVariant,
} from "@/lib/demo-data/dashboard-variants";
import { cn } from "@/lib/utils";

interface DashboardTabsProps {
  className?: string;
  defaultVariant?: DashboardVariant;
}

export function DashboardTabs({
  className,
  defaultVariant = "general",
}: DashboardTabsProps) {
  const [activeVariant, setActiveVariant] =
    useState<DashboardVariant>(defaultVariant);
  const containerRef = useRef<HTMLDivElement>(null);

  // Animate on tab change
  useEffect(() => {
    if (!containerRef.current) return;

    const content = containerRef.current.querySelector(
      '[data-state="active"]'
    ) as HTMLElement;
    if (!content) return;

    anime({
      targets: content,
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 300,
      easing: "easeOutExpo",
    });
  }, [activeVariant]);

  const variants = Object.values(dashboardVariants);

  return (
    <div ref={containerRef} className={cn("w-full", className)}>
      <Tabs
        value={activeVariant}
        onValueChange={(value) => setActiveVariant(value as DashboardVariant)}
        className="w-full"
      >
        {/* Tab Navigation */}
        <div className="mb-6">
          <TabsList className="inline-flex h-auto p-1 bg-surface border border-border rounded-xl">
            {variants.map((variant) => (
              <TabsTrigger
                key={variant.id}
                value={variant.id}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all",
                  "data-[state=active]:bg-primary data-[state=active]:text-white",
                  "data-[state=inactive]:text-text-muted data-[state=inactive]:hover:text-text-primary"
                )}
              >
                {variant.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Variant Description */}
          <p className="mt-3 text-sm text-text-muted">
            {dashboardVariants[activeVariant].description}
          </p>
        </div>

        {/* Tab Content */}
        {variants.map((variant) => (
          <TabsContent
            key={variant.id}
            value={variant.id}
            className="mt-0 focus-visible:outline-none focus-visible:ring-0"
          >
            <DashboardDemo variant={variant.id} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
