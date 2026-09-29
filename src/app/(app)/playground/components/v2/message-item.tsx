"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Message, MessageContent } from "@/components/ai-elements";
import { MessageResponse } from "@/components/ai-elements/message";
import {
  Tool,
  ToolHeader,
  ToolContent,
  ToolInput,
  ToolOutput,
} from "@/components/ai-elements/tool";
import {
  ImageWithActions,
  ImageGallery,
  ImageLightbox,
} from "@/components/ai-elements/image";
import {
  ChainOfThought,
  ChainOfThoughtHeader,
  ChainOfThoughtContent,
  ChainOfThoughtSteps,
  ChainOfThoughtStep,
  ChainOfThoughtSummary,
} from "@/components/ai-elements/chain-of-thought";
import {
  Queue,
  QueueHeader,
  QueueContent,
  QueueItems,
  QueueItem,
} from "@/components/ai-elements/queue";
import { MessageActionsComponent } from "./message-actions";
import { Bot, User, Sparkles, FileText, Image as ImageIcon, FileCode, FileArchive, File } from "lucide-react";
import type { LLMProvider } from "./chat-interface-v2";
import type { ToolUIPart } from "ai";
import {
  detectImages,
  detectChainOfThought,
  detectTaskQueue,
  type DetectedImage,
} from "../../utils/content-detection";

// Tool call interface
export interface InlineToolCall {
  id: string;
  name: string;
  status: "pending" | "running" | "completed" | "failed";
  args?: Record<string, unknown>;
  result?: unknown;
  error?: string;
  startedAt: Date;
  completedAt?: Date;
  executionTimeMs?: number;
}

// Convert status to ToolUIPart state
function mapStatusToState(status: InlineToolCall["status"]): ToolUIPart["state"] {
  switch (status) {
    case "pending":
      return "input-streaming";
    case "running":
      return "input-available";
    case "completed":
      return "output-available";
    case "failed":
      return "output-error";
    default:
      return "input-streaming";
  }
}

// Attachment data for messages
export interface MessageAttachment {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
  sendToAI: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  provider?: LLMProvider;
  isStreaming?: boolean;
  toolCalls?: InlineToolCall[];
  attachments?: MessageAttachment[];
  // For agent handoff messages
  isHandoff?: boolean;
  agentId?: string;
  agentName?: string;
}

// Render file icon based on mime type
function renderFileIcon(mimeType: string) {
  const className = "size-4";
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
}

// Format file size
function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

