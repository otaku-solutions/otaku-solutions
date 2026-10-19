import type { Metadata } from "next";
import { HubBooking } from "@/components/site/book/hub-booking";
import { SiteFooter } from "@/components/site/site-footer";
import { PhoneBar, SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: { absolute: "Book a partnership call | Otaku Solutions" },
  description:
    "A free 30-minute call for partnerships, community groups, government offices and anything that is not about buying our services.",
  alternates: { canonical: "/book/partnerships" },
};

/** The partnerships call: FluentBooking "Partnerships" on the hub, embedded. */
export default function PartnershipsCallPage() {
  return (
    <>
      <PhoneBar />
      <div className="relative">
        <SiteHeader tone="ink" />
        <main id="main">
          <HubBooking
            event="partnerships"
            eyebrow="BOOK A PARTNERSHIP CALL"
            title="Let’s talk about working together"
            body="For partnerships, community groups, government offices and anything that is not about buying our services. Tell us about your organization and what you would like to discuss."
            note="Free, 30 minutes."
          />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
