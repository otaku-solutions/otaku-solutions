"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type ViewMode = "educate" | "consult" | "build";

interface ModeContextType {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

const STORAGE_KEY = "otaku-view-mode";
const DEFAULT_MODE: ViewMode = "educate";

interface ModeProviderProps {
  children: ReactNode;
}

export function ModeProvider({ children }: ModeProviderProps) {
  const [mode, setModeState] = useState<ViewMode>(DEFAULT_MODE);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && ["educate", "consult", "build"].includes(stored)) {
      setModeState(stored as ViewMode);
    }
    setIsInitialized(true);
  }, []);

  // Keyboard shortcuts: Shift+E/C/B for mode switching
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore if typing in an input field
      const target = event.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) {
        return;
      }

      if (event.shiftKey && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const key = event.key.toLowerCase();
        if (key === "e") {
          event.preventDefault();
          setMode("educate");
        } else if (key === "c") {
          event.preventDefault();
          setMode("consult");
        } else if (key === "b") {
          event.preventDefault();
          setMode("build");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Update localStorage when mode changes
  const setMode = (newMode: ViewMode) => {
    setModeState(newMode);
    localStorage.setItem(STORAGE_KEY, newMode);
  };

  // Don't render children until we've checked localStorage
  // This prevents flash of default mode
  if (!isInitialized) {
    return null;
  }

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (context === undefined) {
    throw new Error("useMode must be used within a ModeProvider");
  }
  return context;
}
