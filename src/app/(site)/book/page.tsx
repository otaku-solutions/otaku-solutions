import type { Metadata } from "next";
import { HubBooking } from "@/components/site/book/hub-booking";
import { SiteFooter } from "@/components/site/site-footer";
import { PhoneBar, SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: { absolute: "Book a free call | Otaku Solutions" },
  description:
    "A free 30-minute call about education, consulting or development. Bring the work that’s eating your week and leave with a plan.",
  alternates: { canonical: "/book" },
};

/** The free call: FluentBooking "Free call" on the hub, embedded. */
export default function BookPage() {
  return (
    <>
      <PhoneBar />
      <div className="relative">
        <SiteHeader tone="ink" />
        <main id="main">
          <HubBooking
            event="free-call"
            eyebrow="BOOK A FREE CALL"
            title="What’s eating your week?"
            body="Bring the process that is costing you the most time. Pick education, consulting or development in the form and tell us what you need."
            note="Free, 30 minutes. Bring the work that’s eating your week and leave with a plan."
          />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
