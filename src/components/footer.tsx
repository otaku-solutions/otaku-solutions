"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Mail, Terminal } from "lucide-react";
import { Container } from "@/components/ui/container";

const footerLinks = {
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ]
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Mail, href: "/#contact", label: "Contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-zinc-900 relative">
      <Container className="py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">

          {/* Brand Section */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold tracking-tight hover:opacity-70 transition-opacity"
            >
              <Terminal className="w-5 h-5 text-white" />
              <span className="text-white">Otaku Solutions</span>
            </Link>
            <p className="text-zinc-400 max-w-sm leading-relaxed">
              Educate, Strategize, and Build. The one-stop shop to master and deploy the future AI & Automation stack.
            </p>
          </div>

          {/* Socials */}
          <div className="lg:col-span-6 flex justify-end">
            <div className="flex flex-col space-y-6">
              <h4 className="text-white font-semibold text-sm">
                Connect
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors flex items-center justify-center group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-900">
          {/* Bottom Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
            <p>
              © {currentYear} Otaku Solutions Inc. All rights reserved.
            </p>
            <div className="flex gap-8">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
