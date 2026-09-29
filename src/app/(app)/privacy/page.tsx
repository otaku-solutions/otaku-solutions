"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { Shield, Mail } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";

export default function PrivacyPolicyPage() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    anime({
      targets: contentRef.current?.querySelectorAll(".animate-item"),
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
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[150px]" />

          <Container className="relative z-10">
            <div ref={contentRef} className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border mb-6">
                  <Shield className="w-4 h-4 text-accent" />
                  <span className="text-sm text-text-secondary">
                    Legal
                  </span>
                </div>

                <h1 className="animate-item opacity-0 text-4xl sm:text-5xl font-bold mb-6">
                  Privacy <span className="text-gradient">Policy</span>
                </h1>

                <p className="animate-item opacity-0 text-text-secondary">
                  Last updated: December 31, 2025
                </p>
              </div>

              <div className="animate-item opacity-0 prose prose-invert max-w-none">
                <div className="space-y-12">
                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Introduction
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      Otaku Solutions (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy.
                      This Privacy Policy explains how we collect, use, and safeguard your information when you
                      visit our website and use our services.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Information We Collect
                    </h2>
                    <p className="text-text-secondary leading-relaxed mb-4">
                      We collect information you provide directly to us, including:
                    </p>
                    <ul className="list-disc list-inside text-text-secondary space-y-2">
                      <li>Name and email address when you submit a contact form</li>
                      <li>Email address when you subscribe to our newsletter</li>
                      <li>Any additional information you choose to provide in messages</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      How We Use Your Information
                    </h2>
                    <p className="text-text-secondary leading-relaxed mb-4">
                      We use the information we collect to:
                    </p>
                    <ul className="list-disc list-inside text-text-secondary space-y-2">
                      <li>Respond to your inquiries and provide customer support</li>
                      <li>Send you updates about our courses and services (if you opted in)</li>
                      <li>Improve our website and services</li>
                      <li>Comply with legal obligations</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Data Security
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      We implement appropriate technical and organizational measures to protect your personal
                      information against unauthorized access, alteration, disclosure, or destruction. However,
                      no method of transmission over the internet is 100% secure, and we cannot guarantee
                      absolute security.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Third-Party Services
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      We may use third-party services for analytics, email delivery, and hosting. These services
                      may collect information about your use of our website. We encourage you to review the
                      privacy policies of any third-party services you interact with.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Your Rights
                    </h2>
                    <p className="text-text-secondary leading-relaxed mb-4">
                      Depending on your location, you may have certain rights regarding your personal information, including:
                    </p>
                    <ul className="list-disc list-inside text-text-secondary space-y-2">
                      <li>The right to access your personal data</li>
                      <li>The right to request correction of inaccurate data</li>
                      <li>The right to request deletion of your data</li>
                      <li>The right to opt out of marketing communications</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Changes to This Policy
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      We may update this Privacy Policy from time to time. We will notify you of any changes
                      by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
                    </p>
                  </section>

                  <section className="p-6 rounded-2xl bg-surface border border-border">
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Contact Us
                    </h2>
                    <p className="text-text-secondary leading-relaxed mb-4">
                      If you have any questions about this Privacy Policy, please contact us:
                    </p>
                    <a
                      href="mailto:hello@otakusolutions.com"
                      className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      hello@otakusolutions.com
                    </a>
                  </section>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
