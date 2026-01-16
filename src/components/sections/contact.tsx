"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import Cal, { getCalApi } from "@calcom/embed-react";
import { Container } from "@/components/ui/container";
import { useMode, type ViewMode } from "@/contexts/mode-context";

interface ContactContent {
  headline: string;
  description: string;
}

const modeContent: Record<ViewMode, ContactContent> = {
  educate: {
    headline: "Ready to Learn?",
    description: "Start your AI and automation learning journey today. Book a free consultation to find the right course for your goals."
  },
  consult: {
    headline: "Let's Talk Strategy",
    description: "Schedule a consultation with our team to discuss how we can optimize your operations and identify automation opportunities."
  },
  build: {
    headline: "Let's Build Together",
    description: "Ready to bring your automation project to life? Book a call to discuss your requirements and get a timeline."
  }
};

export function Contact() {
  const { mode } = useMode();
  const content = modeContent[mode];
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const calContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({"namespace":"30min"});
      cal("ui", {"hideEventTypeDetails":false,"layout":"month_view"});
    })();
  }, []);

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
              easing: "easeOutCubic"
            });

            anime({
              targets: calContainerRef.current,
              opacity: [0, 1],
              translateY: [20, 0],
              duration: 400,
              delay: 200,
              easing: "easeOutCubic"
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
    <section ref={sectionRef} id="contact" className="py-40 relative">
      <Container className="relative z-10">
        {/* Section Header - minimal */}
        <div
          ref={headerRef}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2
            key={content.headline}
            className="header-item text-5xl sm:text-6xl font-bold text-white mb-6 opacity-0"
          >
            {content.headline}
          </h2>
          <p
            key={content.description}
            className="header-item text-lg text-zinc-400 opacity-0"
          >
            {content.description}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Cal.com Embed - minimal styling */}
          <div
            ref={calContainerRef}
            className="opacity-0 bg-zinc-950 rounded-lg border border-zinc-800 overflow-hidden min-h-[450px] sm:min-h-[500px] lg:min-h-[550px]"
          >
            <Cal
              namespace="30min"
              calLink="tylanmiller/30min"
              style={{width:"100%",height:"100%",overflow:"scroll"}}
              config={{"layout":"month_view"}}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
