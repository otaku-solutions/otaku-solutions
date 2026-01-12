"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Quote, Star } from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/ui/container";
import { staggerPatterns } from "@/hooks/useAnime";

const testimonials = [
  {
    quote:
      "Otaku Solutions transformed our approach to data analytics. Their AI training program brought our team up to speed in weeks, not months.",
    author: "Sarah Chen",
    role: "CTO, TechStart Inc.",
    rating: 5,
    avatar: "SC",
  },
  {
    quote:
      "The consulting team didn't just implement AI – they helped us understand it. Now we're making decisions confidently with data-driven insights.",
    author: "Michael Roberts",
    role: "Director of Operations, GlobalCorp",
    rating: 5,
    avatar: "MR",
  },
  {
    quote:
      "Their custom AI solution reduced our processing time by 80%. The ROI was clear within the first quarter. Exceptional work.",
    author: "Elena Vasquez",
    role: "VP of Engineering, DataFlow",
    rating: 5,
    avatar: "EV",
  },
  {
    quote:
      "Working with Otaku Solutions was a game-changer. Their expertise in machine learning helped us launch products we never thought possible.",
    author: "James Park",
    role: "CEO, InnovateTech",
    rating: 5,
    avatar: "JP",
  },
  {
    quote:
      "The team's dedication to understanding our business needs before proposing solutions set them apart. True partners in our AI journey.",
    author: "Amanda Foster",
    role: "Head of Digital, RetailMax",
    rating: 5,
    avatar: "AF",
  },
  {
    quote:
      "From strategy to implementation, Otaku Solutions delivered beyond expectations. Our AI-powered features are now our biggest competitive advantage.",
    author: "David Kim",
    role: "Product Lead, NextGen Apps",
    rating: 5,
    avatar: "DK",
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate header with soft blur reveal
            anime({
              targets: headerRef.current?.querySelectorAll(".header-item"),
              opacity: [0, 1],
              translateY: [20, 0],
              filter: ["blur(4px)", "blur(0px)"],
              delay: anime.stagger(100),
              duration: 600,
              easing: "easeOutSine",
            });

            // Animate cards with gentle fade and scale from center
            anime({
              targets: cardsRef.current?.children,
              opacity: [0, 1],
              translateY: [30, 0],
              scale: [0.97, 1],
              delay: staggerPatterns.fromCenter(80),
              duration: 650,
              easing: "easeOutSine",
            });

            // Animate quote icons with fade and slight rotation
            setTimeout(() => {
              anime({
                targets: cardsRef.current?.querySelectorAll(".quote-icon"),
                opacity: [0, 0.3],
                rotate: [-10, 0],
                scale: [0.8, 1],
                delay: anime.stagger(60),
                duration: 500,
                easing: "easeOutCubic",
              });
            }, 300);

            // Animate stars with sequential stagger
            setTimeout(() => {
              anime({
                targets: cardsRef.current?.querySelectorAll(".star-icon"),
                opacity: [0, 1],
                scale: [0.5, 1],
                delay: anime.stagger(30),
                duration: 300,
                easing: "easeOutBack",
              });
            }, 450);

            // Animate avatars with scale pop
            setTimeout(() => {
              anime({
                targets: cardsRef.current?.querySelectorAll(".avatar"),
                opacity: [0, 1],
                scale: [0.8, 1],
                delay: anime.stagger(80),
                duration: 400,
                easing: "easeOutBack",
              });
            }, 550);

            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-24 relative bg-surface/30"
    >
      {/* Subtle background gradients */}
      <div
        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-[140px] pointer-events-none opacity-15"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%)",
        }}
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="outline" className="header-item mb-4 opacity-0 will-animate-filter border-primary/30 bg-primary/5 text-primary">
            Testimonials
          </Badge>
          <h2 className="header-item text-4xl sm:text-5xl font-bold text-text-primary mb-6 opacity-0 will-animate-filter">
            What Our Clients Say
          </h2>
          <p className="header-item text-lg text-text-secondary opacity-0 will-animate-filter">
            Don&apos;t just take our word for it. Here&apos;s what industry leaders have to
            say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <Card key={index} variant="default" hover={true} glow={true} className="opacity-0 flex flex-col">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  {/* Quote Icon */}
                  <Quote className="quote-icon w-8 h-8 text-primary opacity-0" />
                  {/* Rating */}
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="star-icon w-4 h-4 fill-accent text-accent opacity-0"
                      />
                    ))}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                {/* Quote */}
                <p className="text-text-secondary leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </CardContent>

              <CardFooter className="pt-4">
                <Separator className="absolute top-0 left-6 right-6 bg-border" />
                {/* Author */}
                <div className="flex items-center gap-4 pt-2">
                  <Avatar className="avatar size-12 opacity-0 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-text-primary">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-text-muted">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
