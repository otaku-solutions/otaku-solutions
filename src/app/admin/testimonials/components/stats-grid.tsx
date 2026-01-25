/**
 * Stats Grid Component
 */

import { MessageSquare, Send, Clock, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatsGridProps {
  testimonialStats?: {
    total: number;
    pending: number;
    approved: number;
  };
  inviteStats?: {
    total: number;
  };
}

export function StatsGrid({ testimonialStats, inviteStats }: StatsGridProps) {
  return (
    <div className="grid auto-rows-min gap-4 md:grid-cols-4">
      <Card className="p-6 py-6 gap-0">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <MessageSquare className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold">{testimonialStats?.total ?? 0}</p>
            <p className="text-sm text-muted-foreground">Total</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 py-6 gap-0">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-500/10">
            <Clock className="h-6 w-6 text-yellow-500" />
          </div>
          <div>
            <p className="text-2xl font-bold">
              {testimonialStats?.pending ?? 0}
            </p>
            <p className="text-sm text-muted-foreground">Pending Review</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 py-6 gap-0">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10">
            <CheckCircle className="h-6 w-6 text-green-500" />
          </div>
          <div>
            <p className="text-2xl font-bold">
              {testimonialStats?.approved ?? 0}
            </p>
            <p className="text-sm text-muted-foreground">Approved</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 py-6 gap-0">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10">
            <Send className="h-6 w-6 text-blue-500" />
          </div>
          <div>
            <p className="text-2xl font-bold">{inviteStats?.total ?? 0}</p>
            <p className="text-sm text-muted-foreground">Invites Sent</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
