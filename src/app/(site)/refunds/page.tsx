import { LegalPage } from "@/components/site/legal/legal-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Refund policy | Otaku Solutions" },
  description: "When you can get your money back from Otaku Solutions, and how to ask.",
  alternates: { canonical: "/refunds" },
};

const GLANCE = [
  { title: "Membership", body: "Full refund within 14 days of your first payment." },
  { title: "Live Cohort", body: "Full refund any time before the kickoff session." },
  { title: "Company work", body: "Covered by the agreement you sign." },
];

/** Figma "Page · Refund policy" — Desktop 429:7387 · Phone 431:11508. */
export default function RefundsPage() {
  return (
    <LegalPage
      current="refunds"
      title="Refund policy"
      intro="When you can get your money back, and how to ask."
      before={
        <ul aria-label="At a glance" className="grid gap-3 sm:grid-cols-3">
          {GLANCE.map((g) => (
            <li key={g.title} className="bg-lilac flex flex-col gap-1.5 rounded-[14px] p-[18px]">
              <p className="text-label font-bold">{g.title}</p>
              <p className="text-body-s">{g.body}</p>
            </li>
          ))}
        </ul>
      }
      sections={[
        {
          id: "membership",
          title: "Membership",
          body: (
            <>
              <p>Ask within 14 days of your first payment and we’ll refund it in full.</p>
              <p>
                After 14 days you can cancel any time. You won’t be charged again, and you keep
                access until the end of the period you’ve paid for. We don’t refund partial periods.
              </p>
            </>
          ),
        },
        {
          id: "live-cohort",
          title: "Live Cohort",
          body: (
            <p>
              Ask any time before the kickoff session and we’ll refund you in full. Once the cohort
              has started, payments aren’t refundable.
            </p>
          ),
        },
        {
          id: "company-work",
          title: "Team programs, Workshops, Services and the Retainer",
          body: (
            <p>
              These are covered by the proposal or agreement you sign, including its refund and
              cancellation terms.
            </p>
          ),
        },
        {
          id: "how-to-ask",
          title: "How to ask for a refund",
          body: (
            <p>
              Email <a href="mailto:billing@otakusolutions.io">billing@otakusolutions.io</a> from
              the address you bought with, and include your order number if you have it. Refunds go
              back to your original payment method; your bank may take 5–10 business days to show
              it.
            </p>
          ),
        },
        {
          id: "questions",
          title: "Questions",
          body: (
            <p>
              Not sure whether you qualify? Email{" "}
              <a href="mailto:billing@otakusolutions.io">billing@otakusolutions.io</a> and ask.
            </p>
          ),
        },
      ]}
    />
  );
}
