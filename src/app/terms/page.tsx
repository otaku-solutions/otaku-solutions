"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { FileText, Mail } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";

export default function TermsOfServicePage() {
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
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[150px]" />

          <Container className="relative z-10">
            <div ref={contentRef} className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <div className="animate-item opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border mb-6">
                  <FileText className="w-4 h-4 text-accent" />
                  <span className="text-sm text-text-secondary">
                    Legal
                  </span>
                </div>

                <h1 className="animate-item opacity-0 text-4xl sm:text-5xl font-bold mb-6">
                  Terms of <span className="text-gradient">Service</span>
                </h1>

                <p className="animate-item opacity-0 text-text-secondary">
                  Last updated: December 31, 2025
                </p>
              </div>

              <div className="animate-item opacity-0 prose prose-invert max-w-none">
                <div className="space-y-12">
                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Acceptance of Terms
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      By accessing and using the Otaku Solutions website and services, you agree to be bound
                      by these Terms of Service. If you do not agree to these terms, please do not use our
                      services.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Services Description
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      Otaku Solutions provides automation and AI training programs, courses, workshops, and
                      related educational content. Our services are designed to help individuals and
                      organizations master automation tools and artificial intelligence technologies.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      User Responsibilities
                    </h2>
                    <p className="text-text-secondary leading-relaxed mb-4">
                      When using our services, you agree to:
                    </p>
                    <ul className="list-disc list-inside text-text-secondary space-y-2">
                      <li>Provide accurate and complete information</li>
                      <li>Use our services only for lawful purposes</li>
                      <li>Not share or redistribute course materials without permission</li>
                      <li>Respect the intellectual property rights of Otaku Solutions and others</li>
                      <li>Not attempt to gain unauthorized access to our systems</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Intellectual Property
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      All content on this website, including but not limited to text, graphics, logos, images,
                      course materials, and software, is the property of Otaku Solutions or its content
                      suppliers and is protected by intellectual property laws. You may not reproduce,
                      distribute, or create derivative works without our express written consent.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Disclaimer of Warranties
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      Our services are provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind,
                      either express or implied. We do not guarantee that our services will be uninterrupted,
                      error-free, or completely secure. Results from our training programs may vary based on
                      individual effort and circumstances.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Limitation of Liability
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      To the maximum extent permitted by law, Otaku Solutions shall not be liable for any
                      indirect, incidental, special, consequential, or punitive damages arising from your
                      use of our services. Our total liability shall not exceed the amount you paid for the
                      specific service giving rise to the claim.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Termination
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      We reserve the right to suspend or terminate your access to our services at any time,
                      with or without cause, and with or without notice. Upon termination, your right to use
                      our services will immediately cease.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Governing Law
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      These Terms of Service shall be governed by and construed in accordance with applicable
                      laws. Any disputes arising from these terms or your use of our services shall be resolved
                      through appropriate legal channels.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Changes to Terms
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      We reserve the right to modify these Terms of Service at any time. Changes will be
                      effective immediately upon posting to this page. Your continued use of our services
                      after any changes constitutes acceptance of the new terms.
                    </p>
                  </section>

                  <section className="p-6 rounded-2xl bg-surface border border-border">
                    <h2 className="text-2xl font-bold text-text-primary mb-4">
                      Contact Us
                    </h2>
                    <p className="text-text-secondary leading-relaxed mb-4">
                      If you have any questions about these Terms of Service, please contact us:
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
