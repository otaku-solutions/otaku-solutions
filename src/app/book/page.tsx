"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import Cal, { getCalApi } from "@calcom/embed-react";
import { Calendar } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { useMode, type ViewMode } from "@/contexts/mode-context";

interface BookingContent {
  headline: string;
  description: string;
}

const modeContent: Record<ViewMode, BookingContent> = {
  educate: {
    headline: "Book a Free Consultation",
    description: "Find the right course for your goals. Let's discuss your learning path and how we can help you master AI and automation.",
  },
  consult: {
    headline: "Schedule a Strategy Session",
    description: "Let's discuss your operations, identify automation opportunities, and create a roadmap for AI-driven optimization.",
  },
  build: {
    headline: "Let's Build Together",
    description: "Ready to bring your automation project to life? Book a call to discuss your requirements and get a timeline.",
  },
};

export default function BookPage() {
  const { mode } = useMode();
  const content = modeContent[mode];
  const contentRef = useRef<HTMLDivElement>(null);
  const calContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  useEffect(() => {
    anime({
      targets: contentRef.current?.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(80),
      duration: 400,
      easing: "easeOutCubic",
    });

    anime({
      targets: calContainerRef.current,
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 400,
      delay: 200,
      easing: "easeOutCubic",
    });
  }, []);

  return (
    <>
      <Navigation />
      <main>
        <section className="relative py-24 overflow-hidden">
          <Container className="relative z-10">
            <div ref={contentRef} className="text-center max-w-3xl mx-auto mb-12">
              <Badge
                variant="outline"
                className="animate-item opacity-0 mb-6 font-mono text-xs tracking-widest border-primary/50 text-primary"
              >
                <Calendar className="w-3.5 h-3.5 mr-2" />
                Book a Call
              </Badge>

              <h1
                key={content.headline}
                className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6"
              >
                {content.headline}
              </h1>

              <p
                key={content.description}
                className="animate-item opacity-0 text-lg text-muted-foreground max-w-2xl mx-auto"
              >
                {content.description}
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div
                ref={calContainerRef}
                className="opacity-0 bg-card rounded-lg border border-border overflow-hidden min-h-[450px] sm:min-h-[500px] lg:min-h-[550px]"
              >
                <Cal
                  namespace="30min"
                  calLink="tylanmiller/30min"
                  style={{ width: "100%", height: "100%", overflow: "scroll" }}
                  config={{ layout: "month_view" }}
                />
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
