"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import {
  ArrowRight,
  Calendar,
  Clock,
  Users,
  MapPin,
  
  CheckCircle,
  Star,
  Sparkles,
  Target,
  Briefcase,
  Building2,
  Presentation,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const workshopFormats = [
  {
    title: "Intro Session",
    duration: "90 minutes",
    description:
      "Perfect for introducing your team to AI and automation concepts. Interactive demo and Q&A.",
    price: "$1,500",
    capacity: "Up to 50 people",
    format: "Virtual or On-site",
    includes: [
      "Live demonstration",
      "Interactive Q&A",
      "Resource handouts",
      "Recording access",
    ],
    icon: Sparkles,
  },
  {
    title: "Half-Day Workshop",
    duration: "4 hours",
    description:
      "Hands-on workshop with practical exercises. Participants build their first automations.",
    price: "$3,500",
    capacity: "Up to 30 people",
    format: "Virtual or On-site",
    includes: [
      "Hands-on exercises",
      "Tool walkthroughs",
      "Use case development",
      "Follow-up resources",
      "30-day support access",
    ],
    icon: Target,
    highlight: true,
  },
  {
    title: "Full-Day Intensive",
    duration: "8 hours",
    description:
      "Deep dive into automation and AI. Participants leave with production-ready solutions.",
    price: "$6,500",
    capacity: "Up to 25 people",
    format: "Virtual or On-site",
    includes: [
      "Complete curriculum",
      "Multiple projects",
      "Individual coaching",
      "Custom use cases",
      "60-day support access",
      "Certification",
    ],
    icon: Briefcase,
  },
];

const topics = [
  {
    title: "AI Assistants Mastery",
    description:
      "Learn to leverage ChatGPT, Claude, and other AI tools for maximum productivity.",
    icon: Sparkles,
  },
  {
    title: "No-Code Automation",
    description:
      "Build powerful automations with Make, Zapier, and n8n without writing code.",
    icon: Target,
  },
  {
    title: "Workflow Design",
    description:
      "Design efficient automated workflows that scale with your business needs.",
    icon: Presentation,
  },
  {
    title: "AI for Operations",
    description:
      "Apply AI to streamline operations, customer service, and internal processes.",
    icon: Building2,
  },
];

const testimonials = [
  {
    quote:
      "The half-day workshop was exactly what our team needed. Everyone left excited and equipped to start automating.",
    author: "Lisa Thompson",
    role: "Head of Operations, DataFlow Inc.",
    avatar: "LT",
  },
  {
    quote:
      "We booked an on-site full-day workshop. By the end, we had three production automations running.",
    author: "Marcus Johnson",
    role: "CEO, Swift Solutions",
    avatar: "MJ",
  },
  {
    quote:
      "The customized content addressed our exact challenges. Highly recommend for any team looking to upskill.",
    author: "Emily Chen",
    role: "VP Technology, InnovateCorp",
    avatar: "EC",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery Call",
    description:
      "We learn about your team, goals, and specific challenges to customize the workshop.",
  },
  {
    step: "02",
    title: "Content Customization",
    description:
      "We tailor the curriculum, examples, and exercises to your industry and use cases.",
  },
  {
    step: "03",
    title: "Workshop Delivery",
    description:
      "Engaging, hands-on session with plenty of time for practice and questions.",
  },
  {
    step: "04",
    title: "Follow-Up Support",
    description:
      "Continued access to resources and support to help your team implement learnings.",
  },
];

export default function WorkshopsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const formatsRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: formatsRef.current?.querySelectorAll(".format-card"),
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

    if (formatsRef.current) {
      observer.observe(formatsRef.current);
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
          <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-accent/10 blur-[100px]" />

          <Container className="relative z-10">
            <div ref={heroRef} className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <Link
                  href="/companies"
                  className="animate-item opacity-0 inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-secondary transition-colors mb-6"
                >
                  <ArrowRight className="w-4 h-4 rotate-180" />
                  Back to Companies
                </Link>

                <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border mb-6 ml-4">
                  <Calendar className="w-4 h-4 text-accent" />
                  <span className="text-sm text-text-secondary">
                    Tailored Sessions
                  </span>
                </div>

                <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                  Custom Workshops
                  <br />
                  <span className="text-gradient">For Your Team</span>
                </h1>

                <p className="animate-item opacity-0 text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
                  From 90-minute intro sessions to full-day deep dives. Virtual
                  or on-site workshops customized for your team&apos;s specific
                  challenges.
                </p>

                <div className="animate-item opacity-0 flex flex-wrap justify-center gap-6 text-sm text-text-muted mb-8">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-accent" />
                    <span>90 min to full day</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span>Virtual or on-site</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-accent" />
                    <span>5-50 participants</span>
                  </div>
                </div>

                <div className="animate-item opacity-0 flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/#contact">
                    <Button size="lg" className="group">
                      Book a Workshop
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link href="#formats">
                    <Button variant="secondary" size="lg">
                      View Formats
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Workshop Topics */}
        <section className="py-20 bg-surface/50">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Workshop Topics
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                We customize content based on your needs. Popular topics include:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {topics.map((topic) => (
                <Card key={topic.title} hover={true}>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-4">
                      <topic.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {topic.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* Workshop Formats */}
        <section id="formats" className="py-20">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Workshop Formats
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Choose the format that works best for your team
              </p>
            </div>

            <div
              ref={formatsRef}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {workshopFormats.map((format) => (
                <Card
                  key={format.title}
                  className={`format-card opacity-0 ${
                    format.highlight
                      ? "border-accent/50 shadow-lg shadow-accent/10"
                      : ""
                  }`}
                  hover={true}
                >
                  <CardContent className="p-8">
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                        format.highlight
                          ? "bg-accent/20 border border-accent/30"
                          : "bg-surface-light border border-border"
                      }`}
                    >
                      <format.icon
                        className={`w-7 h-7 ${
                          format.highlight ? "text-accent" : "text-primary"
                        }`}
                      />
                    </div>

                    <h3 className="text-2xl font-bold text-text-primary mb-1">
                      {format.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-accent mb-4">
                      <Clock className="w-4 h-4" />
                      {format.duration}
                    </div>

                    <p className="text-text-secondary mb-4">
                      {format.description}
                    </p>

                    <div className="mb-6">
                      <div className="text-3xl font-bold text-text-primary mb-1">
                        {format.price}
                      </div>
                      <div className="text-sm text-text-muted">
                        {format.capacity} • {format.format}
                      </div>
                    </div>

                    <ul className="space-y-2 mb-8">
                      {format.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-text-secondary"
                        >
                          <CheckCircle className="w-4 h-4 text-success" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <Link href="/#contact">
                      <Button
                        variant={format.highlight ? "default" : "secondary"}
                        className="w-full group"
                      >
                        Book This Workshop
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* Process */}
        <section className="py-20 bg-surface/50">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                How It Works
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                From booking to delivery in four simple steps
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {process.map((item, _index) => (
                <div key={item.step} className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Testimonials */}
        <section className="py-20">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Workshop Reviews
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
        <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <Container>
            <div className="text-center max-w-2xl mx-auto">
              <Calendar className="w-12 h-12 text-accent mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Ready to Book?
              </h2>
              <p className="text-text-secondary mb-8">
                Let&apos;s discuss your team&apos;s needs and create a customized workshop
                that delivers real results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/#contact">
                  <Button size="lg" className="group">
                    Schedule a Call
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/companies/team-training">
                  <Button variant="secondary" size="lg">
                    Explore Team Training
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
