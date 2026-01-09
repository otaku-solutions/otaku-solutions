"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import {
  ArrowRight,
  
  Users,
  BookOpen,
  
  CheckCircle,
  
  Star,
  Video,
  MessageSquare,
  Headphones,
  Layers,
  Code,
  Bot,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const features = [
  {
    icon: BookOpen,
    title: "40+ Video Lessons",
    description: "Comprehensive curriculum updated regularly with new content and techniques.",
  },
  {
    icon: Video,
    title: "Weekly Live Sessions",
    description: "Join live workshops every week to learn new tools, use cases, and techniques.",
  },
  {
    icon: MessageSquare,
    title: "Private Community",
    description: "Connect with fellow builders, share projects, and get feedback.",
  },
  {
    icon: Headphones,
    title: "1-on-1 Support",
    description: "Get personalized help from our team when you&apos;re stuck.",
  },
  {
    icon: Layers,
    title: "Project Templates",
    description: "Ready-to-use automation templates you can customize for your needs.",
  },
  {
    icon: Code,
    title: "API Integrations",
    description: "Learn to connect any app using APIs and webhooks.",
  },
];

const curriculum = [
  {
    title: "Automation Fundamentals",
    topics: ["No-code platform mastery", "Workflow design principles", "Error handling & debugging"],
  },
  {
    title: "Make (Integromat) Deep Dive",
    topics: ["Scenarios and connections", "Advanced modules", "Custom functions"],
  },
  {
    title: "Zapier & n8n",
    topics: ["Multi-step Zaps", "n8n workflows", "Platform comparison"],
  },
  {
    title: "APIs & Webhooks",
    topics: ["API basics for operators", "Webhook triggers", "Custom integrations"],
  },
  {
    title: "AI Agents",
    topics: ["Building AI agents", "Agent frameworks", "Autonomous workflows"],
  },
  {
    title: "Advanced Projects",
    topics: ["Client onboarding systems", "CRM automations", "Data pipelines"],
  },
];

const testimonials = [
  {
    quote: "The Builder program gave me the skills to start my own automation consultancy. The live sessions are incredible.",
    author: "Alex P.",
    role: "Automation Consultant",
    avatar: "AP",
  },
  {
    quote: "I built a complete lead management system for my company in 3 weeks. The ROI was immediate.",
    author: "Nina S.",
    role: "Growth Manager",
    avatar: "NS",
  },
  {
    quote: "The 1-on-1 support is what sets this apart. Whenever I&apos;m stuck, I get help within hours.",
    author: "Tom B.",
    role: "Operations Director",
    avatar: "TB",
  },
];

export default function BuilderPage() {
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
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[150px]" />

          <Container className="relative z-10">
            <div ref={heroRef} className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
                  <Bot className="w-4 h-4 text-accent" />
                  <span className="text-sm text-accent font-medium">
                    Premium Program
                  </span>
                </div>

                <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                  Automation Builder
                  <br />
                  <span className="text-gradient">Ongoing Program</span>
                </h1>

                <p className="animate-item opacity-0 text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
                  Build custom automation systems and AI agents from scratch. Master
                  no-code tools, APIs, and advanced workflows with ongoing live training.
                </p>

                <div className="animate-item opacity-0 flex flex-wrap justify-center gap-6 text-sm text-text-muted mb-8">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-accent" />
                    <span>40+ lessons</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4 text-accent" />
                    <span>Weekly live sessions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Headphones className="w-4 h-4 text-accent" />
                    <span>1-on-1 support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-accent" />
                    <span>500+ members</span>
                  </div>
                </div>

                {/* Pricing Card */}
                <div className="animate-item opacity-0 max-w-md mx-auto">
                  <Card className="border-accent/50">
                    <CardContent className="p-8 text-center">
                      <div className="flex items-baseline justify-center gap-2 mb-2">
                        <span className="text-5xl font-bold text-text-primary">
                          $97
                        </span>
                        <span className="text-text-muted">/month</span>
                      </div>
                      <p className="text-sm text-text-muted mb-4">
                        Cancel anytime. No long-term commitment.
                      </p>
                      <Button size="lg" className="w-full group mb-4">
                        Join the Program
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                      <p className="text-sm text-text-muted">
                        14-day money-back guarantee
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Features */}
        <section className="py-20 bg-surface/50">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Everything You Need to Build
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Not just another course – an ongoing training program with live support
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => (
                <Card key={feature.title} hover={true}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* Curriculum Overview */}
        <section className="py-20">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                What You&apos;ll Master
              </h2>
              <p className="text-text-secondary">
                Comprehensive curriculum covering everything from basics to advanced
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {curriculum.map((section, index) => (
                <Card key={section.title} hover={true}>
                  <CardContent className="p-6">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm mb-4">
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-3">
                      {section.title}
                    </h3>
                    <ul className="space-y-2">
                      {section.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-center gap-2 text-sm text-text-secondary"
                        >
                          <CheckCircle className="w-4 h-4 text-success" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-surface/50">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Builder Success Stories
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Card key={index} hover={true}>
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-accent text-accent"
                        />
                      ))}
                    </div>
                    <p className="text-text-secondary mb-6">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-semibold">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="font-medium text-text-primary">
                          {testimonial.author}
                        </div>
                        <div className="text-sm text-text-muted">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-accent/10 to-primary/10">
          <Container>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Ready to Build?
              </h2>
              <p className="text-text-secondary mb-8">
                Join 500+ builders who are creating custom automation systems and AI agents.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="group">
                  Join Program - $97/mo
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Link href="/individual/starter">
                  <Button variant="secondary" size="lg">
                    Start with Free Course
                  </Button>
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
