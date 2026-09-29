"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  X,
  FileText,
  Image as ImageIcon,
  FileCode,
  FileArchive,
  File,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatFileSize, type UploadedFile } from "./file-upload-button";

interface AttachmentPreviewProps {
  attachment: UploadedFile;
  onRemove: () => void;
  onToggleSendToAI: (sendToAI: boolean) => void;
  compact?: boolean;
}

export function AttachmentPreview({
  attachment,
  onRemove,
  onToggleSendToAI,
  compact = false,
}: AttachmentPreviewProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Generate image preview for image files
  useEffect(() => {
    if (attachment.mimeType.startsWith("image/") && attachment.file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(attachment.file);
    }

    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attachment.file, attachment.mimeType]);

  const isImage = attachment.mimeType.startsWith("image/");
  const hasError = !!attachment.error;

  // Render file icon based on mime type
  const renderFileIcon = (size: "sm" | "lg") => {
    const className = size === "sm" ? "size-4 text-muted-foreground" : "size-6 text-muted-foreground";
    const mimeType = attachment.mimeType;

    if (mimeType.startsWith("image/")) return <ImageIcon className={className} />;
    if (mimeType.startsWith("text/")) return <FileText className={className} />;
    if (
      mimeType.includes("javascript") ||
      mimeType.includes("typescript") ||
      mimeType.includes("json") ||
      mimeType.includes("xml") ||
      mimeType.includes("html") ||
      mimeType.includes("css")
    ) {
      return <FileCode className={className} />;
    }
    if (
      mimeType.includes("zip") ||
      mimeType.includes("tar") ||
      mimeType.includes("gzip") ||
      mimeType.includes("rar")
    ) {
      return <FileArchive className={className} />;
    }
    return <File className={className} />;
  };

  if (compact) {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border",
          hasError
            ? "bg-destructive/10 border-destructive/30"
            : "bg-muted/50 border-border"
        )}
      >
        {attachment.uploading ? (
          <Loader2 className="size-4 animate-spin text-muted-foreground" />
        ) : hasError ? (
          <AlertCircle className="size-4 text-destructive" />
        ) : (
          renderFileIcon("sm")
        )}
        <span className="text-sm truncate max-w-[150px]">
          {attachment.filename}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-5 hover:bg-transparent"
          onClick={onRemove}
          disabled={attachment.uploading}
        >
          <X className="size-3" />
        </Button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex items-start gap-3 p-3 rounded-lg border",
        hasError
          ? "bg-destructive/10 border-destructive/30"
          : "bg-muted/50 border-border"
      )}
    >
      {/* Preview area */}
      <div
        className={cn(
          "shrink-0 rounded-md overflow-hidden flex items-center justify-center",
          isImage ? "w-16 h-16 bg-black/20" : "w-12 h-12 bg-muted"
        )}
      >
        {attachment.uploading ? (
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        ) : isImage && imagePreview ? (
          <img
            src={imagePreview}
            alt={attachment.filename}
            className="w-full h-full object-cover"
          />
        ) : (
          renderFileIcon("lg")
        )}
      </div>

      {/* File info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{attachment.filename}</p>
        <p className="text-xs text-muted-foreground">
          {formatFileSize(attachment.size)}
        </p>

        {hasError ? (
          <p className="text-xs text-destructive mt-1">{attachment.error}</p>
        ) : (
          <div className="flex items-center gap-2 mt-2">
            <Switch
              checked={attachment.sendToAI}
              onCheckedChange={onToggleSendToAI}
              disabled={attachment.uploading}
              className="scale-75 origin-left"
            />
            <span className="text-xs text-muted-foreground">
              {attachment.sendToAI ? "Send to AI" : "Attachment only"}
            </span>
          </div>
        )}
      </div>

      {/* Remove button */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute top-1 right-1 size-6 hover:bg-destructive/10 hover:text-destructive"
        onClick={onRemove}
        disabled={attachment.uploading}
      >
        <X className="size-4" />
      </Button>
    </div>
  );
}

export default AttachmentPreview;
