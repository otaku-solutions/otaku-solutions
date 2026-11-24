import { ButtonLink } from "@/components/site/button";
import { EXTERNAL, PARTNERSHIP_CALL_URL } from "@/components/site/nav-data";
import { ProgramHero } from "@/components/site/program/program-hero";
import { ProgramQuestions } from "@/components/site/program/program-questions";
import { PageTurn } from "@/components/site/program/program-sections";
import { EngagementSteps, IndexCards } from "@/components/site/services/services-sections";
import { PhoneBar } from "@/components/site/site-header";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import { IconCards } from "@/components/site/teams/teams-sections";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Partner with Otaku | Otaku Solutions" },
  description:
    "Affiliates sell products, partners refer business, strategic partners build business together. Earn 25–30% as an affiliate or 40% as a partner. By application.",
  alternates: { canonical: "/partners" },
};

const I = (name: string) => `/site/icons/${name}.svg`;

/**
 * Figma "Page · Partners" — Desktop 479:7558. Rates and rules follow the Affiliate &
 * Partner Program Implementation Blueprint v1.
 */
export default function PartnersPage() {
  return (
    <>
      <PhoneBar />
      <ProgramHero
        motion="partners"
        eyebrow="PARTNERS"
        title="Partner with Otaku"
        tagline={[
          "Affiliates sell products. Partners refer business.",
          "Strategic Partners build business together.",
        ]}
        intro="We teach, consult on and build AI automation. If your audience or your clients need that, there’s a way to work with us that fits, and you’re paid for what you actually bring."
        stamps={["AFFILIATES", "PARTNERS", "STRATEGIC PARTNERS"]}
        membershipLink={false}
        cta={
          <div className="flex w-full flex-col items-start gap-2.5">
            <ButtonLink href="#apply" className="w-full px-6 sm:w-auto">
              Apply to join →
            </ButtonLink>
            <p className="text-body-s">By application. We’re starting with a small group.</p>
          </div>
        }
      />
      <main id="main">
        <IconCards
          eyebrow="THREE WAYS TO WORK WITH US"
          title="Pick the one that fits."
          intro="Each one works differently, so the way you’re paid matches what you bring."
          cards={[
            {
              icon: I("radio-cream"),
              motion: "partners/affiliate",
              title: "Affiliate",
              body: "You have an audience: a channel, newsletter or community. Share the Membership and the Live cohort, and earn on the sales you send.",
            },
            {
              icon: I("briefcase-cream"),
              motion: "partners/partner",
              title: "Partner",
              body: "You have clients: an agency, consultancy, dev shop or IT provider. Introduce clients who need automation or AI, and earn when they become customers.",
            },
            {
              icon: I("messages-square-cream"),
              motion: "partners/strategic",
              title: "Strategic Partner",
              body: "You want to build business together: co-selling, white-label delivery, subcontracting or ongoing implementation work, on terms we agree together.",
            },
          ]}
        />
        <IndexCards
          id="affiliates"
          growToFit
          heading="Affiliates: what you earn"
          intro="Approved affiliates get a personal link and a dashboard with their clicks, sales and earnings. Free courses, tutorials and workshops stay free for everyone, so they don’t earn a commission."
          cards={[
            {
              icon: I("repeat-rust-lg"),
              eyebrow: "MEMBERSHIP",
              title: "Any plan",
              price: "25%",
              unit: "of each payment, first 12 months",
              body: "Monthly, quarterly, 6-month or annual. $24.75 a month on a $99 plan.",
              highlight: true,
            },
            {
              icon: I("calendar-check-rust"),
              eyebrow: "LIVE COHORT",
              title: "Cohort pass",
              price: "30%",
              unit: "one-time",
              body: "$179.10 per $597 pass. The Membership it includes doesn’t earn twice.",
            },
          ]}
        />
        <EngagementSteps
          heading="Partners: how a referral works"
          steps={[
            {
              icon: I("clipboard-check-rust"),
              title: "Register the opportunity",
              body: "Tell us the company, the contact, what they need and how you know them. Register it before the sales process is underway; mentioning Otaku in passing isn’t a referral.",
            },
            {
              icon: I("scan-search-rust"),
              title: "We review it",
              body: "We check we aren’t already working on it, then accept it or ask you for more information.",
            },
            {
              icon: I("phone-rust"),
              title: "We sell it and do the work",
              body: "We run the call, scope the work and deliver it. You hear from us at each step.",
            },
            {
              icon: I("flag-rust"),
              title: "You’re paid",
              body: "When the client pays, your commission is approved and paid out.",
            },
          ]}
        />
        <IndexCards
          id="partners"
          growToFit
          heading="Partners: what you earn"
          intro="Our starting partner rate is 40% of what a client you refer pays in their first 3 months, then 20% for as long as they stay a client. Paid on the revenue we actually collect."
          cards={[
            {
              icon: I("wrench-rust-lg"),
              eyebrow: "ONE-TIME WORK",
              title: "Services and teams",
              price: "40%",
              unit: "of collected revenue",
              body: "Block of hours, Otaku for Teams, the programs and custom workshops in the client’s first 3 months. 20% on their work after that.",
              highlight: true,
            },
            {
              icon: I("rotate-cw-rust"),
              eyebrow: "THE RETAINER",
              title: "Monthly work",
              price: "40%",
              unit: "of collected revenue, first 3 months",
              body: "Then 20% of every monthly payment for as long as the client stays.",
            },
          ]}
          footer={{ href: "/services", label: "See the services you can refer →" }}
        />
        <PageTurn
          tone="lilac"
          href={PARTNERSHIP_CALL_URL}
          eyebrow="STRATEGIC PARTNERS"
          title="Talk to us about a deeper partnership"
          body="Referrals, co-selling, white-label delivery, subcontracting or recurring implementation work. Strategic partnerships aren’t on the standard rates: we agree terms that work for both sides. Start with a free call."
        />
        <EngagementSteps
          heading="How to join"
          numerals={["I", "II", "III"]}
          steps={[
            {
              icon: I("list-ordered-rust"),
              title: "Apply",
              body: "One short application for affiliates and partners. Tell us which you’re applying for and how you’d work with us.",
            },
            {
              icon: I("search-rust"),
              title: "We review it",
              body: "We’re starting with a small group of people who are a strong fit, so we read every application.",
            },
            {
              icon: I("rocket-rust"),
              title: "Get set up",
              body: "Affiliates get their link and dashboard. Partners get the form for registering opportunities.",
            },
          ]}
        />
        <ProgramQuestions
          tone="lilac"
          items={[
            {
              q: "Who can apply?",
              a: "Affiliates: creators, educators, newsletter writers and community owners in AI, automation, no-code, WordPress or business. Partners: agencies, consultants, developers, IT providers and fractional operators.",
            },
            {
              q: "What’s the difference between an affiliate and a partner?",
              a: "Affiliates share a link and earn on Membership and Cohort pass sales. Partners register client opportunities and earn when those clients become customers.",
            },
            {
              q: "Can I earn on my own purchase?",
              a: "No. Self-referrals don’t earn a commission.",
            },
            {
              q: "What happens if a customer gets a refund?",
              a: "The commission on that payment is reversed. Every commission is approved before it’s paid out.",
            },
            {
              q: "What if two partners refer the same company?",
              a: "The first valid registration we accept gets the credit. If we’re already working on that opportunity, the referral usually isn’t eligible.",
            },
            {
              q: "Can I refer a company that’s already an Otaku customer?",
              a: "Yes, if you’re bringing us a new opportunity we weren’t already working on.",
            },
            {
              q: "Is a customer mine for good once they buy?",
              a: "As a partner, yes, for as long as they stay a client: 40% of what they pay in their first 3 months, then 20% of everything after. Affiliate sales keep their own limits: 12 months for Membership, one-time for the Cohort pass.",
            },
            {
              q: "When and how am I paid?",
              a: "The full program terms, including payout timing, are shared when you’re approved.",
            },
          ].map((item) => ({ icon: I("message-circle-rust"), ...item }))}
        />
        <PageTurn
          id="apply"
          href={EXTERNAL.partnerApplication}
          external
          eyebrow="READY?"
          title="Apply to join"
          body="One application for affiliates and partners. We’ll get back to you after we’ve read it."
          secondary={{
            href: PARTNERSHIP_CALL_URL,
            label: "Exploring a strategic partnership? Book a partnership call →",
          }}
        />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
