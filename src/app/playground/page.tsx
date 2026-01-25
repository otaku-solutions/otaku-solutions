"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import anime from "animejs";
import dynamic from "next/dynamic";
import { Navigation } from "@/components/navigation";
import { PlaygroundContainer } from "./components/playground-container";
import { PlaygroundErrorBoundary } from "./components/error-boundary";
import { ChatSidebar } from "./components/v2/chat-sidebar";
import { ExperienceSelector } from "./components/experience-selector";
import { UnifiedHeader } from "./components/unified-header";
import { useSessionTimer } from "@/hooks/useSessionTimer";
import { useIsMobile } from "@/hooks/use-mobile";

// Import Voice components dynamically to reduce initial bundle
const VoiceExperience = dynamic(
  () =>
    import("./voice/components/voice-experience").then(
      (mod) => mod.VoiceExperience
    ),
  { ssr: false }
);

type ExperienceType = "chat" | "voice";

export default function PlaygroundPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Experience selection state
  const [selectedExperience, setSelectedExperience] =
    useState<ExperienceType | null>(null);

  // Sidebar state (for chat)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);
  const [userId] = useState("default-user");

  // Session timer - NOT auto-started, starts when experience is selected
  const timer = useSessionTimer({
    duration: 900, // 15 minutes
    warningThreshold: 120, // 2 minutes
    urgentThreshold: 30, // 30 seconds
    autoStart: false, // KEY: Timer starts manually on experience selection
  });

  // Entrance animation for selector
  useEffect(() => {
    if (!pageRef.current || selectedExperience) return;

    anime({
      targets: pageRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(100),
      duration: 600,
      easing: "easeOutQuart",
    });
  }, [selectedExperience]);

  // Handle experience selection
  const handleSelectExperience = useCallback(
    (type: ExperienceType) => {
      setSelectedExperience(type);
      timer.start(); // Start timer on selection
    },
    [timer]
  );

  // Handle mode change (switching between chat/voice)
  const handleModeChange = useCallback((mode: ExperienceType) => {
    setSelectedExperience(mode);
    // Timer continues running - no reset when switching modes
  }, []);

  // Handle back to selection
  const handleBackToSelection = useCallback(() => {
    setSelectedExperience(null);
    timer.reset();
    timer.pause(); // Stop timer when going back
  }, [timer]);

  // Handle new session (from expired modal)
  const handleNewSession = useCallback(() => {
    timer.reset();
    timer.start();
  }, [timer]);

  // Chat-specific handlers
  const handleConversationSelect = useCallback(
    (conversationId: string) => {
      setActiveConversationId(conversationId);
      if (isMobile) setIsSidebarOpen(false);
    },
    [isMobile]
  );

  const handleNewChat = useCallback(() => {
    setActiveConversationId(null);
    if (isMobile) setIsSidebarOpen(false);
  }, [isMobile]);

  const handleConversationCreated = useCallback((conversationId: string) => {
    setActiveConversationId(conversationId);
  }, []);

  return (
    <div ref={pageRef} className="flex h-screen flex-col bg-background">
      <Navigation />

      <PlaygroundErrorBoundary>
        {/* Experience Selector (Landing Page) */}
          {!selectedExperience && (
            <main className="flex-1 pt-16 overflow-auto">
              <ExperienceSelector
                onSelectExperience={handleSelectExperience}
              />
            </main>
          )}

          {/* Active Experience */}
          {selectedExperience && (
            <div className="flex flex-1 flex-col pt-16">
              {/* Unified Header with Mode Toggle + Timer */}
              <UnifiedHeader
                currentMode={selectedExperience}
                onModeChange={handleModeChange}
                onBackToSelection={handleBackToSelection}
                formattedTime={timer.formattedTime}
                timerState={timer.timerState}
                progress={timer.progress}
                isExpired={timer.isExpired}
              />

              {/* Experience Content */}
              <div className="flex flex-1 overflow-hidden">
                {/* Chat Experience */}
                {selectedExperience === "chat" && (
                  <>
                    <ChatSidebar
                      userId={userId}
                      activeConversationId={activeConversationId || undefined}
                      onConversationSelect={handleConversationSelect}
                      onNewChat={handleNewChat}
                      isMobile={isMobile}
                      isOpen={isSidebarOpen}
                      onOpenChange={setIsSidebarOpen}
                    />
                    <main className="flex-1 overflow-hidden">
                      <PlaygroundContainer
                        userId={userId}
                        activeConversationId={activeConversationId}
                        onConversationCreated={handleConversationCreated}
                        isExpired={timer.isExpired}
                        isTimerRunning={timer.isRunning}
                        onNewSession={handleNewSession}
                      />
                    </main>
                  </>
                )}

                {/* Voice Experience */}
                {selectedExperience === "voice" && (
                  <main className="flex-1 overflow-auto">
                    <VoiceExperience
                      isExpired={timer.isExpired}
                      onNewSession={handleNewSession}
                    />
                  </main>
                )}
              </div>
            </div>
          )}
      </PlaygroundErrorBoundary>
    </div>
  );
}
