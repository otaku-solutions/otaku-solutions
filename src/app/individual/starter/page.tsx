"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import {
  ArrowRight,
  Clock,
  Users,
  BookOpen,
  Play,
  CheckCircle,
  Zap,
  Sparkles,
  Target,
  Lightbulb,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const curriculum = [
  {
    module: "Module 1",
    title: "Introduction to Automation",
    lessons: [
      "What is automation and why it matters",
      "The no-code revolution explained",
      "Identifying automation opportunities",
    ],
    duration: "25 min",
  },
  {
    module: "Module 2",
    title: "AI Tools Overview",
    lessons: [
      "Understanding ChatGPT, Claude & Gemini",
      "When to use which AI tool",
      "Getting started with AI assistants",
    ],
    duration: "30 min",
  },
  {
    module: "Module 3",
    title: "Your First Automation",
    lessons: [
      "Choosing the right automation tool",
      "Building a simple workflow",
      "Testing and troubleshooting",
    ],
    duration: "35 min",
  },
  {
    module: "Module 4",
    title: "No-Code Platforms",
    lessons: [
      "Introduction to Make (Integromat)",
      "Introduction to Zapier",
      "Comparing no-code platforms",
    ],
    duration: "40 min",
  },
  {
    module: "Module 5",
    title: "Practical Use Cases",
    lessons: [
      "Email automation workflows",
      "Data sync between apps",
      "Notification systems",
    ],
    duration: "30 min",
  },
  {
    module: "Module 6",
    title: "Next Steps",
    lessons: [
      "Building your automation roadmap",
      "Resources for continued learning",
      "Joining the community",
    ],
    duration: "20 min",
  },
];

const benefits = [
  {
    icon: Target,
    title: "Learn the Fundamentals",
    description:
      "Understand the core concepts of automation and AI without any prior experience.",
  },
  {
    icon: Lightbulb,
    title: "Discover Opportunities",
    description:
      "Identify which tasks in your work can be automated to save hours every week.",
  },
  {
    icon: Zap,
    title: "Build Your First Automation",
    description:
      "Create a working automation by the end of the course, even if you&apos;ve never coded.",
  },
  {
    icon: Sparkles,
    title: "Explore AI Tools",
    description:
      "Get hands-on experience with ChatGPT, Claude, and other AI assistants.",
  },
];

export default function StarterPage() {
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
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-success/10 blur-[150px]" />

          <Container className="relative z-10">
            <div ref={heroRef} className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/20 mb-6">
                  <Sparkles className="w-4 h-4 text-success" />
                  <span className="text-sm text-success font-medium">
                    100% Free Course
                  </span>
                </div>

                <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                  Automation Starter
                  <br />
                  <span className="text-gradient">Crash Course</span>
                </h1>

                <p className="animate-item opacity-0 text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
                  Begin your journey into automation and AI. Learn the fundamentals,
                  discover the tools, and build your first automation in under 3 hours.
                </p>

                <div className="animate-item opacity-0 flex flex-wrap justify-center gap-6 text-sm text-text-muted mb-8">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-accent" />
                    <span>~3 hours</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-accent" />
                    <span>6 modules</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-accent" />
                    <span>2,500+ enrolled</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Play className="w-4 h-4 text-accent" />
                    <span>Beginner friendly</span>
                  </div>
                </div>

                <div className="animate-item opacity-0">
                  <Button size="lg" className="group">
                    Start Free Course
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-surface/50">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                What You&apos;ll Learn
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                By the end of this free course, you&apos;ll have a solid foundation in
                automation and AI that you can immediately apply to your work.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit) => (
                <Card key={benefit.title} hover={true}>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* Curriculum */}
        <section className="py-20">
          <Container size="md">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Course Curriculum
              </h2>
              <p className="text-text-secondary">
                6 modules designed to take you from zero to automation hero
              </p>
            </div>

            <div className="space-y-4">
              {curriculum.map((module, _index) => (
                <Card key={module.module} hover={true}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="text-sm text-accent font-medium">
                          {module.module}
                        </span>
                        <h3 className="text-xl font-semibold text-text-primary">
                          {module.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-text-muted">
                        <Clock className="w-4 h-4" />
                        {module.duration}
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {module.lessons.map((lesson) => (
                        <li
                          key={lesson}
                          className="flex items-center gap-2 text-text-secondary"
                        >
                          <Play className="w-4 h-4 text-text-muted" />
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-success/10 to-accent/10">
          <Container>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Ready to Start Learning?
              </h2>
              <p className="text-text-secondary mb-8">
                Join over 2,500 professionals who have already started their
                automation journey. It&apos;s completely free, no credit card required.
              </p>
              <Button size="lg" className="group">
                Start Free Course
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </Container>
        </section>

        {/* Next Steps */}
        <section className="py-20">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Continue Your Journey
              </h2>
              <p className="text-text-secondary">
                After completing the Starter course, level up with our advanced programs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card hover={true} className="border-primary/30">
                <CardContent className="p-8">
                  <span className="text-sm text-primary font-medium">
                    Next Level
                  </span>
                  <h3 className="text-2xl font-bold text-text-primary mb-2">
                    Automation Operator
                  </h3>
                  <p className="text-text-secondary mb-4">
                    Master AI assistants and advanced automation workflows.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-sm text-text-secondary">
                      <CheckCircle className="w-4 h-4 text-success" />
                      10 lessons, 10+ hours
                    </li>
                    <li className="flex items-center gap-2 text-sm text-text-secondary">
                      <CheckCircle className="w-4 h-4 text-success" />
                      Advanced prompting techniques
                    </li>
                    <li className="flex items-center gap-2 text-sm text-text-secondary">
                      <CheckCircle className="w-4 h-4 text-success" />
                      Lifetime access
                    </li>
                  </ul>
                  <Link href="/individual/operator">
                    <Button variant="outline" className="w-full group">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card hover={true} className="border-accent/30">
                <CardContent className="p-8">
                  <span className="text-sm text-accent font-medium">
                    Advanced
                  </span>
                  <h3 className="text-2xl font-bold text-text-primary mb-2">
                    Automation Builder
                  </h3>
                  <p className="text-text-secondary mb-4">
                    Build custom systems and AI agents from scratch.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-sm text-text-secondary">
                      <CheckCircle className="w-4 h-4 text-success" />
                      40+ lessons, ongoing
                    </li>
                    <li className="flex items-center gap-2 text-sm text-text-secondary">
                      <CheckCircle className="w-4 h-4 text-success" />
                      Weekly live sessions
                    </li>
                    <li className="flex items-center gap-2 text-sm text-text-secondary">
                      <CheckCircle className="w-4 h-4 text-success" />
                      1-on-1 support
                    </li>
                  </ul>
                  <Link href="/individual/builder">
                    <Button variant="outline" className="w-full group">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
