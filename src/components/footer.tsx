"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Mail, ArrowUpRight, Activity, Shield, Terminal } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  legal: [
    { label: "PRIVACY_POLICY", href: "/privacy" },
    { label: "TERMS_OF_SERVICE", href: "/terms" },
  ]
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "X_CORP" },
  { icon: Linkedin, href: "#", label: "LINKEDIN" },
  { icon: Github, href: "#", label: "GITHUB_REPO" },
  { icon: Mail, href: "/#contact", label: "SMTP_RELAY" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface dark:bg-[#050505] border-t border-border/40 relative font-mono text-xs">
      {/* Decorative top bar */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <Container className="py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand & Status Section (Spans 4) */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-8">
            <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold tracking-tighter hover:text-primary transition-colors"
            >
              <Terminal className="w-5 h-5 text-primary" />
              <span>Otaku Solutions</span>
              <span className="animate-pulse text-accent">_</span>
            </Link>
              <p className="text-zinc-400 max-w-xs leading-relaxed opacity-70">
                Educate, Strategize, and Build. The one-stop shop to master and deploy the future AI & Automation stack.
              </p>
            </div>

            {/* System Status Widget */}
            <div className="border border-zinc-800 bg-zinc-900/50 p-3 rounded-sm w-full max-w-[280px]">
              <div className="flex items-center justify-between mb-2 pb-2 border-b border-zinc-800/50">
                <span className="text-zinc-500 text-[10px] tracking-widest uppercase">SYSTEM_METRICS</span>
                <Activity className="w-3 h-3 text-success animate-pulse" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className="text-zinc-400">STATUS</span>
                  <span className="text-success">OPERATIONAL</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-zinc-400">VERSION</span>
                  <span className="text-primary">2026</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-zinc-400">REGION</span>
                  <span className="text-zinc-100">Los Angeles</span>
                </div>
              </div>
            </div>
          </div>

          {/* Links Grid (Spans 8) */}
          <div className="lg:col-span-8 flex justify-end">
            {/* Socials */}
            <div>
              <h4 className="text-primary font-bold mb-6 flex items-center gap-2 text-[10px] tracking-widest uppercase">
                <Shield className="w-3 h-3" />
                NETWORK
              </h4>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="flex items-center gap-2 p-2 border border-zinc-800 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                      aria-label={social.label}
                    >
                      <social.icon className="w-3 h-3 text-zinc-400 group-hover:text-primary" />
                      <span className="text-[10px] text-zinc-400 group-hover:text-zinc-100">{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-zinc-800/50" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-zinc-500">
            <p className="text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
              COPYRIGHT © {currentYear} Otaku Solutions Inc. // ALL RIGHTS RESERVED
            </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-primary transition-colors flex items-center gap-1">
                {link.label}
                <ArrowUpRight className="w-2 h-2" />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}