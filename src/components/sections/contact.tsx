"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import { ArrowRight, Calendar } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { useMode, type ViewMode } from "@/contexts/mode-context";

interface ContactContent {
  headline: string;
  description: string;
  cta: string;
}

const modeContent: Record<ViewMode, ContactContent> = {
  educate: {
    headline: "Ready to Learn?",
    description: "Start your AI and automation learning journey today. Book a free consultation to find the right course for your goals.",
    cta: "Book a Consultation",
  },
  consult: {
    headline: "Let's Talk Strategy",
    description: "Schedule a consultation with our team to discuss how we can optimize your operations and identify automation opportunities.",
    cta: "Schedule a Call",
  },
  build: {
    headline: "Let's Build Together",
    description: "Ready to bring your automation project to life? Book a call to discuss your requirements and get a timeline.",
    cta: "Book a Call",
  },
};

export function Contact() {
  const { mode } = useMode();
  const content = modeContent[mode];
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cta = ctaRef.current;

    if (!section || !header || !cta) return;

    const animate = () => {
      // Reset opacity first for mode changes
      header.querySelectorAll(".header-item").forEach((el) => {
        (el as HTMLElement).style.opacity = "0";
      });
      cta.style.opacity = "0";

      anime({
        targets: header.querySelectorAll(".header-item"),
        opacity: [0, 1],
        translateY: [15, 0],
        delay: anime.stagger(80),
        duration: 400,
        easing: "easeOutCubic",
      });

      anime({
        targets: cta,
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 400,
        delay: 200,
        easing: "easeOutCubic",
      });
    };

    // Check if section is already in view (for mode changes while viewing)
    const rect = section.getBoundingClientRect();
    const isInView = rect.top < window.innerHeight && rect.bottom > 0;

    if (isInView) {
      animate();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [mode]);

  return (
    <section ref={sectionRef} id="contact" className="py-20 sm:py-24 relative border-t border-border/50">
      <Container className="relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="header-item text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 opacity-0">
            {content.headline}
          </h2>
          <p className="header-item text-base sm:text-lg text-muted-foreground opacity-0 px-4">
            {content.description}
          </p>
        </div>

        {/* CTA Button */}
        <div ref={ctaRef} className="opacity-0 text-center">
          <Button asChild size="lg" className="group">
            <Link href="/book">
              <Calendar className="w-5 h-5 mr-2" />
              {content.cta}
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
