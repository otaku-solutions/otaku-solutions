import { HomeHours } from "@/components/site/home/hours";
import { BOOK_CALL_URL } from "@/components/site/nav-data";
import { ProgramHero } from "@/components/site/program/program-hero";
import { PageTurn } from "@/components/site/program/program-sections";
import { ProgramTour } from "@/components/site/program/program-tour";
import {
  ChannelVisual,
  QueueVisual,
  SpotsVisual,
  Terms,
  TypesVisual,
} from "@/components/site/retainer/retainer-sections";
import { RetainerDealBar } from "@/components/site/retainer/retainer-deal-bar";
import { EngagementSteps, ServiceVisual } from "@/components/site/services/services-sections";
import { PhoneBar } from "@/components/site/site-header";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "The Retainer: your automation department | Otaku Solutions" },
  description:
    "A flat monthly fee for unlimited automation requests, one active at a time. Pause any month. An automation department without hiring one.",
  alternates: { canonical: "/retainer" },
};

const I = (name: string) => `/site/icons/${name}.svg`;

/** Figma "Page · The Retainer" — Desktop 16:154. */
export default function RetainerPage() {
  return (
    <>
      <RetainerDealBar />
      <PhoneBar />
      {/* No stand-in photo in Figma yet (423:7179 is an empty slot) */}
      <ProgramHero
        motion="retainer"
        eyebrow="THE RETAINER"
        title="The Retainer"
        tagline="An automation department, without hiring one."
        intro="A flat monthly fee for unlimited requests, one active at a time."
        stamps={["UNLIMITED REQUESTS", "ONE ACTIVE AT A TIME", "PAUSE ANY MONTH"]}
        callNote="The free call is where we check the Retainer fits."
        callNoteInline
        membershipLink={false}
      />
      <main id="main">
        <EngagementSteps
          heading="How it works"
          numerals={["I", "II", "III"]}
          steps={[
            {
              icon: I("infinity-rust"),
              title: "Unlimited requests",
              body: "Not hours. Nothing is metered, nothing expires, and you never have to ask what something costs.",
            },
            {
              icon: I("list-ordered-rust"),
              title: "One active at a time",
              body: "Each request is sized to 2–5 business days. Bigger work is split into requests that queue behind each other.",
            },
            {
              icon: I("circle-pause-rust"),
              title: "Pause any month, keep your place",
              body: "Pause by the month, up to three months in a row. Nothing is charged while you’re paused.",
            },
          ]}
        />
        <HomeHours
          title="What counts as a request"
          intro="One request is one trigger and one result we can hand back to you. Anything from the six kinds of work below."
        />
        <ProgramTour
          heading="What’s included"
          label="What’s included"
          weeks="6 THINGS"
          parts={[
            {
              title: "Priority scheduling",
              tag: "PRIORITY",
              icon: I("arrow-up-narrow-wide-cream-sm"),
              iconLarge: I("arrow-up-narrow-wide-cream"),
              visual: <QueueVisual />,
              body: [
                "Ahead of anyone buying hours one-off.",
                "Your request is always first in line.",
              ],
            },
            {
              title: "Every program, plus the library",
              tag: "INCLUDED",
              icon: I("library-cream-sm"),
              iconLarge: I("library-cream"),
              visual: (
                <ServiceVisual
                  title="The library"
                  pill="ALL FOUR PROGRAMS"
                  items={[
                    "AI Education",
                    "AI Cowork",
                    "AI Automation",
                    "Production-Ready Agents",
                  ].map((text) => ({ icon: I("book-open-rust-sm"), text }))}
                />
              ),
              body: [
                "AI Education, AI Cowork, AI Automation and Production-Ready Agents.",
                "Included for your team as part of the Retainer.",
              ],
            },
            {
              title: "Same-day response",
              tag: "PRIVATE CHANNEL",
              icon: I("message-circle-cream-sm"),
              iconLarge: I("message-circle-cream"),
              visual: <ChannelVisual />,
              body: [
                "In a private channel.",
                "Sent before 10pm your time on a business day, the reply lands that day.",
              ],
            },
            {
              title: "Calls when needed",
              tag: "NO STANDING MEETINGS",
              icon: I("phone-cream-sm"),
              iconLarge: I("phone-cream"),
              visual: (
                <ServiceVisual
                  eyebrow="CALLS"
                  title="Only when it helps"
                  items={[
                    "A kickoff call to start",
                    "Then a call when a request needs one",
                    "No standing schedule",
                  ].map((text) => ({ icon: I("phone-rust-sm"), text }))}
                />
              ),
              body: [
                "A kickoff call starts every retainer.",
                "After that, calls happen when a request needs one, not on a standing schedule.",
              ],
            },
            {
              title: "Every request typed",
              tag: "FOUR TYPES",
              icon: I("tags-cream-sm"),
              iconLarge: I("tags-cream"),
              visual: <TypesVisual />,
              body: [
                "Build, Fix, Decision or Working session.",
                "So it gets scoped and queued fast.",
              ],
            },
            {
              title: "Spots are capped",
              tag: "LIMITED",
              icon: I("users-round-cream-sm"),
              iconLarge: I("users-round-cream"),
              visual: <SpotsVisual />,
              body: [
                "One person can only hold so many queues.",
                "Early clients keep the rate they joined at, including through a pause.",
              ],
            },
          ]}
        />
        <Terms
          cards={[
            {
              icon: I("calendar-lg"),
              eyebrow: "BILLING",
              title: "Monthly",
              body: "Pause or cancel any time. A cancellation takes effect at the end of the month you’ve paid for.",
            },
            {
              icon: I("circle-pause-lg"),
              eyebrow: "PAUSE",
              title: "Pause",
              body: "By the month, requested before the next charge, up to three months in a row. Your queue and your place are kept.",
            },
          ]}
        />
        <PageTurn
          href={BOOK_CALL_URL}
          eyebrow="INTERESTED?"
          title="Book a free call"
          body="20 to 30 minutes to talk through what you need."
        />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
