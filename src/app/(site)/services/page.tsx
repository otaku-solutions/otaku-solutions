import { HomeHours } from "@/components/site/home/hours";
import { BOOK_CALL_URL } from "@/components/site/nav-data";
import { ProgramHero } from "@/components/site/program/program-hero";
import { PageTurn } from "@/components/site/program/program-sections";
import { ProgramTour } from "@/components/site/program/program-tour";
import { EveryHour } from "@/components/site/services/hour-picker";
import {
  BlockOfHours,
  EngagementSteps,
  ServiceVisual,
} from "@/components/site/services/services-sections";
import { PhoneBar } from "@/components/site/site-header";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Services: teach, consult, build | Otaku Solutions" },
  description:
    "Buy a block of hours and use it for any mix of AI education, consulting and development. Three hours might be one of each.",
  alternates: { canonical: "/services" },
};

const I = (name: string) => `/site/icons/${name}.svg`;

/** Figma "Page · Services" — Desktop 16:146. */
export default function ServicesPage() {
  return (
    <>
      <PhoneBar />
      <ProgramHero
        eyebrow="SERVICES"
        title="Services"
        tagline="Three services, one block of hours."
        intro="Buy a block of hours and use it for any mix of education, consulting and development. Three hours might be one of each."
        stamps={["EDUCATION", "CONSULTING", "DEVELOPMENT"]}
        photo="/site/programs/services-photo.jpg"
        callNote="Free, 20–30 minutes."
        callNoteInline
        membershipLink={false}
      />
      <main id="main">
        <ProgramTour
          heading="The three services"
          label="The three services"
          weeks="WHAT YOU WALK AWAY WITH"
          parts={[
            {
              title: "Education",
              tag: "CAPABILITY",
              icon: I("graduation-cap-cream-sm"),
              iconLarge: I("graduation-cap-cream"),
              visual: (
                <ServiceVisual
                  eyebrow="ONE-ON-ONE"
                  title="Learn it with us"
                  items={[
                    "Bring the thing you want to learn",
                    "Work through it together",
                    "Leave able to do it yourself",
                  ].map((text) => ({ icon: I("graduation-cap-rust-sm"), text }))}
                />
              ),
              body: [
                "You walk away with capability: you can now do it.",
                "One-on-one time learning how to do something, mainly automation and AI.",
              ],
            },
            {
              title: "Consulting",
              tag: "A DECISION",
              icon: I("compass-cream-sm"),
              iconLarge: I("compass-cream"),
              visual: (
                <ServiceVisual
                  eyebrow="DECISION"
                  title="Which tool should run this?"
                  items={[
                    { icon: I("scale-rust-sm"), text: "Keep it where it is" },
                    {
                      icon: I("list-checks-rust-sm"),
                      text: "Move it to n8n",
                      highlight: true,
                      tag: "RECOMMENDED",
                    },
                    { icon: I("scale-rust-sm"), text: "Build it as an internal tool" },
                  ]}
                  note="Sample"
                />
              ),
              body: [
                "You walk away with a decision: you know what to do.",
                "Decisions about the business: automation, AI and system architecture.",
              ],
            },
            {
              title: "Development",
              tag: "AN ARTIFACT",
              icon: I("hammer-cream-sm"),
              iconLarge: I("hammer-cream"),
              visual: (
                <ServiceVisual
                  eyebrow="DEVELOPMENT"
                  title="It exists and runs"
                  items={["Built", "Tested", "Live", "Handed over, in your accounts"].map(
                    (text) => ({ icon: I("list-checks-rust-sm"), text })
                  )}
                />
              ),
              body: [
                "You walk away with an artifact: the thing exists and runs.",
                "Actually building the projects: automations, AI, internal tools and apps.",
              ],
            },
          ]}
        />
        <EveryHour />
        <BlockOfHours
          cards={[
            {
              icon: I("clock-lg"),
              eyebrow: "THE RATE",
              title: "Hourly",
              price: "$125",
              unit: "an hour",
              body: "The same for education, consulting and development.",
              highlight: true,
            },
            ...["5 hours", "10 hours", "20 hours"].map((title) => ({
              icon: I("package-lg"),
              eyebrow: "BLOCK",
              title,
              body: "For one project, then done.",
            })),
          ]}
        />
        <HomeHours />
        <EngagementSteps
          steps={[
            {
              icon: I("search-rust"),
              title: "Discovery",
              body: "We start with the problem you’re trying to solve, usually on the free call.",
            },
            {
              icon: I("scan-search-rust"),
              title: "Audit",
              body: "We look at your tools, find the bottlenecks and map what can be automated or rebuilt.",
            },
            { icon: I("hammer-rust"), title: "Build", body: "We build it." },
            {
              icon: I("graduation-cap-rust"),
              title: "Train",
              body: "We hand it off with documentation and training, so your team can maintain and extend it.",
            },
            {
              icon: I("life-buoy-rust"),
              title: "Support",
              body: "Optional ongoing help for changes and new use cases.",
            },
          ]}
          footnote="You own every account from day one. We open them in your name, not ours."
        />
        <PageTurn
          tone="lilac"
          href="/retainer"
          title="Interested in the Retainer?"
          body="Ongoing work with no end date? A flat monthly fee for unlimited requests, one active at a time."
          secondary={{ href: BOOK_CALL_URL, label: "Or book the free call →", external: true }}
        />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
