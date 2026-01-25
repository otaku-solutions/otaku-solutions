"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Video, Square, Trash2, Upload, Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface VideoRecorderProps {
  onVideoReady: (blob: Blob, duration: number) => void;
  onClear: () => void;
  maxDuration?: number; // seconds
  className?: string;
}

export function VideoRecorder({
  onVideoReady,
  onClear,
  maxDuration = 120,
  className,
}: VideoRecorderProps) {
  const [mode, setMode] = useState<"idle" | "preview" | "recording" | "recorded">("idle");
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      if (recordedUrl) {
        URL.revokeObjectURL(recordedUrl);
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [stream, recordedUrl]);

  const startPreview = useCallback(async () => {
    try {
      setError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720, facingMode: "user" },
        audio: true,
      });
      setStream(mediaStream);

      if (videoRef.current) {
        const video = videoRef.current;
        video.srcObject = mediaStream;
        video.muted = true;

        // Wait for video to be ready before playing
        await new Promise<void>((resolve, reject) => {
          video.onloadedmetadata = () => {
            video.play()
              .then(() => resolve())
              .catch((playError) => {
                console.error("Video play error:", playError);
                // Still resolve - some browsers block autoplay but video will work on interaction
                resolve();
              });
          };
          video.onerror = () => reject(new Error("Video failed to load"));

          // Timeout fallback
          setTimeout(() => {
            video.play().catch(() => {});
            resolve();
          }, 1000);
        });
      }
      setMode("preview");
    } catch (err) {
      setError("Could not access camera. Please grant permission.");
      console.error("Camera access error:", err);
    }
  }, []);

  const startRecording = useCallback(() => {
    if (!stream) return;

    chunksRef.current = [];
    setDuration(0);

    // Try different mimeTypes
    const mimeTypes = [
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm",
      "video/mp4",
    ];

    let selectedMimeType = "";
    for (const mimeType of mimeTypes) {
      if (MediaRecorder.isTypeSupported(mimeType)) {
        selectedMimeType = mimeType;
        break;
      }
    }

    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: selectedMimeType || undefined,
    });

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunksRef.current.push(e.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      setRecordedBlob(blob);
      const url = URL.createObjectURL(blob);
      setRecordedUrl(url);

      // Stop stream
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);

      // Set video source to recorded blob
      if (videoRef.current) {
        videoRef.current.srcObject = null;
        videoRef.current.src = url;
        videoRef.current.muted = false;
      }

      setMode("recorded");
      onVideoReady(blob, duration);
    };

    mediaRecorderRef.current = mediaRecorder;
    mediaRecorder.start(1000); // Collect data every second

    // Start timer
    timerRef.current = setInterval(() => {
      setDuration((prev) => {
        const newDuration = prev + 1;
        if (newDuration >= maxDuration) {
          stopRecording();
        }
        return newDuration;
      });
    }, 1000);

    setMode("recording");
  }, [stream, maxDuration, onVideoReady, duration]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const handleClear = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
      setRecordedUrl(null);
    }
    setRecordedBlob(null);
    setDuration(0);
    setMode("idle");
    onClear();
  }, [stream, recordedUrl, onClear]);

  const handleFileUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      // Validate file type
      if (!file.type.startsWith("video/")) {
        setError("Please upload a video file");
        return;
      }

      // Validate file size (50MB max)
      if (file.size > 50 * 1024 * 1024) {
        setError("Video must be under 50MB");
        return;
      }

      setError(null);
      const url = URL.createObjectURL(file);
      setRecordedUrl(url);
      setRecordedBlob(file);

      // Get video duration
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => {
        const videoDuration = Math.round(video.duration);
        if (videoDuration > maxDuration) {
          setError(`Video must be under ${maxDuration / 60} minutes`);
          URL.revokeObjectURL(url);
          setRecordedUrl(null);
          setRecordedBlob(null);
          return;
        }
        setDuration(videoDuration);
        onVideoReady(file, videoDuration);
        setMode("recorded");
      };
      video.src = url;

      // Set video source
      if (videoRef.current) {
        videoRef.current.src = url;
        videoRef.current.muted = false;
      }
    },
    [maxDuration, onVideoReady]
  );

  const togglePlayback = useCallback(() => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Video preview/playback */}
      <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
        {mode === "idle" ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <Video className="h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">
              Record a video or upload a file
            </p>
          </div>
        ) : (
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            playsInline
            muted={mode === "preview" || mode === "recording"}
            onEnded={() => setIsPlaying(false)}
          />
        )}

        {/* Recording timer */}
        {mode === "recording" && (
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="font-mono text-sm">
              {formatTime(duration)} / {formatTime(maxDuration)}
            </span>
          </div>
        )}

        {/* Recorded duration */}
        {mode === "recorded" && (
          <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full">
            <span className="font-mono text-sm">{formatTime(duration)}</span>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {mode === "idle" && (
          <>
            <Button onClick={startPreview} className="gap-2 flex-1 sm:flex-none min-w-[140px]">
              <Video className="h-4 w-4" />
              Start Camera
            </Button>
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="gap-2 flex-1 sm:flex-none min-w-[140px]"
            >
              <Upload className="h-4 w-4" />
              Upload Video
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={handleFileUpload}
            />
          </>
        )}

        {mode === "preview" && (
          <>
            <Button onClick={startRecording} variant="destructive" className="gap-2 flex-1 sm:flex-none">
              <div className="w-3 h-3 bg-white rounded-full" />
              Start Recording
            </Button>
            <Button variant="outline" onClick={handleClear} className="flex-1 sm:flex-none">
              Cancel
            </Button>
          </>
        )}

        {mode === "recording" && (
          <Button onClick={stopRecording} variant="destructive" className="gap-2 w-full sm:w-auto">
            <Square className="h-4 w-4 fill-current" />
            Stop Recording
          </Button>
        )}

        {mode === "recorded" && (
          <>
            <Button variant="outline" onClick={togglePlayback} className="gap-2 flex-1 sm:flex-none">
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
              {isPlaying ? "Pause" : "Play"}
            </Button>
            <Button variant="outline" onClick={handleClear} className="gap-2 flex-1 sm:flex-none">
              <RotateCcw className="h-4 w-4" />
              Re-record
            </Button>
            <Button
              variant="ghost"
              onClick={handleClear}
              className="gap-2 text-destructive w-full sm:w-auto"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </Button>
          </>
        )}
      </div>

      {/* Error message */}
      {error && (
        <p className="text-sm text-destructive text-center">{error}</p>
      )}

      {/* Help text */}
      <p className="text-xs text-muted-foreground text-center">
        Maximum {maxDuration / 60} minutes. Supported formats: WebM, MP4, MOV
      </p>
    </div>
  );
}
