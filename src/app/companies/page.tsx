"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import {
  ArrowRight,
  Building2,
  Users,
  
  Rocket,
  Calendar,
  CheckCircle,
  Star,
  TrendingUp,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const offerings = [
  {
    title: "AI-First Program",
    subtitle: "Enterprise Transformation",
    description:
      "A comprehensive program to transition your entire organization to AI-first operations. Strategic consulting, implementation, and ongoing support.",
    icon: Rocket,
    href: "/companies/ai-first",
    features: [
      "AI readiness assessment",
      "Custom implementation roadmap",
      "Executive workshops",
      "Change management support",
    ],
    cta: "Learn More",
    highlight: true,
  },
  {
    title: "Team Training",
    subtitle: "Subscription Packages",
    description:
      "Ongoing training for your teams with async courses, weekly live workshops, and dedicated support. Keep your workforce ahead of the curve.",
    icon: Users,
    href: "/companies/team-training",
    features: [
      "Async course library",
      "Weekly live workshops",
      "Bi-weekly support calls",
      "Progress tracking",
    ],
    cta: "View Packages",
    highlight: false,
  },
  {
    title: "Custom Workshops",
    subtitle: "Tailored Sessions",
    description:
      "From 90-minute intro sessions to full-day deep dives. Virtual or on-site workshops customized for your team&apos;s specific challenges.",
    icon: Calendar,
    href: "/companies/workshops",
    features: [
      "Customized content",
      "Virtual or on-site",
      "90 min to full day",
      "Hands-on exercises",
    ],
    cta: "Book Workshop",
    highlight: false,
  },
];

const stats = [
  { value: "50+", label: "Companies Trained" },
  { value: "5,000+", label: "Professionals Upskilled" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "10x", label: "Average ROI" },
];

const testimonials = [
  {
    quote:
      "The team training program transformed how our entire operations team works. We&apos;ve automated 60% of our repetitive tasks.",
    author: "Michael Chen",
    role: "COO, TechScale Inc.",
    avatar: "MC",
  },
  {
    quote:
      "The workshop was exactly what we needed. In one day, our team built three production-ready automations.",
    author: "Sarah Johnson",
    role: "VP Operations, GrowthCo",
    avatar: "SJ",
  },
  {
    quote:
      "Otaku Solutions helped us transition to AI-first operations. The ROI was visible within the first month.",
    author: "David Park",
    role: "CEO, Innovate Labs",
    avatar: "DP",
  },
];

const logos = [
  "TechCorp",
  "InnovateCo",
  "ScaleUp",
  "GrowthLabs",
  "FutureTech",
  "NextGen",
];

export default function CompaniesPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const offeringsRef = useRef<HTMLDivElement>(null);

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
              targets: offeringsRef.current?.querySelectorAll(".offering-card"),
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

    if (offeringsRef.current) {
      observer.observe(offeringsRef.current);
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
                <Building2 className="w-4 h-4 text-accent" />
                <span className="text-sm text-text-secondary">
                  Enterprise Solutions
                </span>
              </div>

              <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                Upskill Your Teams in{" "}
                <span className="text-gradient">Automation & AI</span>
              </h1>

              <p className="animate-item opacity-0 text-xl text-text-secondary mb-8">
                From custom workshops to comprehensive training programs, we help
                companies transition to AI-first operations and unlock new levels
                of productivity.
              </p>

              <div className="animate-item opacity-0 flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link href="/companies/ai-first">
                  <Button size="lg" className="group">
                    Explore Programs
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/#contact">
                  <Button variant="secondary" size="lg">
                    Contact Sales
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="animate-item opacity-0 grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-bold text-text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-text-muted">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Trusted By */}
        <section className="py-12 border-y border-border bg-surface/30">
          <Container>
            <p className="text-center text-sm text-text-muted mb-6">
              Trusted by innovative companies
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              {logos.map((logo) => (
                <div
                  key={logo}
                  className="text-text-muted/50 font-semibold text-lg"
                >
                  {logo}
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Offerings */}
        <section className="py-20">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Training Solutions for Every Need
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Whether you need to transform your entire organization or upskill
                a specific team, we have the right solution.
              </p>
            </div>

            <div
              ref={offeringsRef}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {offerings.map((offering) => (
                <Card
                  key={offering.title}
                  className={`offering-card opacity-0 ${
                    offering.highlight
                      ? "border-primary/50 shadow-lg shadow-primary/10"
                      : ""
                  }`}
                  hover={true}
                >
                  <CardContent className="p-8">
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                        offering.highlight
                          ? "bg-primary/20 border border-primary/30"
                          : "bg-surface-light border border-border"
                      }`}
                    >
                      <offering.icon
                        className={`w-7 h-7 ${
                          offering.highlight ? "text-primary" : "text-accent"
                        }`}
                      />
                    </div>

                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-text-primary mb-1">
                        {offering.title}
                      </h3>
                      <p className="text-sm text-accent">{offering.subtitle}</p>
                    </div>

                    <p className="text-text-secondary mb-6">
                      {offering.description}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {offering.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm text-text-secondary"
                        >
                          <CheckCircle className="w-4 h-4 text-success" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link href={offering.href}>
                      <Button
                        variant={offering.highlight ? "default" : "secondary"}
                        className="w-full group"
                      >
                        {offering.cta}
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
                What Companies Say
              </h2>
              <p className="text-text-secondary">
                See how we&apos;ve helped organizations transform their operations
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

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <Container>
            <div className="text-center max-w-2xl mx-auto">
              <TrendingUp className="w-12 h-12 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Ready to Transform Your Team?
              </h2>
              <p className="text-text-secondary mb-8">
                Let&apos;s discuss how we can help your organization harness the power
                of automation and AI.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/#contact">
                  <Button size="lg" className="group">
                    Schedule a Call
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/companies/workshops">
                  <Button variant="secondary" size="lg">
                    Book a Workshop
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
