"use client";

import { Check, X, AlertTriangle, Image, FileText, Video } from "lucide-react";
import { moderationQueue, priorityColors } from "@/lib/demo-data/content-moderation-data";
import { Button } from "@/components/ui/button";

const typeIcons: Record<string, typeof Image> = {
  image: Image,
  text: FileText,
  video: Video,
};

export function QueueView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">Moderation Queue ({moderationQueue.length})</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="text-green-500 border-green-500/30 hover:bg-green-500/10">
            Approve All
          </Button>
          <Button variant="outline" size="sm" className="text-red-500 border-red-500/30 hover:bg-red-500/10">
            Reject All
          </Button>
        </div>
      </div>

      {/* Queue Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {moderationQueue.map((item) => {
          const TypeIcon = typeIcons[item.type] || FileText;
          return (
            <div
              key={item.id}
              className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border hover:border-amber-500/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-surface-light flex items-center justify-center">
                    <TypeIcon className="w-4 h-4 text-text-muted" />
                  </div>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${priorityColors[item.priority as keyof typeof priorityColors]}`}>
                    {item.priority}
                  </span>
                </div>
                <span className="text-xs text-text-muted">{item.createdAt}</span>
              </div>

              <p className="text-sm text-text-primary mb-2 line-clamp-2">{item.content}</p>
              <p className="text-xs text-text-muted mb-3">
                Reason: <span className="text-amber-500">{item.reason}</span> • Reported by: {item.reporter}
              </p>

              <div className="flex gap-2">
                <Button size="sm" className="flex-1 bg-green-500 hover:bg-green-600 text-white gap-1">
                  <Check className="w-3.5 h-3.5" />
                  Approve
                </Button>
                <Button size="sm" className="flex-1 bg-red-500 hover:bg-red-600 text-white gap-1">
                  <X className="w-3.5 h-3.5" />
                  Reject
                </Button>
                <Button size="sm" variant="outline" className="gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Escalate
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
