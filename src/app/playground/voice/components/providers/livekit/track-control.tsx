"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  ChevronDown,
  Loader2,
  Check,
} from "lucide-react";
import {
  useMediaDeviceSelect,
  useLocalParticipant,
} from "@livekit/components-react";

type TrackSource = "microphone" | "camera";

interface TrackControlProps {
  source: TrackSource;
  variant?: "default" | "livekit";
  className?: string;
}

function getIcon(source: TrackSource, enabled: boolean, pending: boolean) {
  if (pending) {
    return <Loader2 className="h-5 w-5 animate-spin" />;
  }

  if (source === "microphone") {
    return enabled ? (
      <Mic className="h-5 w-5" />
    ) : (
      <MicOff className="h-5 w-5" />
    );
  }

  return enabled ? (
    <Video className="h-5 w-5" />
  ) : (
    <VideoOff className="h-5 w-5" />
  );
}

export function TrackControl({
  source,
  variant = "livekit",
  className,
}: TrackControlProps) {
  const [pending, setPending] = useState(false);
  const { localParticipant } = useLocalParticipant();

  const kind = source === "microphone" ? "audioinput" : "videoinput";
  const { devices, activeDeviceId, setActiveMediaDevice } =
    useMediaDeviceSelect({ kind });

  const isEnabled =
    source === "microphone"
      ? localParticipant?.isMicrophoneEnabled
      : localParticipant?.isCameraEnabled;

  const handleToggle = async () => {
    if (!localParticipant) return;

    setPending(true);
    try {
      if (source === "microphone") {
        await localParticipant.setMicrophoneEnabled(!isEnabled);
      } else {
        await localParticipant.setCameraEnabled(!isEnabled);
      }
    } finally {
      setPending(false);
    }
  };

  const handleDeviceSelect = async (deviceId: string) => {
    setPending(true);
    try {
      await setActiveMediaDevice(deviceId);
    } finally {
      setPending(false);
    }
  };

  const isLiveKit = variant === "livekit";

  return (
    <div
      className={cn(
        "flex items-center",
        isLiveKit && "rounded-full bg-[#2a2a2a]",
        className
      )}
    >
      {/* Main toggle button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={handleToggle}
        disabled={pending}
        className={cn(
          "transition-colors",
          isLiveKit && "rounded-full h-10 w-10",
          !isEnabled && "bg-red-500/20 text-red-500 hover:bg-red-500/30",
          isEnabled && "text-text-secondary hover:text-text-primary hover:bg-white/10"
        )}
        aria-label={`${isEnabled ? "Disable" : "Enable"} ${source}`}
      >
        {getIcon(source, isEnabled ?? false, pending)}
      </Button>

      {/* Device dropdown */}
      {devices.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-8 w-6 p-0",
                isLiveKit && "rounded-full",
                "text-text-secondary hover:text-text-primary hover:bg-white/10"
              )}
              aria-label={`Select ${source} device`}
            >
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-64 bg-[#1a1a1a] border-[#2a2a2a]"
          >
            {devices.map((device) => (
              <DropdownMenuItem
                key={device.deviceId}
                onClick={() => handleDeviceSelect(device.deviceId)}
                className="flex items-center justify-between cursor-pointer"
              >
                <span className="truncate">{device.label || `Device ${device.deviceId.slice(0, 8)}`}</span>
                {device.deviceId === activeDeviceId && (
                  <Check className="h-4 w-4 text-[#22d3ee]" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}
