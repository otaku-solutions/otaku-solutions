"use client";

import { useState, useCallback, useEffect, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, PromptInputTextarea, PromptInputActions } from "@/components/ai-elements";
import { MessageItem, type ChatMessage } from "./message-item";
import { LoaderDots } from "@/components/ai-elements/loader";
import { ShimmerLoading } from "@/components/ai-elements/shimmer";
import { ArrowUp, Square, Bot, Mic, Brain, Code, Palette, Search, ListTodo } from "lucide-react";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { StickToBottom } from "use-stick-to-bottom";
import { ModelSelector, type Model, Suggestion } from "@/components/ai-elements";

// LLM Provider type for backward compatibility
export type LLMProvider = "openai" | "anthropic" | "google";

// Available models with full metadata
const AVAILABLE_MODELS: Model[] = [
  {
    id: "anthropic",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic",
    description: "Advanced reasoning and analysis with extended thinking capabilities",
    contextLength: 200000,
    capabilities: ["reasoning", "coding", "vision"],
  },
  {
    id: "openai",
    name: "GPT-4o",
    provider: "OpenAI",
    description: "Fast, intelligent responses with multimodal understanding",
    contextLength: 128000,
    capabilities: ["reasoning", "coding", "vision"],
  },
  {
    id: "google",
    name: "Gemini 2.0 Flash",
    provider: "Google",
    description: "Ultra-fast responses with strong multilingual support",
    contextLength: 1000000,
    capabilities: ["reasoning", "coding", "vision"],
  },
];
import { FileUploadButton, type UploadedFile } from "./file-upload-button";
import { AttachmentList } from "./attachment-list";
import { CheckpointList, type ConversationCheckpoint } from "../checkpoint-list";
import Lottie from "lottie-react";
import aiSphereAnimation from "../../assets/ai-sphere-animation.json";

// Attachment data sent with messages
export interface MessageAttachment {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
  sendToAI: boolean;
}

interface ChatInterfaceV2Props {
  messages: ChatMessage[];
  isLoading: boolean;
  isDisabled: boolean;
  provider: LLMProvider;
  sessionId: string;
  onSendMessage: (message: string, attachments?: MessageAttachment[]) => void;
  onProviderChange?: (provider: LLMProvider) => void;
  className?: string;
  userName?: string | null;
  // Checkpoint props
  checkpoints?: ConversationCheckpoint[];
  onCreateCheckpoint?: (messageIndex: number, isAutoSave?: boolean) => Promise<ConversationCheckpoint | null | undefined>;
  onRestoreCheckpoint?: (checkpointId: string) => void;
  onDeleteCheckpoint?: (checkpointId: string) => void;
}

// Suggestion groups data
const suggestionGroups = [
  {
    icon: Brain,
    label: "Summary",
    highlight: "Summarize",
    items: [
      "Summarize a document",
      "Summarize a video",
      "Summarize a podcast",
      "Summarize a book",
    ],
  },
  {
    icon: Code,
    label: "Code",
    highlight: "Help me",
    items: [
      "Help me write React components",
      "Help me debug code",
      "Help me learn Python",
      "Help me learn SQL",
    ],
  },
  {
    icon: Palette,
    label: "Design",
    highlight: "Design",
    items: [
      "Design a small logo",
      "Design a hero section",
      "Design a landing page",
      "Design a social media post",
    ],
  },
  {
    icon: Search,
    label: "Research",
    highlight: "Research",
    items: [
      "Research the best practices for SEO",
      "Research the best running shoes",
      "Research the best restaurants in Paris",
      "Research the best AI tools",
    ],
  },
];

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

