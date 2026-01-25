"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { IdeaCard } from "./idea-card";
import { Loader2 } from "lucide-react";

interface IdeasListProps {
  category?: string;
  limit?: number;
  className?: string;
}

export function IdeasList({ category, limit, className }: IdeasListProps) {
  const ideas = useQuery(api.ideas.listApproved, {
    category: category || undefined,
  });

  if (ideas === undefined) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-text-muted" />
      </div>
    );
  }

  if (ideas.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-muted">No ideas yet. Be the first to submit one!</p>
      </div>
    );
  }

  const displayedIdeas = limit ? ideas.slice(0, limit) : ideas;

  return (
    <div
      className={className}
    >
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {displayedIdeas.map((idea) => (
          <IdeaCard key={idea._id} idea={idea} />
        ))}
      </div>
    </div>
  );
}
