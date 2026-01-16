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