export function ChatInterfaceV2({
  messages,
  isLoading,
  isDisabled,
  provider,
  sessionId,
  onSendMessage,
  onProviderChange,
  className,
  userName,
  checkpoints = [],
  onCreateCheckpoint,
  onRestoreCheckpoint,
  onDeleteCheckpoint,
}: ChatInterfaceV2Props) {
  const [input, setInput] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<UploadedFile[]>([]);
  // Toggle states for reasoning and task modes
  const [reasoningEnabled, setReasoningEnabled] = useState(false);
  const [taskModeEnabled, setTaskModeEnabled] = useState(false);

  // Speech recognition hook
  const {
    isSupported: isVoiceSupported,
    isListening,
    transcript,
    error: _voiceRecognitionError,
    startListening,
    stopListening,
    clearTranscript,
  } = useSpeechRecognition({
    onResult: (text, isFinal) => {
      if (isFinal) {
        setInput((prev) => prev + text);
      }
    },
    onError: (error) => {
      setVoiceError(error);
      // Clear error after 5 seconds
      setTimeout(() => setVoiceError(null), 5000);
    },
    onEnd: () => {
      // Append final transcript when recording ends
      if (transcript) {
        setInput((prev) => {
          // Avoid duplicates - only append if not already there
          if (!prev.endsWith(transcript)) {
            return prev + transcript;
          }
          return prev;
        });
      }
    },
    continuous: false,
    interimResults: true,
  });

  // Handle voice button click
  const handleVoiceToggle = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      setVoiceError(null);
      clearTranscript();
      startListening();
    }
  }, [isListening, startListening, stopListening, clearTranscript]);

  // Update input with interim transcript while listening
  useEffect(() => {
    if (isListening && transcript) {
      // Show interim results in the input
      setInput(transcript);
    }
  }, [isListening, transcript]);

  // Handle file selection
  const handleFilesSelected = useCallback(
    async (files: UploadedFile[]) => {
      // Add files to state with uploading status
      const filesWithStatus = files.map((f) => ({ ...f, uploading: !f.error }));
      setAttachments((prev) => [...prev, ...filesWithStatus]);

      // Upload each file without errors
      for (let i = 0; i < filesWithStatus.length; i++) {
        const file = filesWithStatus[i];
        if (file.error) continue;

        try {
          const formData = new FormData();
          formData.append("file", file.file);
          formData.append("sessionId", sessionId);
          formData.append("sendToAI", file.sendToAI.toString());

          const response = await fetch("/api/playground/upload", {
            method: "POST",
            body: formData,
          });

          const data = await response.json();

          if (data.success) {
            // Update attachment with server ID
            setAttachments((prev) =>
              prev.map((a) =>
                a.filename === file.filename && a.size === file.size
                  ? { ...a, id: data.attachment.id, uploading: false }
                  : a
              )
            );
          } else {
            // Mark as error
            setAttachments((prev) =>
              prev.map((a) =>
                a.filename === file.filename && a.size === file.size
                  ? { ...a, error: data.error || "Upload failed", uploading: false }
                  : a
              )
            );
          }
        } catch {
          setAttachments((prev) =>
            prev.map((a) =>
              a.filename === file.filename && a.size === file.size
                ? { ...a, error: "Network error", uploading: false }
                : a
            )
          );
        }
      }
    },
    [sessionId]
  );

  // Remove attachment
  const handleRemoveAttachment = useCallback((index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  }, []);

  // Toggle sendToAI for attachment
  const handleToggleSendToAI = useCallback(
    async (index: number, sendToAI: boolean) => {
      const attachment = attachments[index];
      if (!attachment.id) {
        // Not yet uploaded, just update local state
        setAttachments((prev) =>
          prev.map((a, i) => (i === index ? { ...a, sendToAI } : a))
        );
        return;
      }

      // Update on server
      try {
        await fetch("/api/playground/upload", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ attachmentId: attachment.id, sendToAI }),
        });

        setAttachments((prev) =>
          prev.map((a, i) => (i === index ? { ...a, sendToAI } : a))
        );
      } catch {
        // Silently fail, user can try again
      }
    },
    [attachments]
  );

  const handleSubmit = useCallback(
    (e?: FormEvent) => {
      e?.preventDefault();
      if (!input.trim() || isLoading || isDisabled) return;

      // Check if any attachments are still uploading
      const stillUploading = attachments.some((a) => a.uploading);
      if (stillUploading) return;

      // Filter out attachments with errors and prepare for sending
      const validAttachments = attachments
        .filter((a) => a.id && !a.error)
        .map((a) => ({
          id: a.id!,
          filename: a.filename,
          mimeType: a.mimeType,
          size: a.size,
          sendToAI: a.sendToAI,
        }));

      onSendMessage(input.trim(), validAttachments.length > 0 ? validAttachments : undefined);
      setInput("");
      setAttachments([]);
    },
    [input, isLoading, isDisabled, onSendMessage, attachments]
  );

  const handleCategoryClick = (label: string) => {
    setActiveCategory(label);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
    setActiveCategory("");
  };

  // Filter out system messages that aren't handoffs for display
  const displayMessages = messages.filter((m) => m.role !== "system" || m.isHandoff);
  const isFirstResponse = displayMessages.length > 0;
  const activeCategoryData = suggestionGroups.find((group) => group.label === activeCategory);
  const showCategorySuggestions = activeCategory !== "";

  return (
    <div className={cn("flex h-full w-full flex-col", className)}>
      {/* Messages view when there are messages */}
      {isFirstResponse ? (
        <StickToBottom
          className="relative flex-1 overflow-y-auto"
          initial="smooth"
          resize="smooth"
          role="log"
        >
          <StickToBottom.Content className="mx-auto flex w-full max-w-4xl flex-col gap-4 p-6">
            {/* Checkpoint List Panel */}
            {checkpoints.length > 0 && onRestoreCheckpoint && onDeleteCheckpoint && (
              <CheckpointList
                checkpoints={checkpoints}
                onRestore={onRestoreCheckpoint}
                onDelete={onDeleteCheckpoint}
                className="mb-4"
              />
            )}
            {displayMessages.map((message, index) => (
              <MessageItem
                key={message.id}
                message={message}
                messageIndex={index}
                provider={provider}
                onSaveCheckpoint={onCreateCheckpoint ? (idx) => onCreateCheckpoint(idx, false) : undefined}
              />
            ))}

            {/* Loading indicator for new response */}
            {isLoading && !messages.some((m) => m.role === "assistant" && m.isStreaming) && (
              <div className="flex items-start gap-3">
                <ProviderAvatar provider={provider} />
                <div className="flex items-center gap-2 bg-muted text-foreground rounded-lg border p-4">
                  <LoaderDots className="text-muted-foreground" />
                  <ShimmerLoading text="Thinking..." className="text-sm text-muted-foreground" />
                </div>
              </div>
            )}
          </StickToBottom.Content>
        </StickToBottom>
      ) : null}

      {/* Centered content area - Welcome screen + Input + Suggestions */}
      <div className={cn(
        "mx-auto flex w-full max-w-4xl flex-col items-center justify-center space-y-4 lg:p-4",
        !isFirstResponse && "flex-1"
      )}>
        {/* Welcome greeting - only show when no messages */}
        {!isFirstResponse && (
          <div className="mb-10">
            {/* Lottie Animation */}
            <div className="mx-auto -mt-36 hidden w-72 md:block">
              <Lottie className="w-full" animationData={aiSphereAnimation} loop autoplay />
            </div>

            <h1 className="text-center text-2xl leading-normal font-medium lg:text-4xl">
              {userName ? (
                <>
                  Hello{" "}
                  <span className="bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent">
                    {userName}
                  </span>
                  , welcome to the Playground
                </>
              ) : (
                "Welcome to the Playground"
              )}
              <br />
              How Can I{" "}
              <span className="bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent">
                Assist You Today?
              </span>
            </h1>
          </div>
        )}

        {/* Voice Error Message */}
        {voiceError && (
          <div className="w-full mb-2 px-4 py-2 text-sm text-red-500 bg-red-500/10 rounded-lg border border-red-500/20">
            {voiceError}
          </div>
        )}

        {/* Listening Indicator */}
        {isListening && (
          <div className="w-full mb-2 px-4 py-2 text-sm text-primary bg-primary/10 rounded-lg border border-primary/20 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            Listening... Speak now
          </div>
        )}

        {/* Attachments Preview */}
        {attachments.length > 0 && (
          <div className="w-full mb-2">
            <AttachmentList
              attachments={attachments}
              onRemove={handleRemoveAttachment}
              onToggleSendToAI={handleToggleSendToAI}
            />
          </div>
        )}

        {/* Input Area */}
        <div className="bg-primary/10 w-full rounded-2xl p-1 border border-primary/30 shadow-[0_0_20px_rgba(99,102,241,0.15)]">
          <Input
            value={input}
            onValueChange={setInput}
            onSubmit={handleSubmit}
            className="w-full overflow-hidden border-0 p-0 shadow-none"
          >
            <PromptInputTextarea
              placeholder={
                isDisabled ? "Session expired..." : "Ask me anything..."
              }
              className="min-h-auto p-4 bg-transparent text-foreground placeholder:text-muted-foreground resize-none border-0 focus:ring-0"
              disabled={isDisabled || isLoading}
            />

            <PromptInputActions className="flex items-center justify-between gap-2 p-3">
              <div className="flex items-center gap-2">
                {/* Attachment button */}
                <FileUploadButton
                  onFilesSelected={handleFilesSelected}
                  disabled={isDisabled || isLoading}
                />

                {/* Model selector */}
                {onProviderChange && (
                  <ModelSelector
                    models={AVAILABLE_MODELS}
                    value={provider}
                    onChange={(modelId) => onProviderChange(modelId as LLMProvider)}
                    disabled={isLoading}
                    className="w-[220px]"
                  />
                )}

                {/* Reasoning mode toggle */}
                <Button
                  type="button"
                  variant={reasoningEnabled ? "default" : "outline"}
                  size="icon"
                  className={cn(
                    "size-9 rounded-full transition-all",
                    reasoningEnabled && "bg-purple-500 hover:bg-purple-600"
                  )}
                  aria-label={reasoningEnabled ? "Disable reasoning mode" : "Enable reasoning mode"}
                  onClick={() => setReasoningEnabled(!reasoningEnabled)}
                  disabled={isDisabled || isLoading}
                  title="Request reasoning - AI will show its thinking process"
                >
                  <Brain className="size-4" />
                </Button>

                {/* Task mode toggle */}
                <Button
                  type="button"
                  variant={taskModeEnabled ? "default" : "outline"}
                  size="icon"
                  className={cn(
                    "size-9 rounded-full transition-all",
                    taskModeEnabled && "bg-blue-500 hover:bg-blue-600"
                  )}
                  aria-label={taskModeEnabled ? "Disable task mode" : "Enable task mode"}
                  onClick={() => setTaskModeEnabled(!taskModeEnabled)}
                  disabled={isDisabled || isLoading}
                  title="Task mode - AI will structure responses as task lists"
                >
                  <ListTodo className="size-4" />
                </Button>
              </div>

              <div className="flex gap-2">
                {/* Voice input button */}
                <Button
                  type="button"
                  variant={isListening ? "default" : "outline"}
                  size="icon"
                  className={cn(
                    "size-9 rounded-full transition-all",
                    isListening && "bg-red-500 hover:bg-red-600 animate-pulse"
                  )}
                  aria-label={isListening ? "Stop recording" : "Voice input"}
                  onClick={handleVoiceToggle}
                  disabled={!isVoiceSupported || isDisabled || isLoading}
                  title={!isVoiceSupported ? "Voice input not supported in this browser" : undefined}
                >
                  {isListening ? (
                    <Square className="size-4" />
                  ) : (
                    <Mic className="size-4" />
                  )}
                </Button>

                {/* Send button */}
                <Button
                  type="submit"
                  size="icon"
                  disabled={!input.trim() || isLoading || isDisabled}
                  className="size-8 rounded-full"
                  onClick={handleSubmit}
                  aria-label="Send message"
                >
                  {isLoading ? (
                    <Square className="size-4" />
                  ) : (
                    <ArrowUp className="size-4" />
                  )}
                </Button>
              </div>
            </PromptInputActions>
          </Input>
        </div>

        {/* Suggestions - only show when no messages */}
        {!isFirstResponse && (
          <div className="relative flex w-full flex-col items-center justify-center space-y-2">
            {showCategorySuggestions ? (
              <div className="flex w-full flex-col space-y-1">
                {activeCategoryData?.items.map((suggestion) => (
                  <Suggestion
                    key={suggestion}
                    highlight={activeCategoryData.highlight}
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    {suggestion}
                  </Suggestion>
                ))}
              </div>
            ) : (
              <div className="relative flex w-full flex-wrap items-stretch justify-center gap-2">
                {suggestionGroups.map((suggestion) => (
                  <Suggestion
                    key={suggestion.label}
                    size="sm"
                    onClick={() => handleCategoryClick(suggestion.label)}
                    className="capitalize"
                  >
                    {suggestion.icon && <suggestion.icon className="size-4" />}
                    {suggestion.label}
                  </Suggestion>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatInterfaceV2;
