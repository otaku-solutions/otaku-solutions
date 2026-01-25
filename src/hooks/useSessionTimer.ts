"use client";

import { useState, useEffect, useCallback, useRef } from "react";

export type TimerState = "normal" | "warning" | "urgent";

interface UseSessionTimerOptions {
  /** Duration in seconds (default: 900 = 15 minutes) */
  duration?: number;
  /** Warning threshold in seconds (default: 120 = 2 minutes) */
  warningThreshold?: number;
  /** Urgent threshold in seconds (default: 30) */
  urgentThreshold?: number;
  /** Callback when timer expires */
  onExpire?: () => void;
  /** Auto start the timer (default: true) */
  autoStart?: boolean;
}

interface UseSessionTimerReturn {
  /** Remaining time in seconds */
  timeRemaining: number;
  /** Formatted time string (MM:SS) */
  formattedTime: string;
  /** Current timer state for styling */
  timerState: TimerState;
  /** Whether the timer is running */
  isRunning: boolean;
  /** Whether the session has expired */
  isExpired: boolean;
  /** Progress percentage (0-100) */
  progress: number;
  /** Start the timer */
  start: () => void;
  /** Pause the timer */
  pause: () => void;
  /** Reset the timer to initial duration */
  reset: () => void;
  /** Add time to the timer (in seconds) */
  addTime: (seconds: number) => void;
  /** Set time remaining directly (in seconds) - used when resuming session */
  setTimeRemaining: (seconds: number) => void;
}

export function useSessionTimer(
  options: UseSessionTimerOptions = {}
): UseSessionTimerReturn {
  const {
    duration = 900, // 15 minutes
    warningThreshold = 120, // 2 minutes
    urgentThreshold = 30, // 30 seconds
    onExpire,
    autoStart = true,
  } = options;

  const [timeRemaining, setTimeRemainingState] = useState(duration);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [isExpired, setIsExpired] = useState(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const onExpireRef = useRef(onExpire);

  // Update the ref when onExpire changes
  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  // Calculate timer state based on remaining time
  const timerState: TimerState =
    timeRemaining <= urgentThreshold
      ? "urgent"
      : timeRemaining <= warningThreshold
      ? "warning"
      : "normal";

  // Format time as MM:SS
  const formattedTime = formatTime(timeRemaining);

  // Calculate progress percentage
  const progress = Math.max(0, Math.min(100, (timeRemaining / duration) * 100));

  // Clear interval helper
  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Start the timer
  const start = useCallback(() => {
    if (isExpired) return;
    setIsRunning(true);
  }, [isExpired]);

  // Pause the timer
  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  // Reset the timer
  const reset = useCallback(() => {
    clearTimer();
    setTimeRemainingState(duration);
    setIsExpired(false);
    setIsRunning(autoStart);
  }, [duration, autoStart, clearTimer]);

  // Add time to the timer
  const addTime = useCallback((seconds: number) => {
    setTimeRemainingState((prev) => Math.max(0, prev + seconds));
    if (isExpired && seconds > 0) {
      setIsExpired(false);
    }
  }, [isExpired]);

  // Set time remaining directly (for resuming sessions)
  const setTimeRemainingValue = useCallback((seconds: number) => {
    const clamped = Math.max(0, seconds);
    setTimeRemainingState(clamped);
    if (clamped > 0 && isExpired) {
      setIsExpired(false);
      setIsRunning(true);
    } else if (clamped === 0) {
      setIsExpired(true);
      setIsRunning(false);
    }
  }, [isExpired]);

  // Timer countdown effect
  useEffect(() => {
    if (!isRunning || isExpired) {
      clearTimer();
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeRemainingState((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setIsExpired(true);
          onExpireRef.current?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return clearTimer;
  }, [isRunning, isExpired, clearTimer]);

  // Cleanup on unmount
  useEffect(() => {
    return clearTimer;
  }, [clearTimer]);

  return {
    timeRemaining,
    formattedTime,
    timerState,
    isRunning,
    isExpired,
    progress,
    start,
    pause,
    reset,
    addTime,
    setTimeRemaining: setTimeRemainingValue,
  };
}

// Helper function to format seconds as MM:SS
function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export default useSessionTimer;
