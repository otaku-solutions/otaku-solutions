"use client";

import { AttachmentPreview } from "./attachment-preview";
import type { UploadedFile } from "./file-upload-button";
import { cn } from "@/lib/utils";

interface AttachmentListProps {
  attachments: UploadedFile[];
  onRemove: (index: number) => void;
  onToggleSendToAI: (index: number, sendToAI: boolean) => void;
  compact?: boolean;
  className?: string;
}

export function AttachmentList({
  attachments,
  onRemove,
  onToggleSendToAI,
  compact = false,
  className,
}: AttachmentListProps) {
  if (attachments.length === 0) return null;

  if (compact) {
    return (
      <div className={cn("flex flex-wrap gap-2", className)}>
        {attachments.map((attachment, index) => (
          <AttachmentPreview
            key={`${attachment.filename}-${index}`}
            attachment={attachment}
            onRemove={() => onRemove(index)}
            onToggleSendToAI={(sendToAI) => onToggleSendToAI(index, sendToAI)}
            compact
          />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      {attachments.map((attachment, index) => (
        <AttachmentPreview
          key={`${attachment.filename}-${index}`}
          attachment={attachment}
          onRemove={() => onRemove(index)}
          onToggleSendToAI={(sendToAI) => onToggleSendToAI(index, sendToAI)}
        />
      ))}
    </div>
  );
}

export default AttachmentList;
