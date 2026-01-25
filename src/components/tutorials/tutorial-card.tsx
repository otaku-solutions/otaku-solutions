"use client";

import Link from "next/link";
import { Clock, ThumbsUp, ThumbsDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import type { Tutorial, TutorialCategory } from "@/lib/content/tutorials-content";
import { tutorialCategories } from "@/lib/content/tutorials-content";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useVisitorId } from "@/hooks/useVisitorId";

interface TutorialCardProps {
  tutorial: Tutorial;
  className?: string;
}

// Category color mapping for visual distinction
const categoryColors: Record<TutorialCategory, string> = {
  "automation-basics": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "ai-agents": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  make: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  "ai-api": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  zapier: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  n8n: "bg-red-500/10 text-red-400 border-red-500/20",
  airtable: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  notion: "bg-neutral-500/10 text-neutral-300 border-neutral-500/20",
  youtube: "bg-red-500/10 text-red-400 border-red-500/20",
  linkedin: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "google-sheets": "bg-green-500/10 text-green-400 border-green-500/20",
  perplexity: "bg-teal-500/10 text-teal-400 border-teal-500/20",
  chatgpt: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

function formatNumber(num: number): string {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}k`;
  }
  return num.toString();
}

function getCategoryLabel(categoryId: TutorialCategory): string {
  const category = tutorialCategories.find((c) => c.id === categoryId);
  return category?.label || categoryId;
}

export function TutorialCard({ tutorial, className }: TutorialCardProps) {
  const visitorId = useVisitorId();
  const metrics = useQuery(api.tutorialVotes.getMetrics, { slug: tutorial.slug });
  const visitorVote = useQuery(
    api.tutorialVotes.getVisitorVote,
    visitorId ? { slug: tutorial.slug, visitorId } : "skip"
  );
  const voteMutation = useMutation(api.tutorialVotes.vote);

  const handleVote = async (
    e: React.MouseEvent,
    voteType: "like" | "dislike"
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!visitorId) return;

    await voteMutation({
      slug: tutorial.slug,
      visitorId,
      voteType,
    });
  };

  const likes = metrics?.likes ?? 0;
  const dislikes = metrics?.dislikes ?? 0;

  return (
    <Link
      href={`/resources/tutorials/${tutorial.slug}`}
      className={cn("group block h-full", className)}
    >
      <Card variant="glass" hover glow className="h-full">
        {/* Card Header */}
        <CardHeader className="pb-0 px-5 pt-5">
          <Badge
            variant="outline"
            className={cn(
              "text-[11px] font-medium w-fit",
              categoryColors[tutorial.category]
            )}
          >
            {getCategoryLabel(tutorial.category)}
          </Badge>
        </CardHeader>

        {/* Card Content */}
        <CardContent className="flex-1 px-5 pt-3 pb-0">
          <CardTitle className="text-base leading-snug mb-2 line-clamp-2 group-hover:text-primary transition-colors tracking-tight">
            {tutorial.title}
          </CardTitle>
          <CardDescription className="leading-relaxed line-clamp-2">
            {tutorial.description}
          </CardDescription>
        </CardContent>

        {/* Card Footer */}
        <CardFooter className="px-5 pb-5 pt-4">
          <div className="flex items-center gap-4 text-xs text-text-muted w-full">
            <button
              onClick={(e) => handleVote(e, "like")}
              className={cn(
                "flex items-center gap-1.5 transition-colors hover:text-emerald-400",
                visitorVote === "like" && "text-emerald-400"
              )}
            >
              <ThumbsUp
                className={cn(
                  "w-3.5 h-3.5",
                  visitorVote === "like" && "fill-current"
                )}
              />
              {formatNumber(likes)}
            </button>
            <button
              onClick={(e) => handleVote(e, "dislike")}
              className={cn(
                "flex items-center gap-1.5 transition-colors hover:text-red-400",
                visitorVote === "dislike" && "text-red-400"
              )}
            >
              <ThumbsDown
                className={cn(
                  "w-3.5 h-3.5",
                  visitorVote === "dislike" && "fill-current"
                )}
              />
              {formatNumber(dislikes)}
            </button>
            <span className="flex items-center gap-1.5 ml-auto">
              <Clock className="w-3.5 h-3.5" />
              {tutorial.duration}
            </span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
