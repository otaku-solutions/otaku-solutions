"use client";

import { useState, useEffect } from "react";
import { X, LayoutTemplate } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TemplateCard } from "./template-card";
import {
  workflowTemplates,
  categoryInfo,
  type WorkflowTemplate,
  type TemplateCategory,
} from "@/lib/demo-data/workflow-templates";

interface TemplateGalleryProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemplate: (template: WorkflowTemplate) => void;
}

const categories: (TemplateCategory | "all")[] = [
  "all",
  "voice",
  "email",
  "data",
  "sales",
  "support",
];

export function TemplateGallery({
  isOpen,
  onClose,
  onSelectTemplate,
}: TemplateGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<
    TemplateCategory | "all"
  >("all");
  const [isVisible, setIsVisible] = useState(false);

  // Handle visibility animation
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timeout = setTimeout(() => setIsVisible(false), 200);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  // Filter templates by category
  const filteredTemplates =
    activeCategory === "all"
      ? workflowTemplates
      : workflowTemplates.filter((t) => t.category === activeCategory);

  // Handle template selection
  const handleSelect = (template: WorkflowTemplate) => {
    onSelectTemplate(template);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center",
        "transition-opacity duration-200",
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Gallery Panel */}
      <div
        className={cn(
          "relative z-10 w-full max-w-4xl max-h-[85vh] mx-4",
          "bg-surface border border-border rounded-2xl overflow-hidden",
          "shadow-2xl shadow-black/50",
          "transition-all duration-200",
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <LayoutTemplate className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-text-primary">
                Workflow Templates
              </h2>
              <p className="text-sm text-text-muted">
                Choose a template to get started
              </p>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-text-muted hover:text-text-primary"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Category Filters */}
        <div className="px-6 py-3 border-b border-border bg-surface-light">
          <div className="flex items-center gap-2 overflow-x-auto">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              const info = category === "all" ? null : categoryInfo[category];

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap",
                    "transition-all duration-150",
                    isActive
                      ? "bg-primary text-white"
                      : "bg-surface text-text-muted hover:text-text-primary hover:bg-surface-light border border-border"
                  )}
                  style={
                    isActive && info
                      ? { backgroundColor: info.color }
                      : undefined
                  }
                >
                  {category === "all" ? "All Templates" : info?.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Templates Grid */}
        <ScrollArea className="h-[calc(85vh-180px)]">
          <div className="p-6">
            {filteredTemplates.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-text-muted">
                  No templates found in this category.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {filteredTemplates.map((template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    onClick={() => handleSelect(template)}
                  />
                ))}
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Footer Note */}
        <div className="px-6 py-3 border-t border-border bg-surface-light">
          <p className="text-xs text-text-muted text-center">
            Templates are for demonstration purposes. Click a template to load
            it into the canvas.
          </p>
        </div>
      </div>
    </div>
  );
}
