"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  useLocalParticipant,
  useTracks,
} from "@livekit/components-react";
import { Track } from "livekit-client";
import { User } from "lucide-react";

interface LocalVideoTileProps {
  className?: string;
  size?: number;
}

export function LocalVideoTile({
  className,
  size = 90,
}: LocalVideoTileProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { localParticipant } = useLocalParticipant();

  // Get the local camera track
  const tracks = useTracks([Track.Source.Camera], {
    onlySubscribed: false,
  });

  const localVideoTrack = tracks.find(
    (track) =>
      track.participant.identity === localParticipant?.identity &&
      track.source === Track.Source.Camera
  );

  const isCameraEnabled = localParticipant?.isCameraEnabled;

  // Attach video track to element
  useEffect(() => {
    const videoEl = videoRef.current;
    if (
      videoEl &&
      localVideoTrack?.publication?.track &&
      !localVideoTrack.publication.track.isMuted
    ) {
      localVideoTrack.publication.track.attach(videoEl);

      return () => {
        if (localVideoTrack.publication?.track) {
          localVideoTrack.publication.track.detach(videoEl);
        }
      };
    }
  }, [localVideoTrack]);

  // Don't render if camera is disabled
  if (!isCameraEnabled) {
    return null;
  }

  return (
    <div
      className={cn(
        "relative rounded-lg overflow-hidden bg-[#1a1a1a]",
        className
      )}
      style={{
        width: size,
        height: size,
      }}
    >
      {localVideoTrack?.publication?.track ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover scale-x-[-1]"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <User className="h-8 w-8 text-text-secondary" />
        </div>
      )}
    </div>
  );
}
