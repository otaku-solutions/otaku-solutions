"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import {
  ArrowRight,
  Clock,
  Users,
  BookOpen,
  Zap,
  CheckCircle,
  Star,
  Play,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const courses = [
  {
    title: "Automation Starter",
    subtitle: "Free Crash Course",
    description:
      "Begin your journey into automation and AI. Learn the fundamentals of no-code tools and discover how to leverage AI in your daily work.",
    price: "Free",
    duration: "~3 hours",
    lessons: "8 lessons",
    level: "Beginner",
    href: "/individual/starter",
    features: [
      "Introduction to no-code & automation",
      "Overview of AI tools (ChatGPT, Claude)",
      "First automation use cases",
      "Getting started with no-code platforms",
    ],
    cta: "Start Free",
    highlight: false,
    badge: "FREE",
  },
  {
    title: "Automation Operator",
    subtitle: "Professional Program",
    description:
      "Master AI assistants and automation workflows. Learn prompting techniques, LLM fundamentals, and how to integrate AI into your business operations.",
    price: "$497",
    duration: "2 weeks",
    lessons: "10 lessons",
    level: "Intermediate",
    href: "/individual/operator",
    features: [
      "Master ChatGPT, Claude & Gemini",
      "Advanced prompting techniques",
      "LLM fundamentals & RAG",
      "AI integration strategies",
      "Ethics & best practices",
      "Community access",
    ],
    cta: "Enroll Now",
    highlight: true,
    badge: "POPULAR",
  },
  {
    title: "Automation Builder",
    subtitle: "Premium Program",
    description:
      "Build custom automation systems and AI agents. Master no-code tools like Make and Zapier, learn API integrations, and create advanced workflows.",
    price: "$97/mo",
    duration: "Ongoing",
    lessons: "40+ lessons",
    level: "Advanced",
    href: "/individual/builder",
    features: [
      "Build custom automation systems",
      "Create AI agents from scratch",
      "Master Make, Zapier, n8n",
      "API integrations & webhooks",
      "Weekly live sessions",
      "1-on-1 support",
    ],
    cta: "Join Program",
    highlight: false,
    badge: "SUBSCRIPTION",
  },
];

const testimonials = [
  {
    quote:
      "The Operator program completely changed how I work. I save at least 10 hours every week with the automation workflows I&apos;ve built.",
    author: "Sarah M.",
    role: "Marketing Manager",
    avatar: "SM",
  },
  {
    quote:
      "As someone with no technical background, I was able to build a complete client onboarding system in just 2 weeks. Incredible!",
    author: "James K.",
    role: "Consultant",
    avatar: "JK",
  },
  {
    quote:
      "The Builder program's live sessions are invaluable. Every week I learn something new that I can apply immediately.",
    author: "Lisa T.",
    role: "Operations Lead",
    avatar: "LT",
  },
];

const faqs = [
  {
    question: "Which course should I start with?",
    answer:
      "If you&apos;re new to automation and AI, start with our free Automation Starter course. It will give you a solid foundation before moving on to the Operator or Builder programs.",
  },
  {
    question: "Do I need any technical background?",
    answer:
      "No! Our courses are designed for non-technical professionals. We focus on no-code tools and practical applications that anyone can learn.",
  },
  {
    question: "How long do I have access to the courses?",
    answer:
      "The Starter course is free forever. The Operator program gives you lifetime access. The Builder program is subscription-based with access as long as you&apos;re subscribed.",
  },
  {
    question: "Is there a money-back guarantee?",
    answer:
      "Yes! We offer a 14-day money-back guarantee on all paid courses. If you&apos;re not satisfied, we&apos;ll refund you in full, no questions asked.",
  },
];

export default function IndividualPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const coursesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero animation
    anime({
      targets: heroRef.current?.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(100),
      duration: 800,
      easing: "easeOutExpo",
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: coursesRef.current?.querySelectorAll(".course-card"),
              opacity: [0, 1],
              translateY: [50, 0],
              delay: anime.stagger(150),
              duration: 800,
              easing: "easeOutExpo",
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    if (coursesRef.current) {
      observer.observe(coursesRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/10 blur-[100px]" />

          <Container className="relative z-10">
            <div ref={heroRef} className="max-w-3xl mx-auto text-center">
              <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border mb-6">
                <BookOpen className="w-4 h-4 text-accent" />
                <span className="text-sm text-text-secondary">
                  Individual Training
                </span>
              </div>

              <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                Master{" "}
                <span className="text-gradient">Automation & AI</span>
              </h1>

              <p className="animate-item opacity-0 text-xl text-text-secondary mb-8">
                Choose your learning path. From free crash courses to comprehensive
                programs, we have the right training for every skill level.
              </p>

              <div className="animate-item opacity-0 flex flex-wrap justify-center gap-6 text-sm text-text-muted">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-accent" />
                  <span>5,000+ students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-accent" />
                  <span>4.9/5 rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Play className="w-4 h-4 text-accent" />
                  <span>50+ hours of content</span>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Courses Section */}
        <section className="py-20">
          <Container>
            <div
              ref={coursesRef}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {courses.map((course) => (
                <Card
                  key={course.title}
                  className={`course-card opacity-0 relative ${
                    course.highlight
                      ? "border-primary/50 shadow-lg shadow-primary/10"
                      : ""
                  }`}
                  hover={true}
                >
                  {course.badge && (
                    <div
                      className={`absolute -top-3 left-6 px-3 py-1 text-xs font-bold rounded-full ${
                        course.badge === "FREE"
                          ? "bg-success text-white"
                          : course.badge === "POPULAR"
                          ? "bg-primary text-white"
                          : "bg-accent text-background"
                      }`}
                    >
                      {course.badge}
                    </div>
                  )}
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-text-primary mb-1">
                        {course.title}
                      </h3>
                      <p className="text-sm text-accent">{course.subtitle}</p>
                    </div>

                    <p className="text-text-secondary mb-6">
                      {course.description}
                    </p>

                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-3xl font-bold text-text-primary">
                        {course.price}
                      </span>
                      {course.price !== "Free" && (
                        <span className="text-text-muted text-sm">
                          {course.price.includes("/") ? "" : "one-time"}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-4 mb-6 text-sm text-text-muted">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        {course.lessons}
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4" />
                        {course.level}
                      </div>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {course.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-text-secondary"
                        >
                          <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link href={course.href}>
                      <Button
                        variant={course.highlight ? "default" : "secondary"}
                        className="w-full group"
                      >
                        {course.cta}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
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
                What Our Students Say
              </h2>
              <p className="text-text-secondary">
                Join thousands of professionals who have transformed their careers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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

        {/* FAQ */}
        <section className="py-20">
          <Container size="md">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index} hover={false}>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-text-secondary">{faq.answer}</p>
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
                Ready to Get Started?
              </h2>
              <p className="text-text-secondary mb-8">
                Begin with our free Automation Starter course and discover what&apos;s
                possible with automation and AI.
              </p>
              <Link href="/individual/starter">
                <Button size="lg" className="group">
                  Start Free Course
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
