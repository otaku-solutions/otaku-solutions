"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Quote, Star } from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/ui/container";
import { useMode, type ViewMode } from "@/contexts/mode-context";

interface Testimonial {
  mode: ViewMode;
  quote: string;
  author: string;
  role: string;
  rating: number;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    mode: "educate",
    quote:
      "Otaku Solutions transformed our approach to data analytics. Their AI training program brought our team up to speed in weeks, not months.",
    author: "Sarah Chen",
    role: "CTO, TechStart Inc.",
    rating: 5,
    avatar: "SC",
  },
  {
    mode: "educate",
    quote:
      "The operator bootcamp was intensive but incredibly effective. Our team went from AI-curious to AI-capable in just 8 weeks.",
    author: "James Park",
    role: "CEO, InnovateTech",
    rating: 5,
    avatar: "JP",
  },
  {
    mode: "consult",
    quote:
      "The consulting team didn't just implement AI – they helped us understand it. Now we're making decisions confidently with data-driven insights.",
    author: "Michael Roberts",
    role: "Director of Operations, GlobalCorp",
    rating: 5,
    avatar: "MR",
  },
  {
    mode: "consult",
    quote:
      "The team's dedication to understanding our business needs before proposing solutions set them apart. True partners in our AI journey.",
    author: "Amanda Foster",
    role: "Head of Digital, RetailMax",
    rating: 5,
    avatar: "AF",
  },
  {
    mode: "build",
    quote:
      "Their custom AI solution reduced our processing time by 80%. The ROI was clear within the first quarter. Exceptional work.",
    author: "Elena Vasquez",
    role: "VP of Engineering, DataFlow",
    rating: 5,
    avatar: "EV",
  },
  {
    mode: "build",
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
  const { mode } = useMode();

  const filteredTestimonials = testimonials.filter(t => t.mode === mode);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: headerRef.current?.querySelectorAll(".header-item"),
              opacity: [0, 1],
              translateY: [15, 0],
              delay: anime.stagger(80),
              duration: 400,
              easing: "easeOutCubic",
            });

            anime({
              targets: cardsRef.current?.children,
              opacity: [0, 1],
              translateY: [20, 0],
              delay: anime.stagger(100, { start: 150 }),
              duration: 400,
              easing: "easeOutCubic",
            });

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
      className="py-20 sm:py-24 relative border-t border-border/50"
    >
      <Container className="relative z-10">
        {/* Section Header - minimal */}
        <div
          ref={headerRef}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="header-item text-5xl sm:text-6xl font-bold text-foreground mb-6 opacity-0">
            What Our Clients Say
          </h2>
          <p className="header-item text-lg text-muted-foreground opacity-0">
            Don&apos;t just take our word for it. Here&apos;s what industry leaders have to
            say about working with us.
          </p>
        </div>

        {/* Testimonials Grid - minimal cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {filteredTestimonials.map((testimonial, index) => (
            <Card key={index} variant="default" className="opacity-0 flex flex-col">
              <CardHeader className="pb-6">
                <div className="flex items-start justify-between">
                  <Quote className="w-8 h-8 text-muted-foreground/50" />
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-muted-foreground text-muted-foreground"
                      />
                    ))}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                <p className="text-muted-foreground leading-relaxed text-base">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </CardContent>

              <CardFooter className="pt-6">
                <Separator className="absolute top-0 left-6 right-6 bg-border" />
                <div className="flex items-center gap-4 pt-2">
                  <Avatar className="size-12 border border-border">
                    <AvatarFallback className="bg-card text-muted-foreground font-semibold">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-muted-foreground">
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
