"use client";

import { useState } from "react";
import { Copy, ThumbsUp, ThumbsDown, Check, Bookmark } from "lucide-react";
import { MessageActions, MessageAction } from "@/components/ai-elements";
import { cn } from "@/lib/utils";

export interface MessageActionsProps {
  messageId: string;
  content: string;
  onSaveCheckpoint?: () => void;
  className?: string;
}

export function MessageActionsComponent({ messageId, content, onSaveCheckpoint, className }: MessageActionsProps) {
  const [copied, setCopied] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState<"upvote" | "downvote" | null>(null);
  const [checkpointSaved, setCheckpointSaved] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
    }
  };

  const handleSaveCheckpoint = () => {
    if (onSaveCheckpoint) {
      onSaveCheckpoint();
      setCheckpointSaved(true);
      setTimeout(() => setCheckpointSaved(false), 2000);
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
      <MessageAction
        tooltip={copied ? "Copied!" : "Copy"}
        delayDuration={300}
        onClick={handleCopy}
        aria-label="Copy message"
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </MessageAction>

      {onSaveCheckpoint && (
        <MessageAction
          tooltip={checkpointSaved ? "Saved!" : "Save checkpoint"}
          delayDuration={300}
          onClick={handleSaveCheckpoint}
          disabled={checkpointSaved}
          aria-label="Save checkpoint here"
        >
          <Bookmark
            className={cn(
              "h-4 w-4",
              checkpointSaved && "fill-current text-primary"
            )}
          />
        </MessageAction>
      )}

      <MessageAction
        tooltip="Upvote"
        delayDuration={300}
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
      </MessageAction>

      <MessageAction
        tooltip="Downvote"
        delayDuration={300}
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
      </MessageAction>
    </MessageActions>
  );
}
