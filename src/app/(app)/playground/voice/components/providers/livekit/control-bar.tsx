"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import {
  ScreenShare,
  ScreenShareOff,
  MessageSquare,
  PhoneOff,
} from "lucide-react";
import { useLocalParticipant, useRoomContext } from "@livekit/components-react";
import { TrackControl } from "./track-control";

interface ControlBarProps {
  variant?: "default" | "livekit";
  showMicrophone?: boolean;
  showCamera?: boolean;
  showScreenShare?: boolean;
  showChat?: boolean;
  isChatOpen?: boolean;
  onChatToggle?: () => void;
  onDisconnect?: () => void;
  className?: string;
}

export function ControlBar({
  variant = "livekit",
  showMicrophone = true,
  showCamera = true,
  showScreenShare = true,
  showChat = true,
  isChatOpen = false,
  onChatToggle,
  onDisconnect,
  className,
}: ControlBarProps) {
  const room = useRoomContext();
  const { localParticipant } = useLocalParticipant();
  const [screenSharePending, setScreenSharePending] = useState(false);

  const isScreenSharing = localParticipant?.isScreenShareEnabled;
  const isLiveKit = variant === "livekit";

  const handleDisconnect = () => {
    room?.disconnect();
    onDisconnect?.();
  };

  const handleScreenShare = async () => {
    if (!localParticipant) return;

    setScreenSharePending(true);
    try {
      await localParticipant.setScreenShareEnabled(!isScreenSharing);
    } catch (error) {
      console.error("Screen share error:", error);
    } finally {
      setScreenSharePending(false);
    }
  };

  return (
    <div
      className={cn(
        "flex items-center gap-2 p-2",
        isLiveKit
          ? "rounded-[31px] bg-[#1a1a1a] border border-[#2a2a2a]"
          : "rounded-lg bg-surface border border-border",
        className
      )}
    >
      {/* Microphone control with device dropdown */}
      {showMicrophone && (
        <TrackControl source="microphone" variant={variant} />
      )}

      {/* Camera control with device dropdown */}
      {showCamera && (
        <TrackControl source="camera" variant={variant} />
      )}

      {/* Screen share toggle */}
      {showScreenShare && (
        <Toggle
          pressed={isScreenSharing}
          onPressedChange={handleScreenShare}
          disabled={screenSharePending}
          aria-label={isScreenSharing ? "Stop screen share" : "Share screen"}
          className={cn(
            "transition-colors",
            isLiveKit && "rounded-full h-10 w-10",
            isScreenSharing
              ? "bg-[#22d3ee]/20 text-[#22d3ee] hover:bg-[#22d3ee]/30 data-[state=on]:bg-[#22d3ee]/20"
              : "text-text-secondary hover:text-text-primary hover:bg-white/10"
          )}
        >
          {isScreenSharing ? (
            <ScreenShare className="h-5 w-5" />
          ) : (
            <ScreenShareOff className="h-5 w-5" />
          )}
        </Toggle>
      )}

      {/* Chat toggle */}
      {showChat && (
        <Toggle
          pressed={isChatOpen}
          onPressedChange={onChatToggle}
          aria-label={isChatOpen ? "Close chat" : "Open chat"}
          className={cn(
            "transition-colors",
            isLiveKit && "rounded-full h-10 w-10",
            isChatOpen
              ? "bg-[#22d3ee]/20 text-[#22d3ee] hover:bg-[#22d3ee]/30 data-[state=on]:bg-[#22d3ee]/20"
              : "text-text-secondary hover:text-text-primary hover:bg-white/10"
          )}
        >
          <MessageSquare className="h-5 w-5" />
        </Toggle>
      )}

      {/* Disconnect button - styled as "END CALL" */}
      <Button
        onClick={handleDisconnect}
        className={cn(
          "transition-colors",
          isLiveKit
            ? "rounded-full h-12 px-4 gap-2 bg-red-500 hover:bg-red-600 text-white"
            : "rounded-lg bg-red-500/20 text-red-500 hover:bg-red-500/30"
        )}
      >
        <PhoneOff className="h-5 w-5" />
        {isLiveKit && <span className="font-medium text-sm">END CALL</span>}
      </Button>
    </div>
  );
}
