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
  
  Zap,
  Star,
  Shield,
  MessageSquare,
  Brain,
  Settings,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const curriculum = [
  {
    module: "Module 1",
    title: "Foundations of AI",
    lessons: [
      "How generative AI works",
      "Large Language Models explained",
      "Capabilities and limitations",
    ],
    duration: "60 min",
  },
  {
    module: "Module 2",
    title: "Mastering ChatGPT",
    lessons: [
      "Advanced prompting techniques",
      "Custom instructions & memory",
      "GPTs and plugins",
    ],
    duration: "90 min",
  },
  {
    module: "Module 3",
    title: "Claude & Gemini",
    lessons: [
      "When to use Claude vs ChatGPT",
      "Gemini for Google Workspace",
      "Comparing AI assistants",
    ],
    duration: "75 min",
  },
  {
    module: "Module 4",
    title: "Prompting Masterclass",
    lessons: [
      "Prompt engineering principles",
      "Chain-of-thought prompting",
      "Few-shot learning techniques",
    ],
    duration: "90 min",
  },
  {
    module: "Module 5",
    title: "RAG & Knowledge Bases",
    lessons: [
      "What is RAG and why it matters",
      "Building custom knowledge bases",
      "Implementing RAG workflows",
    ],
    duration: "75 min",
  },
  {
    module: "Module 6",
    title: "AI Workflows",
    lessons: [
      "Designing AI-powered workflows",
      "Integrating AI with existing tools",
      "Automation best practices",
    ],
    duration: "60 min",
  },
  {
    module: "Module 7",
    title: "Business Use Cases",
    lessons: [
      "AI for marketing & content",
      "AI for sales & support",
      "AI for operations & HR",
    ],
    duration: "75 min",
  },
  {
    module: "Module 8",
    title: "Ethics & Security",
    lessons: [
      "Data privacy considerations",
      "Responsible AI usage",
      "Legal and compliance issues",
    ],
    duration: "45 min",
  },
  {
    module: "Module 9",
    title: "Advanced Techniques",
    lessons: [
      "Multi-agent systems",
      "API integrations basics",
      "Building AI assistants",
    ],
    duration: "90 min",
  },
  {
    module: "Module 10",
    title: "Implementation Plan",
    lessons: [
      "Creating your AI strategy",
      "Measuring ROI",
      "Next steps & resources",
    ],
    duration: "45 min",
  },
];

const features = [
  {
    icon: BookOpen,
    title: "10 In-Depth Modules",
    description: "Comprehensive curriculum covering everything from basics to advanced techniques.",
  },
  {
    icon: Play,
    title: "10+ Hours of Content",
    description: "Video lessons, practical exercises, and real-world examples.",
  },
  {
    icon: MessageSquare,
    title: "Community Access",
    description: "Join a private community of operators to share insights and get help.",
  },
  {
    icon: Shield,
    title: "Lifetime Access",
    description: "Access all content forever, including future updates and additions.",
  },
  {
    icon: Brain,
    title: "Practical Exercises",
    description: "Hands-on projects that you can apply immediately in your work.",
  },
  {
    icon: Settings,
    title: "Templates & Resources",
    description: "Ready-to-use prompt templates and workflow blueprints.",
  },
];

const testimonials = [
  {
    quote: "This course completely changed how I approach my work. I&apos;m now 3x more productive using AI.",
    author: "David R.",
    role: "Product Manager",
    avatar: "DR",
  },
  {
    quote: "The prompting techniques alone were worth the investment. My AI outputs are now consistently high quality.",
    author: "Michelle L.",
    role: "Content Strategist",
    avatar: "ML",
  },
];

export default function OperatorPage() {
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
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[150px]" />

          <Container className="relative z-10">
            <div ref={heroRef} className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary font-medium">
                    Most Popular Program
                  </span>
                </div>

                <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                  Automation Operator
                  <br />
                  <span className="text-gradient">Professional Program</span>
                </h1>

                <p className="animate-item opacity-0 text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
                  Master AI assistants and automation workflows. Learn advanced prompting,
                  LLM fundamentals, and how to integrate AI into your daily operations.
                </p>

                <div className="animate-item opacity-0 flex flex-wrap justify-center gap-6 text-sm text-text-muted mb-8">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-accent" />
                    <span>2 weeks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-accent" />
                    <span>10 modules</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Play className="w-4 h-4 text-accent" />
                    <span>10+ hours</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-accent" />
                    <span>1,800+ enrolled</span>
                  </div>
                </div>

                {/* Pricing Card */}
                <div className="animate-item opacity-0 max-w-md mx-auto">
                  <Card className="border-primary/50">
                    <CardContent className="p-8 text-center">
                      <div className="flex items-baseline justify-center gap-2 mb-4">
                        <span className="text-5xl font-bold text-text-primary">
                          $497
                        </span>
                        <span className="text-text-muted">one-time</span>
                      </div>
                      <Button size="lg" className="w-full group mb-4">
                        Enroll Now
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
                What&apos;s Included
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => (
                <Card key={feature.title} hover={true}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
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

        {/* Curriculum */}
        <section className="py-20">
          <Container size="md">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Course Curriculum
              </h2>
              <p className="text-text-secondary">
                10 comprehensive modules to make you an AI power user
              </p>
            </div>

            <div className="space-y-4">
              {curriculum.map((module) => (
                <Card key={module.module} hover={true}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="text-sm text-primary font-medium">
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

        {/* Testimonials */}
        <section className="py-20 bg-surface/50">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Student Success Stories
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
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
        <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <Container>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Ready to Become an AI Operator?
              </h2>
              <p className="text-text-secondary mb-8">
                Join 1,800+ professionals who have transformed their productivity
                with AI mastery.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="group">
                  Enroll Now - $497
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Link href="/individual/starter">
                  <Button variant="secondary" size="lg">
                    Try Free Course First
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
