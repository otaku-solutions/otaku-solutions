"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import type { CountryCode } from "libphonenumber-js";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field";
import { InputGroup, InputGroupText } from "@/components/ui/input-group";
import { Phone, PhoneOff, Loader2, AlertCircle } from "lucide-react";
import { CountrySelector } from "./country-selector";
import {
  formatPhoneAsYouType,
  validatePhoneNumber,
} from "../utils/phone-validation";
import type { VoiceProvider } from "../page";

type CallState =
  | "idle"
  | "connecting"
  | "ringing"
  | "connected"
  | "ended"
  | "error";

interface PhoneCallFormProps {
  provider: VoiceProvider;
  onCallStart: () => void;
  onCallEnd: () => void;
  isCallActive: boolean;
  className?: string;
}

// Map VAPI status to our CallState
function mapVapiStatus(status: string): CallState {
  switch (status) {
    case "queued":
      return "connecting";
    case "ringing":
      return "ringing";
    case "in-progress":
      return "connected";
    case "forwarding":
      return "connected";
    case "ended":
      return "ended";
    default:
      return "connecting";
  }
}

// Call status indicator component
function CallStatusIndicator({ state }: { state: CallState }) {
  const statusConfig = {
    idle: { color: "bg-text-muted/30", label: "Ready", pulse: false },
    connecting: { color: "bg-amber-500", label: "Connecting", pulse: true },
    ringing: { color: "bg-amber-500", label: "Ringing", pulse: true },
    connected: { color: "bg-emerald-500", label: "Connected", pulse: true },
    ended: { color: "bg-text-muted/30", label: "Call Ended", pulse: false },
    error: { color: "bg-red-500", label: "Error", pulse: false },
  };

  const config = statusConfig[state];

  if (state === "idle") return null;

  return (
    <div className="flex items-center justify-center gap-2 py-2">
      <span className="relative flex h-2 w-2">
        {config.pulse && (
          <span
            className={cn(
              "absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping",
              config.color
            )}
          />
        )}
        <span
          className={cn("relative inline-flex h-2 w-2 rounded-full", config.color)}
        />
      </span>
      <span className="text-[12px] font-medium tracking-wide text-text-secondary">
        {config.label}
      </span>
    </div>
  );
}

