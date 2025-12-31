"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import anime from "animejs";
import { Send, Mail, MapPin, Phone, CheckCircle, Calendar } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Container } from "@/components/ui/container";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@otakusolutions.ai",
    href: "mailto:hello@otakusolutions.ai",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "San Francisco, CA",
    href: "#",
  },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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
              easing: "easeOutCubic",
            });

            // Animate form card - slide from left with scale
            anime({
              targets: formCardRef.current,
              opacity: [0, 1],
              translateX: [-40, 0],
              scale: [0.98, 1],
              duration: 700,
              delay: 250,
              easing: "easeOutCubic",
            });

            // Animate form elements inside with stagger
            setTimeout(() => {
              anime({
                targets: formCardRef.current?.querySelectorAll(".form-field"),
                opacity: [0, 1],
                translateY: [15, 0],
                delay: anime.stagger(60),
                duration: 400,
                easing: "easeOutCubic",
              });
            }, 400);

            // Animate info cards - slide from right with stagger
            anime({
              targets: infoRef.current?.querySelectorAll(".info-card"),
              opacity: [0, 1],
              translateX: [40, 0],
              scale: [0.98, 1],
              delay: anime.stagger(100, { start: 350 }),
              duration: 600,
              easing: "easeOutCubic",
            });

            // Animate icons with pop effect
            setTimeout(() => {
              anime({
                targets: infoRef.current?.querySelectorAll(".info-icon"),
                opacity: [0, 1],
                scale: [0.5, 1],
                delay: anime.stagger(80),
                duration: 400,
                easing: "easeOutBack",
              });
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Animate success state
    anime({
      targets: formCardRef.current?.querySelector(".success-message"),
      opacity: [0, 1],
      scale: [0.9, 1],
      duration: 500,
      easing: "easeOutBack",
    });

    // Reset form
    if (formRef.current) {
      formRef.current.reset();
    }

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section ref={sectionRef} id="contact" className="py-24 relative">
      {/* Background Effect */}
      <div className="absolute inset-0 gradient-bg opacity-50" />

      {/* Subtle gradient orbs */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full blur-[140px] pointer-events-none opacity-15"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.12) 0%, transparent 70%)",
        }}
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="glow" className="header-item mb-4 opacity-0">
            Get In Touch
          </Badge>
          <h2 className="header-item text-4xl sm:text-5xl font-bold text-text-primary mb-6 opacity-0">
            Let's Start Your AI Journey
          </h2>
          <p className="header-item text-lg text-text-secondary opacity-0">
            Ready to transform your business with AI? Get in touch with our team
            and let's discuss how we can help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <Card
            variant="default"
            hover={true}
            className="opacity-0 transform-gpu"
            ref={formCardRef}
          >
            <form ref={formRef} onSubmit={handleSubmit}>
              {isSubmitted ? (
                <CardContent className="p-8">
                  <div className="success-message flex flex-col items-center justify-center py-12 text-center opacity-0">
                    <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-success" />
                    </div>
                    <CardTitle className="text-xl mb-2">Message Sent!</CardTitle>
                    <CardDescription>
                      We'll get back to you within 24 hours.
                    </CardDescription>
                  </div>
                </CardContent>
              ) : (
                <>
                  <CardHeader>
                    <CardTitle className="text-xl">Send us a message</CardTitle>
                    <CardDescription>
                      Fill out the form below and we'll get back to you shortly.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="form-field grid grid-cols-1 sm:grid-cols-2 gap-6 opacity-0">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          placeholder="John Doe"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@company.com"
                          required
                        />
                      </div>
                    </div>
                    <div className="form-field opacity-0 space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        placeholder="Your Company"
                      />
                    </div>
                    <div className="form-field opacity-0 space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        placeholder="How can we help?"
                        required
                      />
                    </div>
                    <div className="form-field opacity-0 space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your project..."
                        rows={5}
                        required
                      />
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full group form-field opacity-0"
                      isLoading={isSubmitting}
                    >
                      <Send className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:translate-x-1" />
                      Send Message
                    </Button>
                  </CardFooter>
                </>
              )}
            </form>
          </Card>

          {/* Contact Info */}
          <div ref={infoRef} className="space-y-6">
            {/* Info Cards */}
            {contactInfo.map((info) => (
              <a key={info.label} href={info.href} className="block">
                <Card
                  variant="default"
                  hover={true}
                  className="info-card opacity-0 group"
                >
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="info-icon w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/15 opacity-0">
                      <info.icon className="w-6 h-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <div>
                      <div className="text-sm text-text-muted mb-1 transition-colors duration-300 group-hover:text-accent">
                        {info.label}
                      </div>
                      <div className="text-lg text-text-primary font-medium transition-colors duration-300 group-hover:text-primary">
                        {info.value}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}

            {/* Schedule Call Card */}
            <Card
              variant="elevated"
              className="info-card opacity-0 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 hover:border-primary/40"
            >
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <Badge variant="accent">Free Consultation</Badge>
                </div>
                <CardTitle>Schedule a Call</CardTitle>
                <CardDescription>
                  Prefer to talk? Book a free 30-minute consultation with one of our
                  AI experts.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="outline" className="group">
                  Book a Meeting
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
