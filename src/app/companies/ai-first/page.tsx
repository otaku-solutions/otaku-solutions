"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import anime from "animejs";
import {
  ArrowRight,
  Rocket,
  Target,
  Compass,
  Users,
  BarChart3,
  Shield,
  CheckCircle,
  Star,
  Calendar,
  Clock,
  Building2,
  Lightbulb,
  TrendingUp,
  Layers,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

const phases = [
  {
    number: "01",
    title: "Discovery & Assessment",
    duration: "2-4 weeks",
    description:
      "We analyze your current operations, identify automation opportunities, and assess AI readiness across your organization.",
    deliverables: [
      "AI readiness scorecard",
      "Opportunity mapping report",
      "Technology audit",
      "ROI projections",
    ],
    icon: Compass,
  },
  {
    number: "02",
    title: "Strategy & Roadmap",
    duration: "2-3 weeks",
    description:
      "We develop a customized transformation roadmap aligned with your business goals and technical capabilities.",
    deliverables: [
      "Transformation roadmap",
      "Technology recommendations",
      "Resource planning",
      "Risk mitigation plan",
    ],
    icon: Target,
  },
  {
    number: "03",
    title: "Pilot Implementation",
    duration: "4-8 weeks",
    description:
      "We implement high-impact automation and AI solutions in selected departments to prove value and build momentum.",
    deliverables: [
      "Pilot projects deployed",
      "Success metrics dashboard",
      "Team training",
      "Documentation",
    ],
    icon: Rocket,
  },
  {
    number: "04",
    title: "Scale & Optimize",
    duration: "Ongoing",
    description:
      "We help you scale successful pilots across the organization while continuously optimizing for better results.",
    deliverables: [
      "Company-wide rollout",
      "Advanced training",
      "Performance optimization",
      "Continuous improvement",
    ],
    icon: TrendingUp,
  },
];

const benefits = [
  {
    icon: BarChart3,
    title: "Measurable ROI",
    description:
      "Average 10x return on investment within the first year of implementation.",
  },
  {
    icon: Clock,
    title: "Time Savings",
    description:
      "Reduce manual tasks by 60-80% across key business processes.",
  },
  {
    icon: Users,
    title: "Team Empowerment",
    description:
      "Upskill your workforce to leverage AI tools effectively and safely.",
  },
  {
    icon: Shield,
    title: "Risk Mitigation",
    description:
      "Implement AI governance frameworks to ensure compliance and security.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Culture",
    description:
      "Foster a culture of continuous improvement and technological innovation.",
  },
  {
    icon: Layers,
    title: "Scalable Systems",
    description:
      "Build automation infrastructure that grows with your business needs.",
  },
];

const testimonials = [
  {
    quote:
      "The AI-First program completely transformed how we operate. Our team now handles 3x the workload with the same resources.",
    author: "Jennifer Martinez",
    role: "CTO, Enterprise Solutions Inc.",
    avatar: "JM",
  },
  {
    quote:
      "The structured approach and expert guidance made our AI transformation smooth and successful. Best investment we&apos;ve made.",
    author: "Robert Chen",
    role: "CEO, ScaleUp Technologies",
    avatar: "RC",
  },
];

export default function AIFirstPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const phasesRef = useRef<HTMLDivElement>(null);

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
              targets: phasesRef.current?.querySelectorAll(".phase-card"),
              opacity: [0, 1],
              translateX: [-50, 0],
              delay: anime.stagger(200),
              duration: 800,
              easing: "easeOutExpo",
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    if (phasesRef.current) {
      observer.observe(phasesRef.current);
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
            <div ref={heroRef} className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <Link
                  href="/companies"
                  className="animate-item opacity-0 inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-secondary transition-colors mb-6"
                >
                  <ArrowRight className="w-4 h-4 rotate-180" />
                  Back to Companies
                </Link>

                <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 ml-4">
                  <Rocket className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary font-medium">
                    Enterprise Transformation
                  </span>
                </div>

                <h1 className="animate-item opacity-0 text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                  AI-First Program
                  <br />
                  <span className="text-gradient">Transform Your Business</span>
                </h1>

                <p className="animate-item opacity-0 text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
                  A comprehensive program to transition your entire organization
                  to AI-first operations. Strategic consulting, implementation,
                  and ongoing support.
                </p>

                <div className="animate-item opacity-0 flex flex-wrap justify-center gap-6 text-sm text-text-muted mb-8">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>3-6 month program</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span>Dedicated team</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    <span>Enterprise-grade</span>
                  </div>
                </div>

                <div className="animate-item opacity-0 flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/#contact">
                    <Button size="lg" className="group">
                      Schedule Discovery Call
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link href="/companies/workshops">
                    <Button variant="secondary" size="lg">
                      Start with a Workshop
                    </Button>
                  </Link>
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
                Why Go AI-First?
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Organizations that embrace AI-first operations gain significant
                competitive advantages
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit) => (
                <Card key={benefit.title} hover={true}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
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

        {/* Program Phases */}
        <section className="py-20">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                The Transformation Journey
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Our proven methodology ensures successful AI adoption at every
                stage
              </p>
            </div>

            <div ref={phasesRef} className="max-w-4xl mx-auto space-y-8">
              {phases.map((phase, _index) => (
                <Card
                  key={phase.number}
                  className="phase-card opacity-0 overflow-hidden"
                  hover={true}
                >
                  <CardContent className="p-0">
                    <div className="flex flex-col lg:flex-row">
                      <div className="lg:w-1/3 p-6 bg-gradient-to-br from-primary/10 to-accent/10 flex flex-col justify-center">
                        <div className="text-5xl font-bold text-primary/30 mb-2">
                          {phase.number}
                        </div>
                        <h3 className="text-xl font-bold text-text-primary mb-2">
                          {phase.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-accent">
                          <Clock className="w-4 h-4" />
                          {phase.duration}
                        </div>
                      </div>
                      <div className="lg:w-2/3 p-6">
                        <p className="text-text-secondary mb-4">
                          {phase.description}
                        </p>
                        <h4 className="text-sm font-semibold text-text-primary mb-3">
                          Key Deliverables:
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {phase.deliverables.map((deliverable) => (
                            <li
                              key={deliverable}
                              className="flex items-center gap-2 text-sm text-text-secondary"
                            >
                              <CheckCircle className="w-4 h-4 text-success" />
                              {deliverable}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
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
                Transformation Success Stories
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <Card key={index} hover={true}>
                  <CardContent className="p-8">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-accent text-accent"
                        />
                      ))}
                    </div>
                    <p className="text-lg text-text-secondary mb-6">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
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
              <Rocket className="w-12 h-12 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Ready to Transform?
              </h2>
              <p className="text-text-secondary mb-8">
                Schedule a discovery call to discuss how the AI-First program
                can transform your organization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/#contact">
                  <Button size="lg" className="group">
                    Schedule Discovery Call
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
