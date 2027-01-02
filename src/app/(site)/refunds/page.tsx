import { LegalPage } from "@/components/site/legal/legal-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Refund Policy | Otaku Solutions" },
  description: "When you can get your money back from Otaku Solutions, and how to ask.",
  alternates: { canonical: "/refunds" },
};

/** Figma "Page · Refund Policy" — Desktop 429:7387 · Phone 431:11508. */
export default function RefundsPage() {
  return (
    <LegalPage
      current="refunds"
      title="Refund Policy"
      intro="When you can get your money back, and how to ask."
      sections={[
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
