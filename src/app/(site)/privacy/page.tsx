import { LegalPage } from "@/components/site/legal/legal-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Otaku Solutions" },
  description:
    "What personal information we collect, why we collect it, and what you can do about it.",
  alternates: { canonical: "/privacy" },
};

/** Figma "Page · Privacy" — Desktop 429:7167 · Phone 431:11315. */
export default function PrivacyPage() {
  return (
    <LegalPage
      current="privacy"
      title="Privacy Policy"
      intro="What personal information we collect, why we collect it, and what you can do about it."
      sections={[
        {
          id: "who-we-are",
          title: "Who we are",
          body: (
            <p>
              Otaku Solutions runs otakusolutions.io, our member portal and our checkout. This
              policy covers all three.
            </p>
          ),
        },
        {
          id: "what-we-collect",
          title: "What we collect",
          body: (
            <ul>
              <li>
                Contact details you give us (name, email, company) when you join a waitlist, book a
                call, sign up for a free course or contact us.
              </li>
              <li>
                Purchase details when you buy, such as what you bought and your billing name and
                address. Card payments are handled by Stripe; we never see or store your full card
                number.
              </li>
              <li>
                Your account and course activity in the member portal, such as lessons completed and
                the posts and comments you make.
              </li>
              <li>
                Email activity: whether our emails are delivered, opened or clicked, so we can send
                less of what you don’t want.
              </li>
              <li>
                Basic site usage (pages visited, device type, rough location from your IP address)
                through privacy-friendly analytics that doesn’t use cookies.
              </li>
            </ul>
          ),
        },
        {
          id: "how-we-use-it",
          title: "How we use it",
          body: (
            <>
              <ul>
                <li>To run the programs, cohort, membership and services you signed up for.</li>
                <li>To reply to you and to book calls.</li>
                <li>
                  To send the emails you asked for: waitlist updates, course emails, and our
                  newsletter if you opted in.
                </li>
                <li>To see which pages help people and improve them.</li>
                <li>To meet legal, tax and accounting obligations.</li>
              </ul>
              <p>
                We don’t sell your personal information, and we don’t use it for third-party
                advertising.
              </p>
            </>
          ),
        },
        {
          id: "who-we-share-it-with",
          title: "Who we share it with",
          body: (
            <>
              <p>
                Only the service providers that help us run the business, and only what each one
                needs:
              </p>
              <ul>
                <li>Stripe, for payments.</li>
                <li>Amazon Web Services (Amazon SES), for sending email.</li>
                <li>
                  Our hosting providers, for the servers that run the website, portal and CRM.
                </li>
              </ul>
              <p>We may also share information when the law requires it.</p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies",
          body: (
            <p>
              The site only uses cookies it needs to work, such as keeping you signed in to the
              member portal and remembering your checkout cart. Our analytics doesn’t use cookies.
              If we ever add cookies for anything else, we’ll ask you first.
            </p>
          ),
        },
        {
          id: "how-long-we-keep-it",
          title: "How long we keep it",
          body: (
            <p>
              We keep your information while you’re a customer, a member or on one of our lists.
              After that, we keep only what we need for legal, tax or accounting reasons. You can
              ask us to delete it at any time.
            </p>
          ),
        },
        {
          id: "your-choices-and-rights",
          title: "Your choices and rights",
          body: (
            <>
              <p>You can ask us to:</p>
              <ul>
                <li>show you the information we hold about you;</li>
                <li>correct it;</li>
                <li>delete it;</li>
                <li>stop or limit how we use it.</li>
              </ul>
              <p>
                Every email has an unsubscribe link at the bottom. Email us and we’ll reply within
                30 days. Depending on where you live (for example the EU, the UK or California),
                local law may give you further rights.
              </p>
            </>
          ),
        },
        {
          id: "children",
          title: "Children",
          body: (
            <p>
              Our services are for adults. We don’t knowingly collect information from anyone under
              16.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: (
            <p>
              If we change this policy, we’ll update this page and the date at the top. If a change
              is significant, we’ll also tell customers by email.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact us",
          body: (
            <p>
              Questions or requests about your information:{" "}
              <a href="mailto:privacy@otakusolutions.io">privacy@otakusolutions.io</a>
            </p>
          ),
        },
      ]}
    />
  );
}
