"use client";

import Link from "next/link";
import { Zap, Github, Twitter, Linkedin, Mail } from "lucide-react";
import { Container } from "@/components/ui/container";

const footerLinks = {
  individual: [
    { label: "All Courses", href: "/individual" },
    { label: "Starter (Free)", href: "/individual/starter" },
    { label: "Operator", href: "/individual/operator" },
    { label: "Builder", href: "/individual/builder" },
  ],
  company: [
    { label: "For Companies", href: "/companies" },
    { label: "AI-First Program", href: "/companies/ai-first" },
    { label: "Team Training", href: "/companies/team-training" },
    { label: "Custom Workshops", href: "/companies/workshops" },
  ],
  resources: [
    { label: "Resources Hub", href: "/resources" },
    { label: "Blog", href: "/resources" },
    { label: "Tutorials", href: "/resources" },
    { label: "Tools", href: "/resources" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Mail, href: "/#contact", label: "Email" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface/50 border-t border-border relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[200px] pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)" }}
      />

      <Container className="py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold text-text-primary mb-4 group"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.3)] group-hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-shadow">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span>Otaku</span>
              <span className="text-text-muted font-normal">Solutions</span>
            </Link>
            <p className="text-text-secondary mb-6 max-w-sm leading-relaxed">
              Master automation and AI with expert-led training programs.
              Transform your productivity and build the future of work.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-surface-light border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/50 hover:bg-primary/5 hover:shadow-[0_0_15px_rgba(99,102,241,0.15)] transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Individual */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Individual</h4>
            <ul className="space-y-3">
              {footerLinks.individual.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-sm">
            &copy; {currentYear} Otaku Solutions. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-text-muted">
            <Link href="/privacy" className="hover:text-text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
