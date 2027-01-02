import { LegalPage } from "@/components/site/legal/legal-page";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Terms of Service | Otaku Solutions" },
  description: "The rules for using our website, member portal, programs and services.",
  alternates: { canonical: "/terms" },
};

/** Figma "Page · Terms" — Desktop 429:7273 · Phone 431:11409. */
export default function TermsPage() {
  return (
    <LegalPage
      current="terms"
      title="Terms of Service"
      intro="The rules for using our website, member portal, programs and services."
      sections={[
        {
          id: "agreeing",
          title: "Agreeing to these terms",
          body: (
            <p>
              By using otakusolutions.io, our member portal or any of our programs and services, you
              agree to these terms. If you don’t agree, please don’t use them.
            </p>
          ),
        },
        {
          id: "what-we-offer",
          title: "What we offer",
          body: (
            <>
              <p>
                Otaku Solutions is a technology firm that educates, consults, and develops internal
                tools and automated workflows for businesses and organizations. That includes our
                team programs (AI Education, AI Cowork, AI Automation and Production-Ready Agents),
                the Membership, the live Cohort, Workshops, Otaku for Teams, Services and the
                Retainer.
              </p>
              <p>
                Work for companies is also covered by the proposal or agreement you sign. If that
                agreement conflicts with these terms, the signed agreement wins.
              </p>
            </>
          ),
        },
        {
          id: "your-account",
          title: "Your account",
          body: (
            <ul>
              <li>Give us accurate information.</li>
              <li>
                Keep your login to yourself. An account is for one person, unless your plan covers a
                team.
              </li>
              <li>You’re responsible for what happens under your account.</li>
            </ul>
          ),
        },
        {
          id: "payments",
          title: "Payments and renewals",
          body: (
            <p>
              Prices are shown on each offer’s page before you buy. The Membership renews at the end
              of each billing period until you cancel. You can cancel any time and keep access until
              the end of the period you’ve paid for. Refunds follow our{" "}
              <Link href="/refunds">Refund Policy</Link>.
            </p>
          ),
        },
        {
          id: "using-our-materials",
          title: "Using our materials",
          body: (
            <ul>
              <li>
                Lessons, templates and recordings are for your own use, or your team’s use under a
                team plan.
              </li>
              <li>Don’t resell, republish or share your login to our materials.</li>
              <li>What you build with what you learn is yours.</li>
            </ul>
          ),
        },
        {
          id: "community",
          title: "Community and live sessions",
          body: (
            <p>
              Be respectful in live sessions and in the member community. We may remove posts, or
              members, that harass others, spam or break the law.
            </p>
          ),
        },
        {
          id: "intellectual-property",
          title: "Intellectual property",
          body: (
            <p>
              All content on this website and in our programs, including text, graphics, logos,
              images, course materials and software, belongs to Otaku Solutions or its content
              suppliers and is protected by intellectual property law. You may not copy, distribute
              or make derivative works from it without our written permission.
            </p>
          ),
        },
        {
          id: "no-guarantees",
          title: "No guarantees",
          body: (
            <p>
              We teach and build carefully, but results depend on your effort, your tools and your
              business. Our services are provided “as is” and “as available”. We don’t guarantee
              specific results or uninterrupted access. AI tools can make mistakes, so check their
              output before you rely on it.
            </p>
          ),
        },
        {
          id: "limitation-of-liability",
          title: "Limitation of liability",
          body: (
            <p>
              To the extent the law allows, Otaku Solutions is not liable for indirect, incidental,
              special, consequential or punitive damages from your use of our services. Our total
              liability is limited to the amount you paid for the specific service the claim is
              about.
            </p>
          ),
        },
        {
          id: "ending-access",
          title: "Ending access",
          body: (
            <p>
              You can stop using our services at any time. We may suspend or end your access if you
              break these terms.
            </p>
          ),
        },
        {
          id: "governing-law",
          title: "Governing law",
          body: <p>These terms are governed by the laws of the State of California, USA.</p>,
        },
        {
          id: "changes",
          title: "Changes to these terms",
          body: (
            <p>
              We may update these terms. Changes take effect when they’re posted on this page, and
              the date at the top will change. If you keep using our services after that, you accept
              the new terms.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact us",
          body: (
            <p>
              Questions about these terms:{" "}
              <a href="mailto:hello@otakusolutions.io">hello@otakusolutions.io</a>
            </p>
          ),
        },
      ]}
    />
  );
}
