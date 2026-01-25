"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Vapi from "@vapi-ai/web";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, PhoneOff, Volume2, VolumeX } from "lucide-react";
import { OrbVisualizer } from "./vapi/orb-visualizer";
import type { TranscriptEntry } from "../../page";

type CallState = "idle" | "connecting" | "ringing" | "connected" | "ended" | "error";
import { createVapiAssistant } from "../../config/vapi-assistant";

interface VapiWidgetProps {
  onTranscript: (entry: Omit<TranscriptEntry, "id">) => void;
  onCallStart: () => void;
  onCallEnd: () => void;
  isCallActive: boolean;
  accessToken?: string; // Google OAuth access token for Calendar API
  className?: string;
}

export function VapiWidget({
  onTranscript,
  onCallStart,
  onCallEnd,
  isCallActive: _isCallActive,
  accessToken,
  className,
}: VapiWidgetProps) {
  const vapiRef = useRef<Vapi | null>(null);
  const [callState, setCallState] = useState<CallState>("idle");
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerMuted, setIsSpeakerMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Initialize Vapi client
  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY;

    if (!publicKey) {
      console.warn("VAPI public key not configured. Using demo mode.");
      return;
    }

    const vapi = new Vapi(publicKey);
    vapiRef.current = vapi;

    // Event handlers
    vapi.on("call-start", () => {
      setCallState("connected");
      onCallStart();
    });

    vapi.on("call-end", () => {
      setCallState("ended");
      onCallEnd();
      setTimeout(() => setCallState("idle"), 2000);
    });

    vapi.on("speech-start", () => {
      setIsSpeaking(true);
    });

    vapi.on("speech-end", () => {
      setIsSpeaking(false);
    });

    vapi.on("volume-level", (level: number) => {
      setVolumeLevel(level);
    });

    vapi.on("message", (message) => {
      if (message.type === "transcript") {
        onTranscript({
          speaker: message.role === "user" ? "user" : "agent",
          text: message.transcript,
          timestamp: new Date(),
          isComplete: message.transcriptType === "final",
        });
      }
    });

    vapi.on("error", (err) => {
      console.error("VAPI error:", JSON.stringify(err, null, 2));

      // Extract error message - handle various formats including arrays
      let errorMessage: string;
      if (typeof err === 'string') {
        errorMessage = err;
      } else if (typeof err === 'object' && err !== null) {
        const msg = err.message || err.error?.message;
        if (Array.isArray(msg)) {
          errorMessage = msg.join(', ');
        } else if (typeof msg === 'string') {
          errorMessage = msg;
        } else {
          errorMessage = JSON.stringify(err);
        }
      } else {
        errorMessage = String(err);
      }

      // Ignore Krisp WASM errors - they're non-blocking (noise cancellation just won't work)
      if (errorMessage.includes("WASM_OR_WORKER_NOT_READY") || errorMessage.includes("krisp")) {
        console.warn("Krisp noise cancellation unavailable - continuing without it");
        return;
      }

      // Ignore normal call-end events that get thrown as errors
      if (errorMessage.includes("Meeting ended") || errorMessage.includes("Meeting has ended") || errorMessage.includes("ejection")) {
        console.log("Call ended normally");
        return;
      }

      setError(errorMessage || "An error occurred");
      setCallState("error");
    });

    return () => {
      vapi.stop();
    };
  }, [onCallStart, onCallEnd, onTranscript]);

  const startCall = useCallback(async () => {
    console.log("startCall triggered, vapiRef.current:", !!vapiRef.current);
    setError(null);

    // Check if VAPI is configured
    if (!vapiRef.current) {
      console.log("No VAPI instance - entering demo mode");
      // Demo mode - simulate a call
      setCallState("connecting");
      onCallStart();

      setTimeout(() => {
        setCallState("connected");
        setIsSpeaking(true);

        // Simulate volume changes for the orb
        const volumeInterval = setInterval(() => {
          setVolumeLevel(Math.random() * 0.5 + 0.3);
        }, 100);

        // Simulate transcript entries for calendar assistant
        const demoMessages = [
          { speaker: "agent" as const, text: "Hello! I'm your AI assistant with access to your Google Calendar. What would you like to know about your schedule?" },
          { speaker: "user" as const, text: "What meetings do I have tomorrow?" },
          { speaker: "agent" as const, text: "Let me check your calendar. You have 3 meetings tomorrow: a team standup at 9am, lunch with Sarah at noon, and a project review at 3pm." },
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

        setTimeout(() => {
          setIsSpeaking(false);
          clearInterval(volumeInterval);
          setVolumeLevel(0);
        }, 1500);
      }, 1500);

      return;
    }

    setCallState("connecting");

    try {
      // Create assistant config with OAuth token (stored in metadata for webhook)
      // NOTE: assistantOverrides does NOT work with transient assistants
      const assistantConfig = createVapiAssistant(accessToken);

      // Log the assistant config for debugging
      console.log("Starting VAPI call with config:", JSON.stringify(assistantConfig, null, 2));

      // Start call with transient assistant configuration
      // Token is in metadata, webhook extracts it to call Google APIs
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await vapiRef.current.start(assistantConfig as any);
    } catch (err) {
      console.error("Failed to start VAPI call:", err);
      console.error("Error details:", JSON.stringify(err, null, 2));
      // Ensure error message is a string for React rendering
      const errorMsg = err instanceof Error
        ? err.message
        : typeof err === 'object'
          ? JSON.stringify(err)
          : String(err);
      setError(errorMsg || "Failed to start call");
      setCallState("error");
    }
  }, [accessToken, onCallStart, onTranscript]);

  const endCall = useCallback(() => {
    if (vapiRef.current) {
      vapiRef.current.stop();
      // Also set state directly as fallback in case event doesn't fire
      setCallState("ended");
      onCallEnd();
      setTimeout(() => setCallState("idle"), 2000);
    } else {
      // Demo mode
      setCallState("ended");
      onCallEnd();
      setTimeout(() => setCallState("idle"), 2000);
    }
  }, [onCallEnd]);

  const toggleMute = useCallback(() => {
    if (vapiRef.current) {
      vapiRef.current.setMuted(!isMuted);
    }
    setIsMuted(!isMuted);
  }, [isMuted]);

  const toggleSpeaker = useCallback(() => {
    setIsSpeakerMuted(!isSpeakerMuted);
    // Note: VAPI doesn't have a direct speaker mute API
    // This would need to be implemented via Web Audio API
  }, [isSpeakerMuted]);

  const isConnected = callState === "connected" || callState === "ringing";

  return (
    <div className={cn("flex flex-col items-center gap-6", className)}>
      {/* 3D Orb Visualizer */}
      <OrbVisualizer
        volumeLevel={volumeLevel}
        isActive={isConnected}
        isSpeaking={isSpeaking}
        onClick={isConnected ? endCall : startCall}
      />

      {/* Error message */}
      {error && (
        <p className="text-center text-sm text-red-500">{error}</p>
      )}

      {/* Controls */}
      <div className="flex items-center gap-4">
        {!isConnected ? (
          <Button
            onClick={startCall}
            disabled={callState === "connecting"}
            size="lg"
            className="gap-2"
          >
            <Mic className="h-5 w-5" />
            {callState === "connecting" ? "Connecting..." : "Start Conversation"}
          </Button>
        ) : (
          <>
            {/* Mute button */}
            <Button
              onClick={toggleMute}
              variant="outline"
              size="icon"
              className={cn(
                "h-12 w-12 rounded-full",
                isMuted && "bg-red-500/10 border-red-500 text-red-500"
              )}
            >
              {isMuted ? (
                <MicOff className="h-5 w-5" />
              ) : (
                <Mic className="h-5 w-5" />
              )}
            </Button>

            {/* End call button */}
            <Button
              onClick={endCall}
              variant="destructive"
              size="icon"
              className="h-14 w-14 rounded-full"
            >
              <PhoneOff className="h-6 w-6" />
            </Button>

            {/* Speaker button */}
            <Button
              onClick={toggleSpeaker}
              variant="outline"
              size="icon"
              className={cn(
                "h-12 w-12 rounded-full",
                isSpeakerMuted && "bg-red-500/10 border-red-500 text-red-500"
              )}
            >
              {isSpeakerMuted ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </Button>
          </>
        )}
      </div>

      {/* Status text */}
      <p className="text-sm text-text-secondary">
        {callState === "idle" && "Click the orb to start a voice conversation"}
        {callState === "connecting" && "Initializing voice connection..."}
        {callState === "connected" && (isSpeaking ? "AI is speaking..." : "Listening...")}
        {callState === "ended" && "Conversation ended"}
        {callState === "error" && "Connection failed. Please try again."}
      </p>
    </div>
  );
}
