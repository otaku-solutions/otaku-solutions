"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  useLocalParticipant,
  useRoomContext,
  useConnectionState,
  useDataChannel,
} from "@livekit/components-react";
import { ConnectionState } from "livekit-client";

// Transcript message type for chat display
export interface TranscriptMessage {
  id: string;
  role: "user" | "agent";
  text: string;
  timestamp: Date;
  isFinal: boolean;
}

// Simplified context - agent state is now handled by useVoiceAssistant hook
interface SessionContextValue {
  // Connection state
  isConnected: boolean;

  // Messages
  messages: TranscriptMessage[];
  addMessage: (message: Omit<TranscriptMessage, "id">) => void;
  clearMessages: () => void;

  // Audio controls
  isMuted: boolean;
  toggleMute: () => void;

  // Session control
  disconnect: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function useSessionContext() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSessionContext must be used within a SessionProvider");
  }
  return context;
}

interface SessionProviderProps {
  children: ReactNode;
}

function SessionProviderInner({ children }: SessionProviderProps) {
  const room = useRoomContext();
  const connectionState = useConnectionState();
  const { localParticipant } = useLocalParticipant();

  const [messages, setMessages] = useState<TranscriptMessage[]>([]);

  const isConnected = connectionState === ConnectionState.Connected;
  const isMuted = !localParticipant?.isMicrophoneEnabled;

  const addMessage = useCallback(
    (message: Omit<TranscriptMessage, "id">) => {
      setMessages((prev) => [
        ...prev,
        { ...message, id: `msg-${Date.now()}-${Math.random()}` },
      ]);
    },
    []
  );

  // Handle data channel messages for transcripts
  useDataChannel("lk-chat-topic", (msg) => {
    try {
      const data = JSON.parse(new TextDecoder().decode(msg.payload));
      if (data.type === "transcript") {
        addMessage({
          role: data.participant === "agent" ? "agent" : "user",
          text: data.text,
          timestamp: new Date(),
          isFinal: data.isFinal ?? true,
        });
      }
    } catch {
      // Ignore malformed messages
    }
  });

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  const toggleMute = useCallback(() => {
    localParticipant?.setMicrophoneEnabled(isMuted);
  }, [localParticipant, isMuted]);

  const disconnect = useCallback(() => {
    room?.disconnect();
    clearMessages();
  }, [room, clearMessages]);

  const value = useMemo<SessionContextValue>(
    () => ({
      isConnected,
      messages,
      addMessage,
      clearMessages,
      isMuted,
      toggleMute,
      disconnect,
    }),
    [
      isConnected,
      messages,
      addMessage,
      clearMessages,
      isMuted,
      toggleMute,
      disconnect,
    ]
  );

  return (
    <SessionContext.Provider value={value}>
      {children}
      <RoomAudioRenderer />
    </SessionContext.Provider>
  );
}

interface AgentSessionProviderProps {
  token: string;
  serverUrl: string;
  children: ReactNode;
  onConnected?: () => void;
  onDisconnected?: () => void;
  onError?: (error: Error) => void;
}

export function AgentSessionProvider({
  token,
  serverUrl,
  children,
  onConnected,
  onDisconnected,
  onError,
}: AgentSessionProviderProps) {
  return (
    <LiveKitRoom
      token={token}
      serverUrl={serverUrl}
      connect={true}
      audio={true}
      video={false}
      onConnected={onConnected}
      onDisconnected={onDisconnected}
      onError={onError}
    >
      <SessionProviderInner>{children}</SessionProviderInner>
    </LiveKitRoom>
  );
}
