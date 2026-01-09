"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import {
  ArrowRight,
  Users,
  Video,
  BookOpen,
  Headphones,
  CheckCircle,
  Star,
  
  
  BarChart3,
  MessageSquare,
  Zap,
  Award,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const packages = [
  {
    name: "Starter",
    description: "Perfect for small teams getting started with AI & automation",
    price: "$997",
    period: "/month",
    seats: "Up to 10 seats",
    features: [
      "Full async course library",
      "Monthly live workshop",
      "Community access",
      "Email support",
      "Progress tracking dashboard",
      "Completion certificates",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Professional",
    description: "For growing teams that need comprehensive training",
    price: "$2,497",
    period: "/month",
    seats: "Up to 25 seats",
    features: [
      "Everything in Starter",
      "Weekly live workshops",
      "Bi-weekly support calls",
      "Custom learning paths",
      "Admin dashboard & analytics",
      "Slack channel access",
      "Quarterly review sessions",
    ],
    cta: "Get Started",
    highlight: true,
  },
  {
    name: "Enterprise",
    description: "Tailored solutions for large organizations",
    price: "Custom",
    period: "",
    seats: "Unlimited seats",
    features: [
      "Everything in Professional",
      "Custom content development",
      "Dedicated success manager",
      "On-demand 1-on-1 support",
      "API access & integrations",
      "White-label options",
      "Executive reporting",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

const features = [
  {
    icon: BookOpen,
    title: "Async Course Library",
    description:
      "100+ video lessons covering automation tools, AI assistants, and workflow design.",
  },
  {
    icon: Video,
    title: "Live Workshops",
    description:
      "Regular live sessions covering new tools, techniques, and real-world use cases.",
  },
  {
    icon: Headphones,
    title: "Support Calls",
    description:
      "Scheduled calls with our experts to troubleshoot and optimize your automations.",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description:
      "Admin dashboard to monitor team progress and identify skill gaps.",
  },
  {
    icon: MessageSquare,
    title: "Community Access",
    description:
      "Private community to share learnings, ask questions, and network.",
  },
  {
    icon: Award,
    title: "Certifications",
    description:
      "Team members earn certificates upon completing training modules.",
  },
];

const testimonials = [
  {
    quote:
      "We enrolled our entire ops team. Within 3 months, they automated dozens of processes that were eating up hours every week.",
    author: "Amanda Foster",
    role: "VP Operations, CloudScale Inc.",
    avatar: "AF",
  },
  {
    quote:
      "The live workshops are incredibly valuable. Our team looks forward to them every week and always comes away with new ideas.",
    author: "Kevin Park",
    role: "Director of IT, TechForward",
    avatar: "KP",
  },
  {
    quote:
      "The admin dashboard makes it easy to track who's completed what. Great for reporting to leadership on our upskilling initiatives.",
    author: "Rachel Wong",
    role: "L&D Manager, GrowthWorks",
    avatar: "RW",
  },
];

export default function TeamTrainingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const packagesRef = useRef<HTMLDivElement>(null);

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
              targets: packagesRef.current?.querySelectorAll(".package-card"),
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

    if (packagesRef.current) {
      observer.observe(packagesRef.current);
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
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[150px]" />
          <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[120px]" />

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

                <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6 ml-4">
                  <Users className="w-4 h-4 text-accent" />
                  <span className="text-sm text-accent font-medium">
                    Subscription Packages
                  </span>
                </div>

                <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                  Team Training
                  <br />
                  <span className="text-gradient">That Scales</span>
                </h1>

                <p className="animate-item opacity-0 text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
                  Ongoing training for your teams with async courses, weekly
                  live workshops, and dedicated support. Keep your workforce
                  ahead of the curve.
                </p>

                <div className="animate-item opacity-0 flex flex-wrap justify-center gap-6 text-sm text-text-muted mb-8">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-accent" />
                    <span>100+ video lessons</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4 text-accent" />
                    <span>Weekly live workshops</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Headphones className="w-4 h-4 text-accent" />
                    <span>Expert support</span>
                  </div>
                </div>

                <div className="animate-item opacity-0 flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="#packages">
                    <Button size="lg" className="group">
                      View Packages
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link href="/#contact">
                    <Button variant="secondary" size="lg">
                      Talk to Sales
                    </Button>
                  </Link>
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
              <p className="text-text-secondary max-w-2xl mx-auto">
                Everything your team needs to master automation and AI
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

        {/* Pricing Packages */}
        <section id="packages" className="py-20">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Choose Your Package
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Flexible plans that grow with your team
              </p>
            </div>

            <div
              ref={packagesRef}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
            >
              {packages.map((pkg) => (
                <Card
                  key={pkg.name}
                  className={`package-card opacity-0 ${
                    pkg.highlight
                      ? "border-accent/50 shadow-lg shadow-accent/10"
                      : ""
                  }`}
                  hover={true}
                >
                  <CardContent className="p-8">
                    {pkg.highlight && (
                      <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs text-accent font-medium mb-4">
                        <Zap className="w-3 h-3" />
                        Most Popular
                      </div>
                    )}

                    <h3 className="text-2xl font-bold text-text-primary mb-2">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-text-muted mb-4">
                      {pkg.description}
                    </p>

                    <div className="mb-2">
                      <span className="text-4xl font-bold text-text-primary">
                        {pkg.price}
                      </span>
                      <span className="text-text-muted">{pkg.period}</span>
                    </div>
                    <p className="text-sm text-accent mb-6">{pkg.seats}</p>

                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm text-text-secondary"
                        >
                          <CheckCircle className="w-4 h-4 text-success mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link href="/#contact">
                      <Button
                        variant={pkg.highlight ? "default" : "secondary"}
                        className="w-full group"
                      >
                        {pkg.cta}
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
                What Teams Are Saying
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
              <Users className="w-12 h-12 text-accent mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Ready to Upskill Your Team?
              </h2>
              <p className="text-text-secondary mb-8">
                Get started with team training today. We&apos;ll help you choose the
                right package for your needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/#contact">
                  <Button size="lg" className="group">
                    Talk to Sales
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/companies">
                  <Button variant="secondary" size="lg">
                    View All Solutions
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
