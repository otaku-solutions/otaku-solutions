"use client";

import { useState } from "react";
import { Copy, ThumbsUp, ThumbsDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MessageActions, MessageAction } from "@/components/ai-elements";
import { cn } from "@/lib/utils";

export interface MessageActionsProps {
  messageId: string;
  content: string;
  className?: string;
}

export function MessageActionsComponent({ messageId, content, className }: MessageActionsProps) {
  const [copied, setCopied] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState<"upvote" | "downvote" | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
    }
  };

  const handleFeedback = async (type: "upvote" | "downvote") => {
    try {
      const response = await fetch("/api/playground/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messageId,
          feedbackType: type,
          content,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send feedback");
      }

      setFeedbackSent(type);

      // Reset feedback state after 3 seconds
      setTimeout(() => setFeedbackSent(null), 3000);
    } catch (error) {
      console.error("Error sending feedback:", error);
    }
  };

  return (
    <MessageActions className={className}>
      <MessageAction tooltip={copied ? "Copied!" : "Copy"} delayDuration={300}>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 sm:h-8 sm:w-8 rounded-full"
          onClick={handleCopy}
          aria-label="Copy message"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </Button>
      </MessageAction>

      <MessageAction tooltip="Upvote" delayDuration={300}>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 sm:h-8 sm:w-8 rounded-full disabled:opacity-50"
          onClick={() => handleFeedback("upvote")}
          disabled={feedbackSent === "upvote"}
          aria-label="Upvote message"
        >
          <ThumbsUp
            className={cn(
              "h-4 w-4",
              feedbackSent === "upvote" && "fill-current text-success"
            )}
          />
        </Button>
      </MessageAction>

      <MessageAction tooltip="Downvote" delayDuration={300}>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 sm:h-8 sm:w-8 rounded-full disabled:opacity-50"
          onClick={() => handleFeedback("downvote")}
          disabled={feedbackSent === "downvote"}
          aria-label="Downvote message"
        >
          <ThumbsDown
            className={cn(
              "h-4 w-4",
              feedbackSent === "downvote" && "fill-current text-destructive"
            )}
          />
        </Button>
      </MessageAction>
    </MessageActions>
  );
}
