"use client";

import { cn } from "@/lib/utils";

interface VoiceWaveformProps {
  isActive: boolean;
  intensity?: "low" | "medium" | "high";
  color?: "primary" | "accent" | "white";
  className?: string;
}

export function VoiceWaveform({
  isActive,
  intensity = "medium",
  color = "primary",
  className }: VoiceWaveformProps) {
  const barsCount = 5;

  const intensityMap = {
    low: { min: 0.2, max: 0.5 },
    medium: { min: 0.3, max: 0.8 },
    high: { min: 0.5, max: 1 } };

  const colorMap = {
    primary: "bg-primary",
    accent: "bg-accent",
    white: "bg-white" };

  return (
    <div className={cn("flex items-center justify-center gap-1", className)}>
      {Array.from({ length: barsCount }).map((_, i) => {
        const { min, max } = intensityMap[intensity];
        const baseDelay = i * 0.1;
        const _randomHeight = isActive ? `${Math.random() * (max - min) + min}` : "0.15";

        return (
          <div
            key={i}
            className={cn(
              "w-1 rounded-full transition-all",
              colorMap[color],
              isActive ? "animate-voice-wave" : "opacity-40"
            )}
            style={{
              height: isActive ? "24px" : "6px",
              animationDelay: `${baseDelay}s`,
              animationDuration: `${0.4 + Math.random() * 0.3}s` }}
          />
        );
      })}
    </div>
  );
}

// Circular waveform for phone UI
export function CircularWaveform({
  isActive,
  size = "lg",
  className }: {
  isActive: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeMap = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32" };

  const ringSizeMap = {
    sm: [20, 28, 36],
    md: [30, 42, 54],
    lg: [40, 56, 72] };

  const rings = ringSizeMap[size];

  return (
    <div className={cn("relative flex items-center justify-center", sizeMap[size], className)}>
      {/* Animated rings */}
      {rings.map((ringSize, i) => (
        <div
          key={i}
          className={cn(
            "absolute rounded-full border-2 border-primary/30 transition-all duration-300",
            isActive && "animate-pulse-ring"
          )}
          style={{
            width: `${ringSize}px`,
            height: `${ringSize}px`,
            animationDelay: `${i * 0.2}s`,
            opacity: isActive ? 1 - i * 0.2 : 0.3 }}
        />
      ))}

      {/* Center dot */}
      <div
        className={cn(
          "w-3 h-3 rounded-full bg-primary transition-all duration-300",
          isActive && "scale-110 shadow-lg shadow-primary/50"
        )}
      />
    </div>
  );
}

// Audio bars visualizer (more detailed)
export function AudioBarsVisualizer({
  isActive,
  barsCount = 20,
  className }: {
  isActive: boolean;
  barsCount?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-end justify-center gap-0.5 h-12", className)}>
      {Array.from({ length: barsCount }).map((_, i) => {
        const centerIndex = barsCount / 2;
        const distanceFromCenter = Math.abs(i - centerIndex);
        const maxHeight = 48 - distanceFromCenter * 3;

        return (
          <div
            key={i}
            className={cn(
              "w-1 rounded-full transition-all duration-100",
              isActive ? "bg-primary" : "bg-primary/30"
            )}
            style={{
              height: isActive
                ? `${Math.random() * maxHeight + 4}px`
                : "4px",
              animationDelay: `${i * 0.05}s` }}
          />
        );
      })}
    </div>
  );
}
