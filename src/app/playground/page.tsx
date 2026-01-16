"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import anime from "animejs";
import { Navigation } from "@/components/navigation";
import { PlaygroundContainer } from "./components/playground-container";
import { AuthGuard } from "./components/auth-guard";
import { PlaygroundErrorBoundary } from "./components/error-boundary";
import { ChatSidebar } from "./components/v2/chat-sidebar";
import { useIsMobile } from "@/hooks/use-mobile";

export default function PlaygroundPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Sidebar state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [userId] = useState("default-user"); // TODO: Get from auth context

  useEffect(() => {
    if (!pageRef.current) return;

    anime({
      targets: pageRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(100),
      duration: 600,
      easing: "easeOutQuart",
    });
  }, []);

  // Handle conversation selection from sidebar
  const handleConversationSelect = useCallback((conversationId: string) => {
    setActiveConversationId(conversationId);
    // Close sidebar on mobile after selection
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  }, [isMobile]);

  // Handle new chat creation
  const handleNewChat = useCallback(() => {
    setActiveConversationId(null);
    // Close sidebar on mobile after action
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  }, [isMobile]);

  // Handle conversation created from PlaygroundContainer
  const handleConversationCreated = useCallback((conversationId: string) => {
    setActiveConversationId(conversationId);
  }, []);

  return (
    <div ref={pageRef} className="flex h-screen flex-col bg-background">
      <Navigation />

      {/* Full-Screen Playground with sidebar */}
      <div className="flex flex-1 pt-8">
        {/* Conversation Sidebar */}
        <ChatSidebar
          userId={userId}
          activeConversationId={activeConversationId || undefined}
          onConversationSelect={handleConversationSelect}
          onNewChat={handleNewChat}
          isMobile={isMobile}
          isOpen={isSidebarOpen}
          onOpenChange={setIsSidebarOpen}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden">
          <PlaygroundErrorBoundary>
            <AuthGuard>
              <PlaygroundContainer
                userId={userId}
                activeConversationId={activeConversationId}
                onConversationCreated={handleConversationCreated}
              />
            </AuthGuard>
          </PlaygroundErrorBoundary>
        </main>
      </div>
    </div>
  );
}
