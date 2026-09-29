"use client";

import { useRef, useCallback, type ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";

export interface UploadedFile {
  id?: string;
  file: File;
  filename: string;
  mimeType: string;
  size: number;
  sendToAI: boolean;
  uploading?: boolean;
  error?: string;
}

interface FileUploadButtonProps {
  onFilesSelected: (files: UploadedFile[]) => void;
  disabled?: boolean;
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // in bytes
  className?: string;
}

export function FileUploadButton({
  onFilesSelected,
  disabled = false,
  accept = "*/*",
  multiple = true,
  maxSize = 10 * 1024 * 1024, // 10MB default
  className,
}: FileUploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files || files.length === 0) return;

      const uploadedFiles: UploadedFile[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const uploadedFile: UploadedFile = {
          file,
          filename: file.name,
          mimeType: file.type || "application/octet-stream",
          size: file.size,
          sendToAI: isAIProcessable(file.type),
          uploading: false,
        };

        // Check file size
        if (file.size > maxSize) {
          uploadedFile.error = `File too large. Maximum size is ${formatFileSize(maxSize)}`;
        }

        uploadedFiles.push(uploadedFile);
      }

      onFilesSelected(uploadedFiles);

      // Reset input to allow re-selecting the same file
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
    [onFilesSelected, maxSize]
  );

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
        aria-hidden="true"
      />
      <Button
        type="button"
        size="icon"
        variant="ghost"
        className={cn(
          "size-8 rounded-full hover:bg-secondary-foreground/10",
          className
        )}
        aria-label="Attach file"
        onClick={handleClick}
        disabled={disabled}
      >
        <Paperclip className="text-primary size-5" />
      </Button>
    </>
  );
}

/**
 * Determine if a file type can be processed by AI
 */
function isAIProcessable(mimeType: string): boolean {
  // Images can be processed by vision models
  if (mimeType.startsWith("image/")) return true;

  // Text-based files can be read
  if (mimeType.startsWith("text/")) return true;

  // Common document types
  const processableTypes = [
    "application/json",
    "application/xml",
    "application/pdf",
  ];

  return processableTypes.includes(mimeType);
}

/**
 * Format file size for display
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

export default FileUploadButton;
