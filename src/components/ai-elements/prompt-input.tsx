"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import {
  FileIcon,
  ImageIcon,
  MicIcon,
  PaperclipIcon,
  SendIcon,
  SquareIcon,
  XIcon,
} from "lucide-react";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentProps,
  type DragEvent,
  type KeyboardEvent,
} from "react";

export type PromptInputProps = Omit<ComponentProps<"div">, "onSubmit"> & {
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string, attachments?: File[]) => void;
  placeholder?: string;
  disabled?: boolean;
  isLoading?: boolean;
  onStop?: () => void;
  maxLength?: number;
  enableAttachments?: boolean;
  enableSpeech?: boolean;
  acceptedFileTypes?: string;
};

export const PromptInput = forwardRef<HTMLTextAreaElement, PromptInputProps>(
  (
    {
      className,
      value = "",
      onChange,
      onSubmit,
      placeholder = "Type a message...",
      disabled = false,
      isLoading = false,
      onStop,
      maxLength,
      enableAttachments = true,
      enableSpeech = false,
      acceptedFileTypes = "image/*,.pdf,.txt,.md",
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(value);
    const [attachments, setAttachments] = useState<File[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const currentValue = value !== undefined ? value : internalValue;

    const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      if (maxLength && newValue.length > maxLength) return;
      setInternalValue(newValue);
      onChange?.(newValue);
    };

    const handleSubmit = useCallback(() => {
      if (isLoading || disabled || !currentValue.trim()) return;
      onSubmit?.(currentValue, attachments.length > 0 ? attachments : undefined);
      setInternalValue("");
      setAttachments([]);
      onChange?.("");
    }, [currentValue, attachments, isLoading, disabled, onSubmit, onChange]);

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    };

    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
      if (enableAttachments) setIsDragging(true);
    };

    const handleDragLeave = (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
    };

    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (!enableAttachments) return;

      const files = Array.from(e.dataTransfer.files);
      setAttachments((prev) => [...prev, ...files]);
    };

    const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
      if (!e.target.files) return;
      const files = Array.from(e.target.files);
      setAttachments((prev) => [...prev, ...files]);
      e.target.value = "";
    };

    const removeAttachment = (index: number) => {
      setAttachments((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSpeechToggle = () => {
      if (!enableSpeech) return;

      if (isRecording) {
        setIsRecording(false);
        // Stop recording logic would go here
      } else {
        setIsRecording(true);
        // Start recording logic would go here
        // Using Web Speech API when available
        if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
          // @ts-expect-error - SpeechRecognition types
          const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
          const recognition = new SpeechRecognition();
          recognition.continuous = false;
          recognition.interimResults = false;

          recognition.onresult = (event: { results: { transcript: string }[][] }) => {
            const transcript = event.results[0][0].transcript;
            setInternalValue((prev) => prev + " " + transcript);
            onChange?.(currentValue + " " + transcript);
            setIsRecording(false);
          };

          recognition.onerror = () => {
            setIsRecording(false);
          };

          recognition.onend = () => {
            setIsRecording(false);
          };

          recognition.start();
        }
      }
    };

    return (
      <div
        className={cn(
          "not-prose relative rounded-xl border bg-background transition-colors",
          isDragging && "border-primary bg-primary/5",
          disabled && "opacity-50",
          className
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        {...props}
      >
        {/* Attachments preview */}
        {attachments.length > 0 && (
          <div className="flex flex-wrap gap-2 p-3 border-b">
            {attachments.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex items-center gap-2 rounded-lg border bg-muted/50 px-3 py-1.5 text-sm"
              >
                {file.type.startsWith("image/") ? (
                  <ImageIcon className="size-4 text-muted-foreground" />
                ) : (
                  <FileIcon className="size-4 text-muted-foreground" />
                )}
                <span className="max-w-[120px] truncate">{file.name}</span>
                <button
                  onClick={() => removeAttachment(index)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <XIcon className="size-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Input area */}
        <div className="flex items-end gap-2 p-3">
          {/* Attachment button */}
          {enableAttachments && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept={acceptedFileTypes}
                onChange={handleFileSelect}
                className="hidden"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 shrink-0"
                onClick={() => fileInputRef.current?.click()}
                disabled={disabled || isLoading}
              >
                <PaperclipIcon className="size-4" />
              </Button>
            </>
          )}

          {/* Speech button */}
          {enableSpeech && (
            <Button
              type="button"
              variant={isRecording ? "destructive" : "ghost"}
              size="icon"
              className="size-8 shrink-0"
              onClick={handleSpeechToggle}
              disabled={disabled || isLoading}
            >
              <MicIcon className={cn("size-4", isRecording && "animate-pulse")} />
            </Button>
          )}

          {/* Textarea */}
          <textarea
            ref={(node) => {
              // @ts-expect-error - forwarded ref
              if (ref) ref.current = node;
              textareaRef.current = node;
            }}
            value={currentValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled || isLoading}
            rows={1}
            className={cn(
              "flex-1 resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground",
              "min-h-[36px] max-h-[200px] py-2"
            )}
            style={{
              height: "auto",
              overflowY: currentValue.split("\n").length > 5 ? "auto" : "hidden",
            }}
          />

          {/* Submit/Stop button */}
          {isLoading ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8 shrink-0"
              onClick={onStop}
            >
              <SquareIcon className="size-4" />
            </Button>
          ) : (
            <Button
              type="button"
              variant="default"
              size="icon"
              className="size-8 shrink-0"
              onClick={handleSubmit}
              disabled={disabled || !currentValue.trim()}
            >
              <SendIcon className="size-4" />
            </Button>
          )}
        </div>

        {/* Character count */}
        {maxLength && (
          <div className="absolute bottom-1 right-14 text-[10px] text-muted-foreground">
            {currentValue.length}/{maxLength}
          </div>
        )}

        {/* Drag overlay */}
        {isDragging && (
          <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-primary/10 border-2 border-dashed border-primary">
            <div className="text-center">
              <PaperclipIcon className="size-8 mx-auto text-primary mb-2" />
              <p className="text-sm font-medium text-primary">Drop files here</p>
            </div>
          </div>
        )}
      </div>
    );
  }
);

PromptInput.displayName = "PromptInput";

// Simple variant without attachments/speech
export type SimplePromptInputProps = Omit<
  PromptInputProps,
  "enableAttachments" | "enableSpeech" | "acceptedFileTypes"
>;

export const SimplePromptInput = forwardRef<
  HTMLTextAreaElement,
  SimplePromptInputProps
>((props, ref) => (
  <PromptInput
    ref={ref}
    enableAttachments={false}
    enableSpeech={false}
    {...props}
  />
));

SimplePromptInput.displayName = "SimplePromptInput";

// =============================================================================
// Composable Input Components
// These provide building blocks for custom input layouts
// =============================================================================

type ComposableInputContextType = {
  isLoading: boolean;
  value: string;
  setValue: (value: string) => void;
  maxHeight: number | string;
  onSubmit?: () => void;
  disabled?: boolean;
};

const ComposableInputContext = createContext<ComposableInputContextType>({
  isLoading: false,
  value: "",
  setValue: () => {},
  maxHeight: 240,
  onSubmit: undefined,
  disabled: false
});

function useComposableInput() {
  const context = useContext(ComposableInputContext);
  if (!context) {
    throw new Error("useComposableInput must be used within an Input");
  }
  return context;
}

export type InputProps = {
  isLoading?: boolean;
  value?: string;
  onValueChange?: (value: string) => void;
  maxHeight?: number | string;
  onSubmit?: () => void;
  children: React.ReactNode;
  className?: string;
};

export function Input({
  className,
  isLoading = false,
  maxHeight = 240,
  value,
  onValueChange,
  onSubmit,
  children
}: InputProps) {
  const [internalValue, setInternalValue] = useState(value || "");

  const handleChange = (newValue: string) => {
    setInternalValue(newValue);
    onValueChange?.(newValue);
  };

  return (
    <TooltipProvider>
      <ComposableInputContext.Provider
        value={{
          isLoading,
          value: value ?? internalValue,
          setValue: onValueChange ?? handleChange,
          maxHeight,
          onSubmit
        }}>
        <div
          className={cn("border-input bg-background rounded-2xl border p-2 shadow-sm", className)}>
          {children}
        </div>
      </ComposableInputContext.Provider>
    </TooltipProvider>
  );
}

export type PromptInputTextareaProps = {
  disableAutosize?: boolean;
} & ComponentProps<typeof Textarea>;

export function PromptInputTextarea({
  className,
  onKeyDown,
  disableAutosize = false,
  ...props
}: PromptInputTextareaProps) {
  const { value, setValue, maxHeight, onSubmit, disabled } = useComposableInput();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (disableAutosize) return;

    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      typeof maxHeight === "number"
        ? `${Math.min(textareaRef.current.scrollHeight, maxHeight)}px`
        : `min(${textareaRef.current.scrollHeight}px, ${maxHeight})`;
  }, [value, maxHeight, disableAutosize]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit?.();
    }
    onKeyDown?.(e);
  };

  return (
    <Textarea
      ref={textareaRef}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={handleKeyDown}
      className={cn(
        "dark:bg-background min-h-[44px] w-full resize-none border-none bg-transparent shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
        className
      )}
      rows={1}
      disabled={disabled}
      {...props}
    />
  );
}

export type PromptInputActionsProps = React.HTMLAttributes<HTMLDivElement>;

export function PromptInputActions({ children, className, ...props }: PromptInputActionsProps) {
  return (
    <div className={cn("flex items-center gap-2", className)} {...props}>
      {children}
    </div>
  );
}

export type PromptInputActionProps = {
  className?: string;
  tooltip: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
} & ComponentProps<typeof Tooltip>;

export function PromptInputAction({
  tooltip,
  children,
  className,
  side = "top",
  ...props
}: PromptInputActionProps) {
  const { disabled } = useComposableInput();

  return (
    <Tooltip {...props}>
      <TooltipTrigger asChild disabled={disabled}>
        {children}
      </TooltipTrigger>
      <TooltipContent side={side} className={className}>
        {tooltip}
      </TooltipContent>
    </Tooltip>
  );
}
