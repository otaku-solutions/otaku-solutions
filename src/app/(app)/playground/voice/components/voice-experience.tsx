"use client";

import { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import anime from "animejs";
import { VoiceProviderSelector } from "./voice-provider-selector";
import { InteractionModeToggle } from "./interaction-mode-toggle";
import { VoiceInterfaceArea } from "./voice-interface-area";
import { PhoneCallForm } from "./phone-call-form";
import { TranscriptDisplay } from "./shared/transcript-display";
import { SessionExpired } from "@/app/(app)/playground/components/session-expired";

export type VoiceProvider = "vapi" | "livekit";
export type InteractionMode = "web" | "phone";

export interface TranscriptEntry {
  id: string;
  speaker: "user" | "agent";
  text: string;
  timestamp: Date;
  isComplete: boolean;
}

interface VoiceExperienceProps {
  isExpired?: boolean;
  onNewSession?: () => void;
  className?: string;
}

export function VoiceExperience({
  isExpired = false,
  onNewSession,
  className,
}: VoiceExperienceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { data: session } = useSession();
  const [provider, setProvider] = useState<VoiceProvider>("vapi");
  const [mode, setMode] = useState<InteractionMode>("web");
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [isCallActive, setIsCallActive] = useState(false);

  // Get Google OAuth access token from session for Calendar API
  const accessToken = session?.accessToken;

  useEffect(() => {
    if (!containerRef.current) return;

    anime({
      targets: containerRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [10, 0],
      delay: anime.stagger(50),
      duration: 300,
      easing: "easeOutCubic",
    });
  }, []);

  const handleTranscript = (entry: Omit<TranscriptEntry, "id">) => {
    setTranscript((prev) => [
      ...prev,
      { ...entry, id: `transcript-${Date.now()}` },
    ]);
  };

  const handleCallStart = () => {
    setIsCallActive(true);
    setTranscript([]);
  };

  const handleCallEnd = () => {
    setIsCallActive(false);
  };

  const handleProviderChange = (newProvider: VoiceProvider) => {
    if (isCallActive) return;
    setProvider(newProvider);
    setTranscript([]);
  };

  const handleModeChange = (newMode: InteractionMode) => {
    if (isCallActive) return;
    setMode(newMode);
    setTranscript([]);
  };

  const handleNewSession = () => {
    setTranscript([]);
    setIsCallActive(false);
    onNewSession?.();
  };

  return (
    <div ref={containerRef} className={className}>
      {/* Session Expired Modal */}
      <SessionExpired isOpen={isExpired} onStartNew={handleNewSession} />

      <div className="px-6 py-8">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Title */}
          <div className="animate-item text-center">
            <h1 className="text-2xl font-bold text-text-primary">
              Voice AI Demo
            </h1>
            <p className="mt-2 text-text-secondary text-sm">
              Experience voice AI from leading providers
            </p>
          </div>

          {/* Provider Selector */}
          <div className="animate-item flex justify-center">
            <VoiceProviderSelector
              selected={provider}
              onSelect={handleProviderChange}
              disabled={isCallActive || isExpired}
            />
          </div>

          {/* Interaction Mode Toggle */}
          <div className="animate-item flex justify-center">
            <InteractionModeToggle
              selected={mode}
              onSelect={handleModeChange}
              disabled={isCallActive || isExpired}
            />
          </div>

          {/* Voice Interface */}
          <div className="animate-item rounded-xl border border-border bg-surface p-8">
            {mode === "web" ? (
              <VoiceInterfaceArea
                provider={provider}
                onTranscript={handleTranscript}
                onCallStart={handleCallStart}
                onCallEnd={handleCallEnd}
                isCallActive={isCallActive}
                accessToken={accessToken}
              />
            ) : (
              <PhoneCallForm
                provider={provider}
                onCallStart={handleCallStart}
                onCallEnd={handleCallEnd}
                isCallActive={isCallActive}
              />
            )}
          </div>

          {/* Transcript Display */}
          {transcript.length > 0 && (
            <div className="animate-item">
              <TranscriptDisplay entries={transcript} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default VoiceExperience;
