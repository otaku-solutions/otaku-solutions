"use client";

import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  type WorkflowTemplate,
  categoryInfo,
  difficultyInfo,
} from "@/lib/demo-data/workflow-templates";

interface TemplateCardProps {
  template: WorkflowTemplate;
  onClick: () => void;
  className?: string;
}

export function TemplateCard({
  template,
  onClick,
  className,
}: TemplateCardProps) {
  const category = categoryInfo[template.category];
  const difficulty = difficultyInfo[template.difficulty];
  const Icon = template.icon;

  // Get first 4 nodes for mini preview
  const previewNodes = template.nodes.slice(0, 4);

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left p-4 rounded-xl bg-surface border border-border",
        "transition-all duration-200",
        "hover:border-primary/50 hover:bg-surface-light",
        "focus:outline-none focus:ring-2 focus:ring-primary/50",
        "group",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${category.color}20` }}
          >
            <Icon className="w-5 h-5" style={{ color: category.color }} />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
              {template.name}
            </h3>
            <p className="text-xs text-text-muted">{template.estimatedTime}</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-text-secondary mb-3 line-clamp-2">
        {template.description}
      </p>

      {/* Mini Node Preview */}
      <div className="flex items-center gap-1 mb-3 overflow-hidden">
        {previewNodes.map((node, index) => {
          const NodeIcon = node.data.icon;
          return (
            <div key={node.id} className="flex items-center">
              <div
                className="w-7 h-7 rounded-md flex items-center justify-center bg-surface-light border border-border"
                title={node.data.label}
              >
                <NodeIcon className="w-3.5 h-3.5 text-text-muted" />
              </div>
              {index < previewNodes.length - 1 && (
                <ArrowRight className="w-3 h-3 text-border mx-0.5 shrink-0" />
              )}
            </div>
          );
        })}
        {template.nodes.length > 4 && (
          <span className="text-xs text-text-muted ml-1">
            +{template.nodes.length - 4}
          </span>
        )}
      </div>

      {/* Badges */}
      <div className="flex items-center gap-2 flex-wrap">
        <Badge
          variant="outline"
          className="text-[10px] px-1.5 py-0"
          style={{
            borderColor: category.color,
            color: category.color,
          }}
        >
          {category.label}
        </Badge>
        <Badge
          variant="outline"
          className="text-[10px] px-1.5 py-0"
          style={{
            borderColor: difficulty.color,
            color: difficulty.color,
          }}
        >
          {difficulty.label}
        </Badge>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mt-2">
        {template.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="text-[10px] px-1.5 py-0.5 rounded bg-surface-light text-text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </button>
  );
}