export function PhoneCallForm({
  provider,
  onCallStart,
  onCallEnd,
  isCallActive,
  className,
}: PhoneCallFormProps) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState<CountryCode>("US");
  const [callState, setCallState] = useState<CallState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [callId, setCallId] = useState<string | null>(null);
  const pollingRef = useRef<NodeJS.Timeout | null>(null);

  // Poll for call status
  const pollCallStatus = useCallback(
    async (id: string) => {
      try {
        const response = await fetch(
          `/api/playground/voice/vapi/status?callId=${id}`
        );
        if (!response.ok) return;

        const data = await response.json();
        const newState = mapVapiStatus(data.status);

        setCallState(newState);

        // Stop polling when call ends
        if (data.status === "ended") {
          if (pollingRef.current) {
            clearInterval(pollingRef.current);
            pollingRef.current = null;
          }
          onCallEnd();

          // Reset to idle after a delay
          setTimeout(() => {
            setCallState("idle");
            setCallId(null);
          }, 2000);
        }
      } catch (err) {
        console.error("Failed to poll call status:", err);
      }
    },
    [onCallEnd]
  );

  // Start polling when we have a callId
  useEffect(() => {
    if (callId && provider === "vapi") {
      pollingRef.current = setInterval(() => {
        pollCallStatus(callId);
      }, 1000);

      pollCallStatus(callId);

      return () => {
        if (pollingRef.current) {
          clearInterval(pollingRef.current);
          pollingRef.current = null;
        }
      };
    }
  }, [callId, provider, pollCallStatus]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
      }
    };
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneAsYouType(e.target.value, countryCode);
    setPhoneNumber(formatted);
    setError(null);
  };

  const handleCountryChange = (code: CountryCode) => {
    setCountryCode(code);
    if (phoneNumber) {
      const formatted = formatPhoneAsYouType(phoneNumber, code);
      setPhoneNumber(formatted);
    }
    setError(null);
  };

  const handleCall = async () => {
    const validation = validatePhoneNumber(phoneNumber, countryCode);
    if (!validation.isValid) {
      setError(validation.error || "Invalid phone number");
      return;
    }

    setCallState("connecting");
    setError(null);
    onCallStart();

    try {
      const response = await fetch(`/api/playground/voice/${provider}/call`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber: validation.e164,
          countryCode,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to initiate call");
      }

      const data = await response.json();

      if (provider === "vapi" && data.callId) {
        setCallId(data.callId);
        setCallState("ringing");
      } else {
        setCallState("ringing");
        setTimeout(() => {
          setCallState("connected");
        }, 3000);
      }
    } catch (err) {
      setCallState("error");
      setError(err instanceof Error ? err.message : "Failed to initiate call");
      onCallEnd();
    }
  };

  const handleEndCall = () => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }

    setCallState("ended");
    onCallEnd();

    setTimeout(() => {
      setCallState("idle");
      setCallId(null);
    }, 2000);
  };

  const isFormDisabled = isCallActive || callState === "connecting";
  const isInCall = callState === "connected" || callState === "ringing";

  return (
    <div className={cn("flex flex-col items-center", className)}>
      {/* Main Card */}
      <div
        className={cn(
          "w-full max-w-[360px]",
          "rounded-xl",
          "bg-gradient-to-b from-white/[0.03] to-transparent",
          "border border-white/[0.06]",
          "p-6",
          "space-y-5"
        )}
      >
        {/* Header */}
        <div className="text-center space-y-1">
          <h3 className="text-[15px] font-semibold tracking-tight text-text-primary">
            Test with a Phone Call
          </h3>
          <p className="text-[12px] text-text-muted/70">
            Enter your number to receive a call from our AI
          </p>
        </div>

        {/* Call Status */}
        <CallStatusIndicator state={callState} />

        {/* Phone Input */}
        <Field disabled={isFormDisabled}>
          <FieldLabel htmlFor="phone">Phone Number</FieldLabel>

          <InputGroup hasError={!!error}>
            <CountrySelector
              value={countryCode}
              onChange={handleCountryChange}
              disabled={isFormDisabled}
            />
            <InputGroupText>
              <Phone className="h-4 w-4" />
            </InputGroupText>
            <Input
              id="phone"
              type="tel"
              placeholder="(555) 123-4567"
              value={phoneNumber}
              onChange={handlePhoneChange}
              disabled={isFormDisabled}
              aria-invalid={!!error}
              className={cn(
                "h-11 px-3",
                "text-[15px] font-medium tabular-nums tracking-wide",
                "placeholder:text-text-muted/40 placeholder:font-normal"
              )}
            />
          </InputGroup>

          {error && (
            <FieldError>
              <AlertCircle className="h-3 w-3" />
              {error}
            </FieldError>
          )}
        </Field>

        {/* Action Button */}
        {!isInCall ? (
          <Button
            onClick={handleCall}
            disabled={isFormDisabled || !phoneNumber}
            size="lg"
            className={cn(
              "w-full h-11",
              "text-[13px] font-semibold tracking-wide",
              "bg-primary hover:bg-primary/90",
              "shadow-[0_0_20px_-4px_rgba(99,102,241,0.4)]",
              "transition-all duration-200",
              "disabled:opacity-40 disabled:shadow-none"
            )}
          >
            {callState === "connecting" ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Phone className="mr-2 h-4 w-4" />
                Call Me
              </>
            )}
          </Button>
        ) : (
          <Button
            onClick={handleEndCall}
            variant="destructive"
            size="lg"
            className={cn(
              "w-full h-11",
              "text-[13px] font-semibold tracking-wide",
              "bg-red-500/90 hover:bg-red-500",
              "shadow-[0_0_20px_-4px_rgba(239,68,68,0.4)]",
              "transition-all duration-200"
            )}
          >
            <PhoneOff className="mr-2 h-4 w-4" />
            End Call
          </Button>
        )}

        {/* Provider Badge */}
        <div className="pt-2 flex justify-center">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60" />
            <span className="text-[10px] font-medium tracking-wider uppercase text-text-muted/60">
              {provider === "vapi" ? "VAPI Telephony" : "LiveKit SIP"}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
