"use client";

import { useEffect, useRef, useState } from "react";
import { useQuery } from "convex/react";
import { Quote, Star, Play, BookOpen, Lightbulb, Wrench } from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { api } from "../../../convex/_generated/api";

const modeConfig = {
  educate: { label: "Educate", icon: BookOpen, color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
  consult: { label: "Consult", icon: Lightbulb, color: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
  build: { label: "Build", icon: Wrench, color: "bg-green-500/10 text-green-500 border-green-500/20" },
} as const;

interface Testimonial {
  _id: string;
  name: string;
  role: string;
  quote?: string;
  rating: number;
  modes: string[];
  videoUrl?: string | null;
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Card
      key={testimonial._id}
      variant="default"
      className="flex flex-col h-full"
    >
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <Quote className="w-8 h-8 text-muted-foreground/50" />
          <div className="flex gap-1">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-amber-400 text-amber-400"
              />
            ))}
          </div>
        </div>
        {/* Mode Badges */}
        {testimonial.modes && testimonial.modes.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {testimonial.modes.map((mode) => {
              const config = modeConfig[mode as keyof typeof modeConfig];
              if (!config) return null;
              const Icon = config.icon;
              return (
                <Badge
                  key={mode}
                  variant="outline"
                  className={`${config.color} text-xs font-medium`}
                >
                  <Icon className="w-3 h-3 mr-1" />
                  {config.label}
                </Badge>
              );
            })}
          </div>
        )}
      </CardHeader>

      <CardContent className="flex-1">
        {testimonial.videoUrl ? (
          // Video testimonial with thumbnail
          <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
            {showVideo ? (
              <video
                src={testimonial.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            ) : (
              <button
                onClick={() => setShowVideo(true)}
                className="relative w-full h-full group"
              >
                {/* Video as thumbnail (paused) */}
                <video
                  ref={videoRef}
                  src={testimonial.videoUrl}
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                  onLoadedMetadata={() => {
                    // Seek to 1 second to get a good thumbnail frame
                    if (videoRef.current) {
                      videoRef.current.currentTime = 1;
                    }
                  }}
                />
                {/* Play overlay */}
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 text-primary ml-1" />
                  </div>
                </div>
              </button>
            )}
          </div>
        ) : (
          // Text testimonial
          <p className="text-muted-foreground leading-relaxed text-base">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
        )}
      </CardContent>

      <CardFooter className="pt-6">
        <Separator className="absolute top-0 left-6 right-6 bg-border" />
        <div className="flex items-center gap-4 pt-2">
          <Avatar className="size-12 border border-border">
            <AvatarFallback className="bg-card text-muted-foreground font-semibold">
              {getInitials(testimonial.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold text-foreground">
              {testimonial.name}
            </div>
            <div className="text-sm text-muted-foreground">
              {testimonial.role}
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Fetch all approved testimonials from database (no mode filter)
  const testimonials = useQuery(api.testimonials.getApproved, {});

  useEffect(() => {
    // Don't set up observer until we have testimonials
    if (!testimonials || testimonials.length === 0 || !sectionRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, [testimonials]);

  // Don't render section if no testimonials (after all hooks)
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-20 sm:py-24 relative border-t border-border/50"
    >
      <Container className="relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2
            className="text-5xl sm:text-6xl font-bold text-foreground mb-6 transition-all duration-500 ease-out"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(15px)'
            }}
          >
            What Our Clients Say
          </h2>
          <p
            className="text-lg text-muted-foreground transition-all duration-500 ease-out delay-100"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(15px)'
            }}
          >
            Don&apos;t just take our word for it. Here&apos;s what industry
            leaders have to say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial._id}
              className="transition-all duration-500 ease-out"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: `${200 + index * 100}ms`
              }}
            >
              <TestimonialCard testimonial={testimonial} index={index} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
