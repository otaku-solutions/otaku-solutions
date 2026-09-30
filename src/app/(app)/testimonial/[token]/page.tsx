"use client";

import { useState, useEffect, use } from "react";
import { useMutation } from "convex/react";
import Link from "next/link";
import {
  Video,
  FileText,
  Loader2,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { StarRating } from "@/components/ui/star-rating";
import { VideoRecorder } from "@/components/testimonial/video-recorder";
import { api } from "../../../../../convex/_generated/api";
import { cn } from "@/lib/utils";
import type { Id } from "../../../../../convex/_generated/dataModel";

interface PageProps {
  params: Promise<{ token: string }>;
}

type PageStatus = "loading" | "valid" | "invalid" | "expired" | "completed" | "submitted";

const MODES = [
  { value: "educate", label: "AI Training & Education" },
  { value: "consult", label: "Strategic Consulting" },
  { value: "build", label: "Custom Development" },
];

export default function TestimonialSubmissionPage({ params }: PageProps) {
  const { token } = use(params);
  const [status, setStatus] = useState<PageStatus>("loading");
  const [inviteData, setInviteData] = useState<{ email: string; name?: string } | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [selectedModes, setSelectedModes] = useState<string[]>([]);
  const [rating, setRating] = useState(5);
  const [testimonialType, setTestimonialType] = useState<"text" | "video">("text");
  const [quote, setQuote] = useState("");
  const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
  const [videoDuration, setVideoDuration] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateUploadUrl = useMutation(api.testimonials.generateUploadUrl);

  // Validate token on mount
  useEffect(() => {
    async function validateToken() {
      try {
        const res = await fetch(`/api/testimonial/${token}`);
        if (res.status === 404) {
          setStatus("invalid");
          return;
        }
        if (res.status === 410) {
          setStatus("expired");
          return;
        }
        if (res.status === 409) {
          setStatus("completed");
          return;
        }
        if (!res.ok) {
          setStatus("invalid");
          return;
        }

        const data = await res.json();
        setInviteData(data.invite);
        setName(data.invite.name || "");
        setEmail(data.invite.email || "");
        setStatus("valid");
      } catch (err) {
        console.error("Token validation error:", err);
        setStatus("invalid");
      }
    }

    validateToken();
  }, [token]);

  const handleModeToggle = (mode: string) => {
    setSelectedModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  };

  const handleVideoReady = (blob: Blob, duration: number) => {
    setVideoBlob(blob);
    setVideoDuration(duration);
  };

  const handleVideoClear = () => {
    setVideoBlob(null);
    setVideoDuration(0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    if (!role.trim()) {
      setError("Role/Company is required");
      return;
    }
    if (selectedModes.length === 0) {
      setError("Please select at least one experience mode");
      return;
    }
    if (testimonialType === "text" && !quote.trim()) {
      setError("Please write your testimonial");
      return;
    }
    if (testimonialType === "video" && !videoBlob) {
      setError("Please record or upload a video");
      return;
    }

    setIsSubmitting(true);

    try {
      let videoStorageId: Id<"_storage"> | undefined;
      let videoMimeType: string | undefined;

      // Upload video if present
      if (videoBlob) {
        const uploadUrl = await generateUploadUrl();
        const uploadRes = await fetch(uploadUrl, {
          method: "POST",
          headers: { "Content-Type": videoBlob.type },
          body: videoBlob,
        });
        if (!uploadRes.ok) {
          throw new Error("Failed to upload video");
        }
        const { storageId } = await uploadRes.json();
        videoStorageId = storageId;
        videoMimeType = videoBlob.type;
      }

      // Submit testimonial
      const res = await fetch(`/api/testimonial/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          role: role.trim(),
          quote: testimonialType === "text" ? quote.trim() : undefined,
          rating,
          modes: selectedModes,
          videoStorageId,
          videoMimeType,
          videoDuration: videoBlob ? videoDuration : undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit");
      }

      setStatus("submitted");
    } catch (err) {
      console.error("Submission error:", err);
      setError(err instanceof Error ? err.message : "Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Loading state
  if (status === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Validating your link...</p>
        </div>
      </div>
    );
  }

  // Invalid token
  if (status === "invalid") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <XCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Invalid Link</h1>
          <p className="text-muted-foreground mb-6">
            This testimonial link is not valid. Please contact us for a new
            invite.
          </p>
          <Link href="/">
            <Button>Go to Homepage</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Expired token
  if (status === "expired") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <Clock className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Link Expired</h1>
          <p className="text-muted-foreground mb-6">
            This testimonial link has expired. Please contact us for a new
            invite.
          </p>
          <Link href="/">
            <Button>Go to Homepage</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Already completed
  if (status === "completed") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Already Submitted</h1>
          <p className="text-muted-foreground mb-6">
            You have already submitted your testimonial. Thank you!
          </p>
          <Link href="/">
            <Button>Go to Homepage</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Successfully submitted
  if (status === "submitted") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Thank You!</h1>
          <p className="text-muted-foreground mb-6">
            Your testimonial has been submitted successfully. We really
            appreciate you taking the time to share your experience!
          </p>
          <Link href="/">
            <Button>Go to Homepage</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Valid - show form
  return (
    <div className="min-h-screen bg-background py-8 sm:py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <Link href="/" className="inline-block mb-4 sm:mb-6">
            <span className="text-xl sm:text-2xl font-bold">Otaku Solutions</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Share Your Experience</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            We&apos;d love to hear about your experience working with us
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          {/* Personal Info */}
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-lg font-semibold">About You</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Your Name *</label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Smith"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email *</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@company.com"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Role / Company *</label>
              <Input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="CTO at TechCorp"
                required
              />
            </div>
          </div>

          {/* Experience Modes */}
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-lg font-semibold">
              What did you experience with us? *
            </h2>
            <p className="text-sm text-muted-foreground">
              Select all that apply
            </p>
            <div className="space-y-2 sm:space-y-3">
              {MODES.map((mode) => (
                <label
                  key={mode.value}
                  className={cn(
                    "flex items-center gap-3 p-3 sm:p-4 rounded-lg border cursor-pointer transition-colors min-h-[48px]",
                    selectedModes.includes(mode.value)
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50 active:bg-muted/50"
                  )}
                >
                  <Checkbox
                    checked={selectedModes.includes(mode.value)}
                    onCheckedChange={() => handleModeToggle(mode.value)}
                    className="h-5 w-5"
                  />
                  <span className="font-medium text-sm sm:text-base">{mode.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-lg font-semibold">How would you rate us? *</h2>
            <StarRating
              value={rating}
              onChange={setRating}
              size="lg"
            />
          </div>

          {/* Testimonial Type Toggle */}
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-base sm:text-lg font-semibold">Your Testimonial *</h2>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                type="button"
                variant={testimonialType === "text" ? "default" : "outline"}
                onClick={() => setTestimonialType("text")}
                className="gap-2 flex-1 sm:flex-none"
              >
                <FileText className="h-4 w-4" />
                Write Text
              </Button>
              <Button
                type="button"
                variant={testimonialType === "video" ? "default" : "outline"}
                onClick={() => setTestimonialType("video")}
                className="gap-2 flex-1 sm:flex-none"
              >
                <Video className="h-4 w-4" />
                Record Video
              </Button>
            </div>

            {/* Text Input */}
            {testimonialType === "text" && (
              <div className="space-y-2">
                <Textarea
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Share your experience working with us..."
                  rows={5}
                  className="resize-none"
                />
                <p className="text-xs text-muted-foreground text-right">
                  {quote.length} / 500 characters
                </p>
              </div>
            )}

            {/* Video Recorder */}
            {testimonialType === "video" && (
              <VideoRecorder
                onVideoReady={handleVideoReady}
                onClear={handleVideoClear}
                maxDuration={120}
              />
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Submit */}
          <div className="pt-4">
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Submit Testimonial
            </Button>
          </div>

          {/* Privacy Notice */}
          <p className="text-xs text-muted-foreground text-center">
            By submitting, you agree that we may display your testimonial on our
            website and marketing materials.
          </p>
        </form>
      </div>
    </div>
  );
}
