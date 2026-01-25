"use client";

import { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import anime from "animejs";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { VoiceProviderSelector } from "./components/voice-provider-selector";
import { InteractionModeToggle } from "./components/interaction-mode-toggle";
import { VoiceInterfaceArea } from "./components/voice-interface-area";
import { PhoneCallForm } from "./components/phone-call-form";
import { TranscriptDisplay } from "./components/shared/transcript-display";

export type VoiceProvider = "vapi" | "livekit";
export type InteractionMode = "web" | "phone";

export interface TranscriptEntry {
  id: string;
  speaker: "user" | "agent";
  text: string;
  timestamp: Date;
  isComplete: boolean;
}

export default function VoiceDemoPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const { data: session, update: updateSession } = useSession();
  const [provider, setProvider] = useState<VoiceProvider>("vapi");
  const [mode, setMode] = useState<InteractionMode>("web");
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [isCallActive, setIsCallActive] = useState(false);

  // Get Google OAuth access token from session for Calendar API
  const accessToken = session?.accessToken;

  // Force session refresh on mount to ensure fresh tokens
  useEffect(() => {
    updateSession();
  }, [updateSession]);

  useEffect(() => {
    if (!pageRef.current) return;

    anime({
      targets: pageRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [10, 0],
      delay: anime.stagger(50),
      duration: 300,
      easing: "easeOutCubic",
    });
  }, []);

  const handleTranscript = (entry: Omit<TranscriptEntry, "id">) => {
    setTranscript((prev) => {
      // Find if there's an incomplete entry from the same speaker
      const lastEntry = prev[prev.length - 1];

      // Merge partial transcripts: update existing incomplete entry instead of creating new bubbles
      if (
        lastEntry &&
        !lastEntry.isComplete &&
        lastEntry.speaker === entry.speaker
      ) {
        return [
          ...prev.slice(0, -1),
          { ...lastEntry, text: entry.text, isComplete: entry.isComplete },
        ];
      }

      // Add new entry
      return [
        ...prev,
        { ...entry, id: `transcript-${Date.now()}` },
      ];
    });
  };

  const handleCallStart = () => {
    setIsCallActive(true);
    setTranscript([]);
  };

  const handleCallEnd = () => {
    setIsCallActive(false);
  };

  const handleProviderChange = (newProvider: VoiceProvider) => {
    if (isCallActive) return; // Prevent switching during active call
    setProvider(newProvider);
    setTranscript([]);
  };

  const handleModeChange = (newMode: InteractionMode) => {
    if (isCallActive) return; // Prevent switching during active call
    setMode(newMode);
    setTranscript([]);
  };

  return (
    <div ref={pageRef} className="flex min-h-screen flex-col bg-background">
        <Navigation />

        {/* Header */}
        <header className="border-b border-border px-6 py-4 pt-20">
          <div className="mx-auto max-w-4xl">
            <Link
              href="/playground"
              className="animate-item inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Playground
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-6 py-8">
          <div className="mx-auto max-w-4xl space-y-8">
            {/* Title */}
            <div className="animate-item text-center">
              <h1 className="text-3xl font-bold text-text-primary">
                Voice AI Demo
              </h1>
              <p className="mt-2 text-text-secondary">
                Experience voice AI from leading providers
              </p>
            </div>

            {/* Provider Selector */}
            <div className="animate-item flex justify-center">
              <VoiceProviderSelector
                selected={provider}
                onSelect={handleProviderChange}
                disabled={isCallActive}
              />
            </div>

            {/* Interaction Mode Toggle */}
            <div className="animate-item flex justify-center">
              <InteractionModeToggle
                selected={mode}
                onSelect={handleModeChange}
                disabled={isCallActive}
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
        </main>
    </div>
  );
}