// Attachment chip component for displaying in messages
function AttachmentChip({ attachment }: { attachment: MessageAttachment }) {
  return (
    <a
      href={`/api/playground/upload?attachmentId=${attachment.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-lg",
        "bg-primary-foreground/10 border border-primary-foreground/20",
        "hover:bg-primary-foreground/20 transition-colors",
        "text-sm text-primary-foreground"
      )}
    >
      {renderFileIcon(attachment.mimeType)}
      <span className="truncate max-w-[150px]">{attachment.filename}</span>
      <span className="text-xs opacity-70">({formatFileSize(attachment.size)})</span>
      {attachment.sendToAI && (
        <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary-foreground/20">
          AI
        </span>
      )}
    </a>
  );
}

export interface MessageItemProps {
  message: ChatMessage;
  messageIndex: number;
  provider: LLMProvider;
  onSaveCheckpoint?: (messageIndex: number) => void;
  className?: string;
}

// Provider avatar component
function ProviderAvatar({ provider }: { provider: LLMProvider }) {
  const colors: Record<LLMProvider, string> = {
    openai: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    anthropic: "border-orange-500/30 bg-orange-500/10 text-orange-400",
    google: "border-blue-500/30 bg-blue-500/10 text-blue-400",
  };

  return (
    <div
      className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center border shrink-0",
        colors[provider]
      )}
    >
      <Bot className="w-4 h-4" />
    </div>
  );
}

export function MessageItem({ message, messageIndex, provider, onSaveCheckpoint, className }: MessageItemProps) {
  // State for image lightbox
  const [lightboxImage, setLightboxImage] = useState<DetectedImage | null>(null);

  // Handle handoff banner messages
  if (message.role === "system" && message.isHandoff) {
    return (
      <div className="flex items-center justify-center gap-2 py-2">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20">
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          <span className="text-xs font-medium text-accent">
            Handed off to {message.agentName || message.agentId || "Agent"}
          </span>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      </div>
    );
  }

  const isUser = message.role === "user";
  const messageProvider = message.provider || provider;

  // Detect special content patterns in assistant messages
  const detectedImages = !isUser && message.content ? detectImages(message.content) : [];
  const chainOfThought = !isUser && message.content ? detectChainOfThought(message.content, message.isStreaming) : null;
  const taskQueue = !isUser && message.content ? detectTaskQueue(message.content, message.isStreaming) : null;

  const _providerColors: Record<LLMProvider, string> = {
    openai: "text-emerald-400",
    anthropic: "text-orange-400",
    google: "text-blue-400",
  };

  return (
    <Message className={cn("justify-start group", className)}>
      <div className={cn("flex items-start gap-3 w-full", isUser && "flex-row-reverse")}>
        {/* Avatar */}
        {isUser ? (
          <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-primary" />
          </div>
        ) : (
          <ProviderAvatar provider={messageProvider} />
        )}

        {/* Message Content */}
        <div className={cn("min-w-0 flex-1", isUser && "text-right")}>
          {/* User message - ai-chat-v2 bubble style */}
          {isUser && (
            <div className="inline-flex flex-col items-end max-w-[85%] sm:max-w-[75%]">
              <MessageContent className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-3 text-start">
                <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {message.content}
                </p>
                {/* Display attachments */}
                {message.attachments && message.attachments.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-primary-foreground/20">
                    {message.attachments.map((attachment) => (
                      <AttachmentChip key={attachment.id} attachment={attachment} />
                    ))}
                  </div>
                )}
              </MessageContent>
              <p className="text-[10px] text-primary-foreground/60 mt-1 px-1">
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          )}

          {/* Assistant message - hybrid rendering */}
          {!isUser && (
            <div className="space-y-2 max-w-full">
              {/* Provider badge - Fixed: theme-aware colors */}
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={cn(
                    "text-xs font-medium uppercase tracking-wide",
                    messageProvider === "openai" && "text-emerald-500 dark:text-emerald-400",
                    messageProvider === "anthropic" && "text-orange-500 dark:text-orange-400",
                    messageProvider === "google" && "text-blue-500 dark:text-blue-400"
                  )}
                >
                  {messageProvider}
                </span>
                {message.isStreaming && (
                  <span className="flex items-center gap-1 text-xs text-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    streaming
                  </span>
                )}
              </div>

              {/* Tool Calls using otaku's Tool components */}
              {message.toolCalls && message.toolCalls.length > 0 && (
                <div className="space-y-2 mb-3">
                  {message.toolCalls.map((toolCall) => (
                    <Tool key={toolCall.id} defaultOpen={toolCall.status === "running"}>
                      <ToolHeader
                        title={toolCall.name}
                        type="tool-invocation"
                        state={mapStatusToState(toolCall.status)}
                      />
                      <ToolContent>
                        {toolCall.args && <ToolInput input={toolCall.args} />}
                        {(toolCall.result || toolCall.error) && (
                          <ToolOutput output={toolCall.result} errorText={toolCall.error} />
                        )}
                        {toolCall.executionTimeMs && (
                          <div className="px-4 pb-3">
                            <span className="text-[10px] text-muted-foreground">
                              Completed in {toolCall.executionTimeMs}ms
                            </span>
                          </div>
                        )}
                      </ToolContent>
                    </Tool>
                  ))}
                </div>
              )}

              {/* Chain of Thought / Reasoning Display */}
              {chainOfThought && (
                <ChainOfThought defaultOpen={chainOfThought.isStreaming} className="mb-3">
                  <ChainOfThoughtHeader
                    title={chainOfThought.title}
                    isStreaming={chainOfThought.isStreaming}
                  />
                  <ChainOfThoughtContent>
                    <ChainOfThoughtSteps>
                      {chainOfThought.steps.map((step) => (
                        <ChainOfThoughtStep
                          key={`${chainOfThought.id}-step-${step.number}`}
                          number={step.number}
                          title={step.title}
                          isActive={step.isActive}
                        >
                          {step.description}
                        </ChainOfThoughtStep>
                      ))}
                    </ChainOfThoughtSteps>
                    {chainOfThought.summary && (
                      <ChainOfThoughtSummary>{chainOfThought.summary}</ChainOfThoughtSummary>
                    )}
                  </ChainOfThoughtContent>
                </ChainOfThought>
              )}

              {/* Task Queue / Task List Display */}
              {taskQueue && (
                <Queue defaultOpen={taskQueue.isActive} className="mb-3">
                  <QueueHeader
                    title={taskQueue.title}
                    completedCount={taskQueue.items.filter((i) => i.status === "completed").length}
                    totalCount={taskQueue.items.length}
                  />
                  <QueueContent>
                    <QueueItems>
                      {taskQueue.items.map((item) => (
                        <QueueItem
                          key={item.id}
                          title={item.title}
                          subtitle={item.subtitle}
                          status={item.status}
                        />
                      ))}
                    </QueueItems>
                  </QueueContent>
                </Queue>
              )}

              {/* Message text with streamdown rendering - use otaku's MessageResponse */}
              {message.content && (
                <div className="bg-muted text-foreground rounded-lg border p-4 prose prose-sm dark:prose-invert max-w-none overflow-x-auto">
                  <MessageResponse>{message.content}</MessageResponse>
                  {message.isStreaming && (
                    <span className="inline-block w-0.5 h-4 ml-0.5 bg-foreground animate-pulse" />
                  )}
                </div>
              )}

              {/* Detected Images - render after message content */}
              {detectedImages.length > 0 && (
                <div className="mt-3">
                  {detectedImages.length === 1 ? (
                    // Single image - use ImageWithActions
                    <ImageWithActions
                      url={detectedImages[0].url}
                      base64={detectedImages[0].base64}
                      mediaType={detectedImages[0].mediaType}
                      alt={detectedImages[0].alt}
                      onZoom={() => setLightboxImage(detectedImages[0])}
                      className="max-w-md rounded-lg"
                    />
                  ) : (
                    // Multiple images - use ImageGallery
                    <ImageGallery
                      images={detectedImages.map((img) => ({
                        url: img.url,
                        base64: img.base64,
                        mediaType: img.mediaType,
                        alt: img.alt,
                      }))}
                      columns={2}
                      className="max-w-2xl"
                      imageClassName="cursor-pointer hover:opacity-90 transition-opacity"
                    />
                  )}
                </div>
              )}

              {/* Image Lightbox for fullscreen viewing */}
              {lightboxImage && (
                <ImageLightbox
                  image={{
                    url: lightboxImage.url,
                    base64: lightboxImage.base64,
                    mediaType: lightboxImage.mediaType,
                    alt: lightboxImage.alt,
                  }}
                  isOpen={!!lightboxImage}
                  onClose={() => setLightboxImage(null)}
                />
              )}

              {/* Message Actions */}
              {message.content && !message.isStreaming && (
                <MessageActionsComponent
                  messageId={message.id}
                  content={message.content}
                  onSaveCheckpoint={onSaveCheckpoint ? () => onSaveCheckpoint(messageIndex) : undefined}
                  className="opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                />
              )}

              {/* Timestamp */}
              <p className="text-xs text-muted-foreground mt-2">
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          )}
        </div>
      </div>
    </Message>
  );
}
