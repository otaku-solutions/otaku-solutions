"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import Cal, { getCalApi } from "@calcom/embed-react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";

const _contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@otakusolutions.ai",
    href: "mailto:hello@otakusolutions.ai" },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567" },
  {
    icon: MapPin,
    label: "Location",
    value: "San Francisco, CA",
    href: "#" },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const calContainerRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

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
            // Animate header items with stagger
            anime({
              targets: headerRef.current?.querySelectorAll(".header-item"),
              opacity: [0, 1],
              translateY: [20, 0],
              delay: anime.stagger(100),
              duration: 600,
              easing: "easeOutCubic" });

            // Animate cal container
            anime({
              targets: calContainerRef.current,
              opacity: [0, 1],
              translateX: [-40, 0],
              scale: [0.98, 1],
              duration: 700,
              delay: 250,
              easing: "easeOutCubic" });

            // Animate info cards - slide from right with stagger
            anime({
              targets: infoRef.current?.querySelectorAll(".info-card"),
              opacity: [0, 1],
              translateX: [40, 0],
              scale: [0.98, 1],
              delay: anime.stagger(100, { start: 350 }),
              duration: 600,
              easing: "easeOutCubic" });

            // Animate icons with pop effect
            setTimeout(() => {
              anime({
                targets: infoRef.current?.querySelectorAll(".info-icon"),
                opacity: [0, 1],
                scale: [0.5, 1],
                delay: anime.stagger(80),
                duration: 400,
                easing: "easeOutBack" });
            }, 550);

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
    <section ref={sectionRef} id="contact" className="py-24 relative">
      {/* Background Effect */}
      <div className="absolute inset-0 gradient-bg opacity-50" />

      {/* Subtle gradient orbs */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)" }}
      />
      <div
        className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full blur-[140px] pointer-events-none opacity-15"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.12) 0%, transparent 70%)" }}
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="outline" className="header-item mb-4 opacity-0 border-primary/30 bg-primary/5 text-primary">
            Get In Touch
          </Badge>
          <h2 className="header-item text-4xl sm:text-5xl font-bold text-text-primary mb-6 opacity-0 uppercase">
            Let&apos;s Start Your AI Journey
          </h2>
          <p className="header-item text-lg text-text-secondary opacity-0">
            Ready to transform your business with AI? Book a free consultation 
            with our team and let&apos;s discuss how we can help.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Cal.com Embed */}
          <div 
            ref={calContainerRef}
            className="opacity-0 transform-gpu bg-surface/50 backdrop-blur-sm rounded-xl border border-border/50 overflow-hidden min-h-[500px] sm:min-h-[600px] lg:min-h-[700px] shadow-2xl"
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