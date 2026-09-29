"use client";

import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import type { VoiceProvider, TranscriptEntry } from "../page";

// Dynamic imports for provider widgets to reduce bundle size
const VapiWidget = dynamic(
  () => import("./providers/vapi-widget").then((mod) => mod.VapiWidget),
  {
    ssr: false,
    loading: () => <WidgetLoader />,
  }
);

const LiveKitWidget = dynamic(
  () => import("./providers/livekit-widget").then((mod) => mod.LiveKitWidget),
  {
    ssr: false,
    loading: () => <WidgetLoader />,
  }
);

function WidgetLoader() {
  return (
    <div className="flex h-64 items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-text-secondary" />
    </div>
  );
}

interface VoiceInterfaceAreaProps {
  provider: VoiceProvider;
  onTranscript: (entry: Omit<TranscriptEntry, "id">) => void;
  onCallStart: () => void;
  onCallEnd: () => void;
  isCallActive: boolean;
  accessToken?: string; // Google OAuth access token for Calendar API (Vapi)
  className?: string;
}

export function VoiceInterfaceArea({
  provider,
  onTranscript,
  onCallStart,
  onCallEnd,
  isCallActive,
  accessToken,
  className,
}: VoiceInterfaceAreaProps) {
  const widgetProps = {
    onTranscript,
    onCallStart,
    onCallEnd,
    isCallActive,
  };

  return (
    <div className={cn("flex flex-col items-center gap-6", className)}>
      {provider === "vapi" && (
        <VapiWidget {...widgetProps} accessToken={accessToken} />
      )}
      {provider === "livekit" && <LiveKitWidget {...widgetProps} />}
    </div>
  );
}
