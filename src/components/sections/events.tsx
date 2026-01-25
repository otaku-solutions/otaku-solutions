"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Container } from "@/components/ui/container";

export function Events() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [calendarLoaded, setCalendarLoaded] = useState(false);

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
              targets: calendarRef.current,
              opacity: [0, 1],
              translateY: [20, 0],
              duration: 400,
              delay: 200,
              easing: "easeOutCubic",
            });

            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="events" className="py-20 sm:py-24 relative border-t border-border/50">
      <Container className="relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="header-item text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6" style={{ opacity: 0 }}>
            Check Out Our Events
          </h2>
          <p className="header-item text-base sm:text-lg text-muted-foreground px-4" style={{ opacity: 0 }}>
            Join our live workshops and training sessions to level up your automation skills
          </p>
        </div>

        {/* Luma Calendar Embed */}
        <div ref={calendarRef} className="flex justify-center px-4" style={{ opacity: 0 }}>
          <div className="w-full max-w-4xl relative">
            {!calendarLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-surface/50 rounded-lg min-h-[600px]">
                <div className="animate-pulse text-muted-foreground">Loading events...</div>
              </div>
            )}
            <iframe
              src="https://luma.com/embed/calendar/cal-cZVx9qnxiEM0izC/events"
              width="100%"
              height="600"
              frameBorder="0"
              style={{ border: "1px solid rgba(191, 203, 218, 0.3)", borderRadius: "8px" }}
              allowFullScreen
              aria-hidden="false"
              tabIndex={0}
              onLoad={() => setCalendarLoaded(true)}
              className="w-full"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
