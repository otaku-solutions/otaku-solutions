"use client";

import { ThumbsUp, ThumbsDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useVisitorId } from "@/hooks/useVisitorId";
import type { Id } from "../../../convex/_generated/dataModel";

const CATEGORY_LABELS: Record<string, string> = {
  automation: "Automation Workflow",
  "ai-agent": "AI Agent",
  integration: "Integration",
  "data-pipeline": "Data Pipeline",
  other: "Other",
};

const CATEGORY_COLORS: Record<string, string> = {
  automation: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "ai-agent": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  integration: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "data-pipeline": "bg-orange-500/10 text-orange-400 border-orange-500/20",
  other: "bg-neutral-500/10 text-neutral-300 border-neutral-500/20",
};

interface IdeaCardProps {
  idea: {
    _id: Id<"ideas">;
    title: string;
    description: string;
    category: string;
    likes: number;
    dislikes: number;
    createdAt: number;
  };
  className?: string;
}

function formatNumber(num: number): string {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}k`;
  }
  return num.toString();
}

function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function IdeaCard({ idea, className }: IdeaCardProps) {
  const visitorId = useVisitorId();
  const visitorVote = useQuery(
    api.ideas.getVisitorVote,
    visitorId ? { ideaId: idea._id, visitorId } : "skip"
  );
  const voteMutation = useMutation(api.ideas.vote);

  const handleVote = async (
    e: React.MouseEvent,
    voteType: "like" | "dislike"
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!visitorId) return;

    await voteMutation({
      ideaId: idea._id,
      visitorId,
      voteType,
    });
  };

  return (
    <Card variant="glass" className={cn("h-full", className)}>
      <CardContent className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <Badge
            variant="outline"
            className={cn(
              "text-[11px] font-medium shrink-0",
              CATEGORY_COLORS[idea.category] || CATEGORY_COLORS.other
            )}
          >
            {CATEGORY_LABELS[idea.category] || idea.category}
          </Badge>
          <span className="text-xs text-text-muted">
            {formatDate(idea.createdAt)}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-text-primary mb-2 line-clamp-2">
          {idea.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-text-secondary line-clamp-3 mb-4">
          {idea.description}
        </p>

        {/* Footer with voting */}
        <div className="flex items-center gap-3 pt-3 border-t border-border/50">
          <button
            onClick={(e) => handleVote(e, "like")}
            className={cn(
              "flex items-center gap-1.5 text-xs transition-colors hover:text-emerald-400",
              visitorVote === "like" ? "text-emerald-400" : "text-text-muted"
            )}
          >
            <ThumbsUp
              className={cn(
                "w-3.5 h-3.5",
                visitorVote === "like" && "fill-current"
              )}
            />
            {formatNumber(idea.likes)}
          </button>
          <button
            onClick={(e) => handleVote(e, "dislike")}
            className={cn(
              "flex items-center gap-1.5 text-xs transition-colors hover:text-red-400",
              visitorVote === "dislike" ? "text-red-400" : "text-text-muted"
            )}
          >
            <ThumbsDown
              className={cn(
                "w-3.5 h-3.5",
                visitorVote === "dislike" && "fill-current"
              )}
            />
            {formatNumber(idea.dislikes)}
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
