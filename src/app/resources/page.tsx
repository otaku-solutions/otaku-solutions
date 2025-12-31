"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import { ArrowRight, BookOpen, FileText, Wrench, Bell } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Container } from "@/components/ui/container";

export default function ResourcesPage() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    anime({
      targets: heroRef.current?.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(100),
      duration: 800,
      easing: "easeOutExpo",
    });
  }, []);

  return (
    <>
      <Navigation />
      <main>
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[150px]" />
          <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[120px]" />

          <Container className="relative z-10">
            <div ref={heroRef} className="max-w-3xl mx-auto text-center">
              <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border mb-6">
                <BookOpen className="w-4 h-4 text-accent" />
                <span className="text-sm text-text-secondary">
                  Learning Resources
                </span>
              </div>

              <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                Resources &
                <br />
                <span className="text-gradient">Learning Hub</span>
              </h1>

              <p className="animate-item opacity-0 text-xl text-text-secondary mb-8">
                Free guides, tutorials, templates, and tools to help you master
                automation and AI. New content added weekly.
              </p>

              <div className="animate-item opacity-0 flex flex-wrap justify-center gap-6 text-sm text-text-muted mb-12">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-accent" />
                  <span>Blog & articles</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-accent" />
                  <span>Tools & templates</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-accent" />
                  <span>Tutorials</span>
                </div>
              </div>

              <div className="animate-item opacity-0 p-8 rounded-2xl bg-surface border border-border max-w-lg mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-6">
                  <Bell className="w-8 h-8 text-accent" />
                </div>
                <h2 className="text-2xl font-bold text-text-primary mb-4">
                  Coming Soon
                </h2>
                <p className="text-text-secondary mb-6">
                  We're building a comprehensive resource library. Subscribe to get
                  notified when we launch.
                </p>
                <div className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1"
                  />
                  <Button className="group">
                    Notify Me
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
