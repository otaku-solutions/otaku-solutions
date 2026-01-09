"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  RotateCcw,
  Bot,
  User,
  Headphones,
  MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoWrapper } from "../demo-wrapper";
import { CircularWaveform, VoiceWaveform } from "./voice-waveform";
import {
  voiceScenarios,
  getVoiceScenario } from "@/lib/demo-data/voice-conversations";

interface VoiceDemoProps {
  className?: string;
  defaultScenario?: string;
  autoStart?: boolean;
  hideScenarioSelector?: boolean;
}

interface TranscriptEntry {
  id: string;
  speaker: "user" | "agent";
  text: string;
  timestamp: Date;
  isComplete: boolean;
}

export function VoiceDemo({
  className,
  defaultScenario = "customer-support",
  autoStart = false,
  hideScenarioSelector = false }: VoiceDemoProps) {
  // Call state
  const [callState, setCallState] = useState<"idle" | "ringing" | "connected" | "ended">("idle");
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [callDuration, setCallDuration] = useState(0);

  // Scenario state
  const [currentScenarioId, setCurrentScenarioId] = useState(defaultScenario);
  const [messageIndex, setMessageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoStart);

  // Transcript state
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [currentSpeaker, setCurrentSpeaker] = useState<"user" | "agent" | null>(null);
  const [streamingText, setStreamingText] = useState("");

  // Refs
  const transcriptRef = useRef<HTMLDivElement>(null);
  const callTimerRef = useRef<NodeJS.Timeout | null>(null);
  const messageTimerRef = useRef<NodeJS.Timeout | null>(null);
  const streamingRef = useRef<NodeJS.Timeout | null>(null);

  const currentScenario = getVoiceScenario(currentScenarioId) || voiceScenarios[0];
  const messages = currentScenario.messages;

  // Format call duration
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Auto-scroll transcript
  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTo({
        top: transcriptRef.current.scrollHeight,
        behavior: "smooth" });
    }
  }, [transcript, streamingText]);

  // Call duration timer
  useEffect(() => {
    if (callState === "connected") {
      callTimerRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (callTimerRef.current) {
        clearInterval(callTimerRef.current);
      }
    };
  }, [callState]);

  // Stream text word by word
  const streamText = useCallback(
    (fullText: string, speaker: "user" | "agent", duration: number, onComplete: () => void) => {
      const words = fullText.split(/(\s+)/);
      const wordDuration = duration / words.length;
      let currentIndex = 0;

      setCurrentSpeaker(speaker);
      setStreamingText("");

      const entryId = `entry-${Date.now()}`;

      streamingRef.current = setInterval(() => {
        if (currentIndex < words.length) {
          setStreamingText((prev) => prev + words[currentIndex]);
          currentIndex++;
        } else {
          // Streaming complete
          if (streamingRef.current) {
            clearInterval(streamingRef.current);
          }

          // Add completed entry to transcript
          setTranscript((prev) => [
            ...prev,
            {
              id: entryId,
              speaker,
              text: fullText,
              timestamp: new Date(),
              isComplete: true },
          ]);

          setStreamingText("");
          setCurrentSpeaker(null);
          onComplete();
        }
      }, wordDuration);
    },
    []
  );

  // Play conversation
  useEffect(() => {
    if (callState !== "connected" || !isPlaying || messageIndex >= messages.length) {
      if (messageIndex >= messages.length && callState === "connected") {
        // Conversation complete, end call after delay
        messageTimerRef.current = setTimeout(() => {
          handleEndCall();
        }, 2000);
      }
      return;
    }

    const currentMessage = messages[messageIndex];

    // Small pause between messages
    messageTimerRef.current = setTimeout(() => {
      streamText(currentMessage.text, currentMessage.speaker, currentMessage.duration, () => {
        // Small pause after message completes
        setTimeout(() => {
          setMessageIndex((prev) => prev + 1);
        }, 500);
      });
    }, 800);

    return () => {
      if (messageTimerRef.current) {
        clearTimeout(messageTimerRef.current);
      }
    };
  }, [callState, isPlaying, messageIndex, messages, streamText]);

  // Start call
  const handleStartCall = () => {
    setCallState("ringing");

    // Simulate ringing for 2 seconds
    setTimeout(() => {
      setCallState("connected");
      setIsPlaying(true);
    }, 2000);
  };

  // End call
  const handleEndCall = () => {
    setCallState("ended");
    setIsPlaying(false);
    setCurrentSpeaker(null);

    if (callTimerRef.current) clearInterval(callTimerRef.current);
    if (messageTimerRef.current) clearTimeout(messageTimerRef.current);
    if (streamingRef.current) clearInterval(streamingRef.current);
  };

  // Reset demo
  const handleReset = () => {
    if (callTimerRef.current) clearInterval(callTimerRef.current);
    if (messageTimerRef.current) clearTimeout(messageTimerRef.current);
    if (streamingRef.current) clearInterval(streamingRef.current);

    setCallState("idle");
    setCallDuration(0);
    setMessageIndex(0);
    setTranscript([]);
    setStreamingText("");
    setCurrentSpeaker(null);
    setIsPlaying(false);
  };

  // Change scenario
  const handleScenarioChange = (scenarioId: string) => {
    handleReset();
    setCurrentScenarioId(scenarioId);
  };

  return (
    <DemoWrapper
      title="Voice AI Agent"
      description="AI-powered voice conversations with real-time transcription"
      badge="mock"
      onReset={handleReset}
      className={className}
    >
      <div className="flex flex-col h-[700px] sm:h-[600px] bg-surface">
        {/* Scenario Selector */}
        {!hideScenarioSelector && (
          <div className="flex border-b border-border bg-surface-light shrink-0 overflow-x-auto">
            {voiceScenarios.map((scenario) => (
              <button
                key={scenario.id}
                onClick={() => handleScenarioChange(scenario.id)}
                disabled={callState !== "idle" && callState !== "ended"}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap border-b-2 -mb-px",
                  currentScenarioId === scenario.id
                    ? "border-primary text-primary bg-primary/5"
                    : "border-transparent text-text-muted hover:text-text-secondary hover:bg-surface",
                  callState !== "idle" && callState !== "ended" && "opacity-50 cursor-not-allowed"
                )}
              >
                <Headphones className="w-3.5 h-3.5" />
                {scenario.title}
              </button>
            ))}
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col sm:flex-row min-h-0">
          {/* Phone UI Panel */}
          <div className="w-full sm:w-1/2 border-b sm:border-b-0 sm:border-r border-border flex flex-col items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-surface to-surface-light shrink-0 sm:shrink">
            {/* Agent Info */}
            <div className="text-center mb-3 sm:mb-6">
              <div
                className={cn(
                  "w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center mx-auto mb-3 transition-all duration-300",
                  callState === "connected" && currentSpeaker === "agent" && "ring-4 ring-primary/30"
                )}
              >
                <Bot className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary">{currentScenario.agentName}</h3>
              <p className="text-sm text-text-muted">{currentScenario.agentRole}</p>
            </div>

            {/* Call Status */}
            <div className="text-center mb-3 sm:mb-6">
              {callState === "idle" && (
                <p className="text-text-muted text-sm">Tap call to start demo</p>
              )}
              {callState === "ringing" && (
                <div className="flex items-center gap-2 text-accent">
                  <span className="animate-pulse">Connecting...</span>
                </div>
              )}
              {callState === "connected" && (
                <div className="space-y-2">
                  <p className="text-success text-sm font-medium">Connected</p>
                  <p className="text-2xl font-mono text-text-primary">{formatDuration(callDuration)}</p>
                </div>
              )}
              {callState === "ended" && (
                <p className="text-text-muted text-sm">Call ended</p>
              )}
            </div>

            {/* Waveform Visualizer */}
            <div className="mb-4 sm:mb-8">
              <CircularWaveform
                isActive={callState === "connected" && currentSpeaker !== null}
                size="lg"
                className="scale-75 sm:scale-100"
              />
            </div>

            {/* Speaking Indicator */}
            {callState === "connected" && currentSpeaker && (
              <div className="flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                {currentSpeaker === "agent" ? (
                  <Bot className="w-4 h-4 text-primary" />
                ) : (
                  <User className="w-4 h-4 text-accent" />
                )}
                <span className="text-sm text-text-primary">
                  {currentSpeaker === "agent" ? currentScenario.agentName : "You"} speaking...
                </span>
                <VoiceWaveform isActive={true} intensity="medium" color="primary" />
              </div>
            )}

            {/* Call Controls */}
            <div className="flex items-center gap-4">
              {/* Mute Button */}
              <button
                onClick={() => setIsMuted(!isMuted)}
                disabled={callState !== "connected"}
                className={cn(
                  "w-14 h-14 rounded-full flex items-center justify-center transition-all",
                  isMuted
                    ? "bg-destructive/20 text-destructive"
                    : "bg-surface-light text-text-secondary hover:bg-surface",
                  callState !== "connected" && "opacity-50 cursor-not-allowed"
                )}
              >
                {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </button>

              {/* Call Button */}
              {callState === "idle" || callState === "ended" ? (
                <button
                  onClick={handleStartCall}
                  className="w-16 h-16 rounded-full bg-success text-white flex items-center justify-center hover:bg-success/90 transition-all shadow-lg shadow-success/30"
                >
                  <Phone className="w-7 h-7" />
                </button>
              ) : (
                <button
                  onClick={handleEndCall}
                  className="w-16 h-16 rounded-full bg-destructive text-white flex items-center justify-center hover:bg-destructive/90 transition-all shadow-lg shadow-destructive/30"
                >
                  <PhoneOff className="w-7 h-7" />
                </button>
              )}

              {/* Speaker Button */}
              <button
                onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                disabled={callState !== "connected"}
                className={cn(
                  "w-14 h-14 rounded-full flex items-center justify-center transition-all",
                  !isSpeakerOn
                    ? "bg-destructive/20 text-destructive"
                    : "bg-surface-light text-text-secondary hover:bg-surface",
                  callState !== "connected" && "opacity-50 cursor-not-allowed"
                )}
              >
                {isSpeakerOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Transcript Panel */}
          <div className="w-full sm:w-1/2 flex flex-col min-h-0 flex-1">
            {/* Transcript Header */}
            <div className="px-4 py-3 border-b border-border bg-surface-light shrink-0">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-text-muted" />
                <h4 className="text-sm font-medium text-text-primary">Live Transcript</h4>
              </div>
            </div>

            {/* Transcript Messages */}
            <div ref={transcriptRef} className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
              {transcript.map((entry) => (
                <TranscriptMessage
                  key={entry.id}
                  entry={entry}
                  agentName={currentScenario.agentName}
                />
              ))}

              {/* Currently streaming message */}
              {currentSpeaker && streamingText && (
                <TranscriptMessage
                  entry={{
                    id: "streaming",
                    speaker: currentSpeaker,
                    text: streamingText,
                    timestamp: new Date(),
                    isComplete: false }}
                  agentName={currentScenario.agentName}
                  isStreaming
                />
              )}

              {/* Empty state */}
              {transcript.length === 0 && !streamingText && callState === "idle" && (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <Headphones className="w-12 h-12 text-text-muted/30 mb-3" />
                  <p className="text-text-muted text-sm">Start a call to see the transcript</p>
                </div>
              )}

              {/* Ringing state */}
              {callState === "ringing" && (
                <div className="flex items-center justify-center h-full">
                  <div className="flex items-center gap-2 text-accent">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-sm">Connecting to agent...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            <div className="px-4 py-2 border-t border-border bg-surface-light shrink-0">
              <div className="flex items-center justify-between text-[10px] text-text-muted mb-1">
                <span>
                  {messageIndex >= messages.length && callState === "ended"
                    ? "Demo complete"
                    : `Message ${Math.min(messageIndex + 1, messages.length)} of ${messages.length}`}
                </span>
                {callState === "ended" && (
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1 px-2 py-1 rounded-md bg-primary/10 text-primary text-[10px] font-medium hover:bg-primary/20 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Restart
                  </button>
                )}
              </div>
              <div className="w-full h-1 bg-surface rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{
                    width: `${(messageIndex / messages.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DemoWrapper>
  );
}

// Transcript message component
function TranscriptMessage({
  entry,
  agentName,
  isStreaming = false }: {
  entry: TranscriptEntry;
  agentName: string;
  isStreaming?: boolean;
}) {
  const isAgent = entry.speaker === "agent";

  return (
    <div
      className={cn(
        "flex gap-3 animate-fade-in",
        !isAgent && "flex-row-reverse"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
          isAgent
            ? "bg-primary/20 border border-primary/30"
            : "bg-accent/20 border border-accent/30"
        )}
      >
        {isAgent ? (
          <Bot className="w-4 h-4 text-primary" />
        ) : (
          <User className="w-4 h-4 text-accent" />
        )}
      </div>

      {/* Message Bubble */}
      <div
        className={cn(
          "max-w-[85%] rounded-xl px-3 py-2",
          isAgent
            ? "bg-surface-light border border-border rounded-tl-sm"
            : "bg-accent/10 border border-accent/20 rounded-tr-sm"
        )}
      >
        {/* Speaker Label */}
        <div className="flex items-center gap-2 mb-1">
          <span
            className={cn(
              "text-xs font-medium",
              isAgent ? "text-primary" : "text-accent"
            )}
          >
            {isAgent ? agentName : "You"}
          </span>
        </div>

        {/* Message Text */}
        <p className="text-sm text-text-primary leading-relaxed">
          {entry.text}
          {isStreaming && (
            <span className="inline-block w-0.5 h-4 ml-0.5 bg-current animate-pulse" />
          )}
        </p>

        {/* Timestamp */}
        {!isStreaming && (
          <p className="text-[10px] text-text-muted mt-1">
            {entry.timestamp.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit" })}
          </p>
        )}
      </div>
    </div>
  );
}
