"use client";

import "@livekit/components-styles";

import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Mic, Loader2 } from "lucide-react";
import { useVoiceAssistant } from "@livekit/components-react";
import { AgentAudioVisualizerBar } from "@/components/agent-audio-visualizer-bar";
import {
  AgentSessionProvider,
  ControlBar,
  ChatTranscript,
} from "./livekit";
import type { TranscriptEntry } from "../../page";

interface LiveKitWidgetProps {
  onTranscript: (entry: Omit<TranscriptEntry, "id">) => void;
  onCallStart: () => void;
  onCallEnd: () => void;
  isCallActive: boolean;
  className?: string;
}

export function LiveKitWidget({
  onTranscript,
  onCallStart,
  onCallEnd,
  isCallActive: _isCallActive,
  className,
}: LiveKitWidgetProps) {
  const [connectionState, setConnectionState] = useState<"idle" | "connecting" | "connected" | "error">("idle");
  const [token, setToken] = useState<string | null>(null);
  const [serverUrl, setServerUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);

  const connect = useCallback(async () => {
    setError(null);
    setConnectionState("connecting");
    onCallStart();

    // Check if LiveKit is configured
    const livekitUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL;

    if (!livekitUrl) {
      // Demo mode - simulate connection
      setConnectionState("connected");
      setServerUrl("wss://demo.livekit.cloud");
      setToken("demo-token");

      // Simulate transcript entries for demo
      const demoMessages = [
        { speaker: "agent" as const, text: "Welcome to our LiveKit-powered voice assistant. How may I help you?" },
        { speaker: "user" as const, text: "I want to understand how real-time voice works." },
        { speaker: "agent" as const, text: "LiveKit uses WebRTC for ultra-low latency audio streaming, perfect for conversational AI applications." },
      ];

      demoMessages.forEach((msg, i) => {
        setTimeout(() => {
          onTranscript({
            ...msg,
            timestamp: new Date(),
            isComplete: true,
          });
        }, (i + 1) * 2000);
      });

      return;
    }

    try {
      const response = await fetch("/api/playground/voice/livekit/token", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to get LiveKit token");
      }

      const data = await response.json();

      if (!data.token) {
        throw new Error("No token received from server");
      }

      setToken(data.token);
      setServerUrl(data.serverUrl || livekitUrl);
      setConnectionState("connected");
    } catch (err) {
      console.error("LiveKit connection failed:", err);
      setError(err instanceof Error ? err.message : "Connection failed");
      setConnectionState("error");
      onCallEnd();
    }
  }, [onCallStart, onCallEnd, onTranscript]);

  const handleDisconnect = useCallback(() => {
    setConnectionState("idle");
    setToken(null);
    setServerUrl(null);
    onCallEnd();
  }, [onCallEnd]);

  const handleError = useCallback((err: Error) => {
    console.error("LiveKit error:", err);
    setError(err.message);
    setConnectionState("error");
  }, []);

  // If connected with token, render the full-screen LiveKit session
  if (connectionState === "connected" && token && serverUrl) {
    return (
      <AgentSessionProvider
        token={token}
        serverUrl={serverUrl}
        onDisconnected={handleDisconnect}
        onError={handleError}
      >
        <LiveKitSessionView
          className={className}
          showChat={showChat}
          onChatToggle={() => setShowChat(!showChat)}
          onDisconnect={handleDisconnect}
        />
      </AgentSessionProvider>
    );
  }

  // Pre-connection UI - centered welcome view
  return (
    <div className={cn("flex flex-col items-center justify-center gap-8 min-h-[400px]", className)}>
      {/* Audio Visualizer - shows animation even before connection */}
      <div className="h-56 flex items-center justify-center">
        <AgentAudioVisualizerBar
          size="lg"
          state={connectionState === "connecting" ? "connecting" : "disconnected"}
          barCount={5}
        />
      </div>

      {/* Error message */}
      {error && (
        <p className="text-center text-sm text-red-500">{error}</p>
      )}

      {/* Connect button */}
      <Button
        onClick={connect}
        disabled={connectionState === "connecting"}
        size="lg"
        className="gap-2 bg-peach text-ink hover:bg-burnt-orange hover:text-cream font-bold"
      >
        {connectionState === "connecting" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Connecting...
          </>
        ) : (
          <>
            <Mic className="h-5 w-5" />
            Start Conversation
          </>
        )}
      </Button>

      {/* Status text */}
      <p className="text-sm text-text-secondary">
        {connectionState === "idle" && "Click to start a voice conversation"}
        {connectionState === "connecting" && "Connecting to LiveKit..."}
        {connectionState === "error" && "Connection failed. Please try again."}
      </p>
    </div>
  );
}

// Inner component that uses the official useVoiceAssistant hook
interface LiveKitSessionViewProps {
  className?: string;
  showChat: boolean;
  onChatToggle: () => void;
  onDisconnect: () => void;
}

function LiveKitSessionView({
  className,
  showChat,
  onChatToggle,
  onDisconnect,
}: LiveKitSessionViewProps) {
  // Use the official LiveKit voice assistant hook
  const { state, audioTrack } = useVoiceAssistant();

  return (
    <div className={cn("flex flex-col items-center gap-6", className)}>
      {/* Audio Visualizer - AgentAudioVisualizerBar */}
      <div className="h-56 flex items-center justify-center">
        <AgentAudioVisualizerBar
          size="lg"
          state={state}
          barCount={5}
          audioTrack={audioTrack}
        />
      </div>

      {/* State indicator */}
      <p className="text-center text-sm text-text-secondary capitalize">
        {state}
      </p>

      {/* Controls */}
      <ControlBar
        variant="livekit"
        showMicrophone={true}
        showCamera={false}
        showScreenShare={false}
        showChat={true}
        isChatOpen={showChat}
        onChatToggle={onChatToggle}
        onDisconnect={onDisconnect}
      />

      {/* Chat Transcript - below controls when open */}
      {showChat && (
        <div className="w-full max-w-md">
          <div className="rounded-xl border border-border bg-surface/90 p-4">
            <ChatTranscript maxHeight="150px" />
          </div>
        </div>
      )}
    </div>
  );
}
