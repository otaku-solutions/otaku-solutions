"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SessionTimer } from "./session-timer";
import { ArrowLeft, MessageSquare, Mic } from "lucide-react";
import type { TimerState } from "@/hooks/useSessionTimer";

interface UnifiedHeaderProps {
  currentMode: "chat" | "voice";
  onModeChange: (mode: "chat" | "voice") => void;
  onBackToSelection?: () => void;
  // Timer props
  formattedTime: string;
  timerState: TimerState;
  progress: number;
  isExpired: boolean;
  className?: string;
}

export function UnifiedHeader({
  currentMode,
  onModeChange,
  onBackToSelection,
  formattedTime,
  timerState,
  progress,
  isExpired,
  className,
}: UnifiedHeaderProps) {
  return (
    <header
      className={cn(
        "flex items-center justify-between px-4 py-3 border-b border-border bg-surface/50 backdrop-blur-sm",
        className
      )}
    >
      {/* Left: Back button */}
      <div className="flex-1 flex items-center">
        {onBackToSelection && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onBackToSelection}
            className="gap-2 text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
        )}
      </div>

      {/* Center: Mode Toggle */}
      <Tabs
        value={currentMode}
        onValueChange={(v) => onModeChange(v as "chat" | "voice")}
        className="flex-shrink-0"
      >
        <TabsList className="bg-surface border border-border">
          <TabsTrigger
            value="chat"
            className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">Chat</span>
          </TabsTrigger>
          <TabsTrigger
            value="voice"
            className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Mic className="w-4 h-4" />
            <span className="hidden sm:inline">Voice</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Right: Session Timer */}
      <div className="flex-1 flex justify-end">
        <SessionTimer
          formattedTime={formattedTime}
          timerState={timerState}
          progress={progress}
          isExpired={isExpired}
        />
      </div>
    </header>
  );
}
