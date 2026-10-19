"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Toggle } from "@/components/ui/toggle";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  ScreenShare,
  ScreenShareOff,
  Loader2,
} from "lucide-react";
import { Track } from "livekit-client";

type TrackSource = "camera" | "microphone" | "screen_share";
type ToggleVariant = "default" | "outline" | "livekit";

interface TrackToggleProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Toggle>, "variant"> {
  source: TrackSource;
  pending?: boolean;
  showIcon?: boolean;
  variant?: ToggleVariant;
}

function getSourceIcon(
  source: TrackSource,
  enabled: boolean,
  pending: boolean
) {
  if (pending) {
    return <Loader2 className="h-5 w-5 animate-spin" />;
  }

  switch (source) {
    case "microphone":
      return enabled ? (
        <Mic className="h-5 w-5" />
      ) : (
        <MicOff className="h-5 w-5" />
      );
    case "camera":
      return enabled ? (
        <Video className="h-5 w-5" />
      ) : (
        <VideoOff className="h-5 w-5" />
      );
    case "screen_share":
      return enabled ? (
        <ScreenShare className="h-5 w-5" />
      ) : (
        <ScreenShareOff className="h-5 w-5" />
      );
  }
}

function getSourceLabel(source: TrackSource): string {
  switch (source) {
    case "microphone":
      return "Microphone";
    case "camera":
      return "Camera";
    case "screen_share":
      return "Screen Share";
  }
}

export function getTrackSourceFromName(source: TrackSource): Track.Source {
  switch (source) {
    case "microphone":
      return Track.Source.Microphone;
    case "camera":
      return Track.Source.Camera;
    case "screen_share":
      return Track.Source.ScreenShare;
  }
}

const variantStyles: Record<ToggleVariant, string> = {
  default:
    "transition-colors data-[state=on]:bg-transparent data-[state=off]:bg-destructive/20 data-[state=off]:text-destructive hover:bg-secondary",
  outline:
    "transition-colors data-[state=on]:bg-transparent border border-border data-[state=off]:bg-destructive/20 data-[state=off]:text-destructive",
  livekit:
    "transition-colors data-[state=on]:bg-transparent rounded-full h-10 w-10 data-[state=off]:bg-red-500/20 data-[state=off]:text-red-500 hover:bg-secondary",
};

export const TrackToggle = forwardRef<HTMLButtonElement, TrackToggleProps>(
  (
    {
      source,
      pending = false,
      showIcon = true,
      variant = "default",
      className,
      pressed,
      onPressedChange,
      ...props
    },
    ref
  ) => {
    const enabled = pressed ?? false;
    const label = getSourceLabel(source);

    return (
      <Toggle
        ref={ref}
        pressed={enabled}
        onPressedChange={onPressedChange}
        aria-label={`${enabled ? "Disable" : "Enable"} ${label}`}
        className={cn(variantStyles[variant], className)}
        {...props}
      >
        {showIcon && getSourceIcon(source, enabled, pending)}
      </Toggle>
    );
  }
);

TrackToggle.displayName = "TrackToggle";
