"use client";

import { cn } from "@/lib/utils";
import {
  VoiceWaveform,
  CircularWaveform,
  AudioBarsVisualizer,
} from "@/components/demos/voice/voice-waveform";

type VisualizerVariant = "waveform" | "circular" | "bars";

interface AudioVisualizerProps {
  isActive: boolean;
  variant?: VisualizerVariant;
  intensity?: "low" | "medium" | "high";
  color?: "primary" | "accent" | "white";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function AudioVisualizer({
  isActive,
  variant = "circular",
  intensity = "medium",
  color = "primary",
  size = "lg",
  className,
}: AudioVisualizerProps) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      {variant === "waveform" && (
        <VoiceWaveform
          isActive={isActive}
          intensity={intensity}
          color={color}
        />
      )}
      {variant === "circular" && (
        <CircularWaveform isActive={isActive} size={size} />
      )}
      {variant === "bars" && (
        <AudioBarsVisualizer isActive={isActive} barsCount={20} />
      )}
    </div>
  );
}
