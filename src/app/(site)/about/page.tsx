import { AboutFounder, KeyFacts } from "@/components/site/about/about-sections";
import { HomeStartFree } from "@/components/site/home/start-free";
import { BOOK_CALL_URL } from "@/components/site/nav-data";
import { ProgramHero } from "@/components/site/program/program-hero";
import {
  LearningObjectives,
  PageTurn,
  WhyItSticks,
} from "@/components/site/program/program-sections";
import { PhoneBar } from "@/components/site/site-header";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import { ProgramCards } from "@/components/site/teams/teams-sections";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "About | Otaku Solutions" },
  description:
    "Otaku Solutions teaches, consults on and builds AI automation. Where your systems and agents come to life. Led by Tylan Miller, CAO · CTO.",
  alternates: { canonical: "/about" },
};

const I = (name: string) => `/site/icons/${name}.svg`;

/** Figma "Page · About" — Desktop 16:214 (Tablet and Phone frames follow the section spec). */
export default function AboutPage() {
  return (
    <>
      <PhoneBar />
      <ProgramHero
        eyebrow="ABOUT"
        title="Otaku Solutions"
        tagline={["Where your systems and agents", "come to life."]}
        intro="Otaku Solutions is an automation and AI agency that educates, consults, and develops internal tools and automated workflows for businesses and organizations."
        stamps={["SINCE 2020", "CAO · CTO"]}
        callNote="Free, 20–30 minutes."
        callNoteInline
        membershipLink={false}
        photo="/site/tylan-portrait.webp"
      />
      <main id="main">
        <AboutFounder />
        <WhyItSticks
          title="How we work"
          tone="lilac"
          notes={[
            {
              icon: I("house-ink-lg"),
              title: "We build it for ourselves first",
              body: "Every tool and workflow starts as something we need, gets proven in our own business, then gets built for clients.",
            },
            {
              icon: I("recycle-ink-lg"),
              title: "Nothing is a one-off",
              body: "Every engagement produces something reusable: templates, workflows, components and documentation.",
            },
            {
              icon: I("key-round-ink-lg"),
              title: "You own everything",
              body: "Every account is opened in your name from day one, so nothing is locked to us.",
            },
          ]}
        />
        <ProgramCards
          tone="cream"
          title="The ways to work with us"
          intro="Pick the way in that fits."
          cards={[
            {
              href: "/services",
              icon: I("wrench-rust-lg"),
              eyebrow: "WORK WITH US",
              title: "Services",
              body: "Education, consulting and development from one block of hours.",
              cta: "See services →",
            },
            {
              href: "/retainer",
              icon: I("repeat-rust-lg"),
              eyebrow: "WORK WITH US",
              title: "The Retainer",
              body: "Unlimited requests, one active at a time.",
              cta: "See the Retainer →",
            },
            {
              href: "/membership",
              icon: I("infinity-rust-lg"),
              eyebrow: "FOR INDIVIDUALS",
              title: "Membership",
              body: "All four programs, self-paced, with a weekly live workshop.",
              cta: "See the Membership →",
            },
            {
              href: "/cohort",
              icon: I("calendar-check-rust-lg"),
              eyebrow: "FOR INDIVIDUALS",
              title: "Live cohort",
              body: "Five weeks building your first app or tool with your favorite AI coding agent.",
              cta: "See the cohort →",
            },
            {
              href: "/teams",
              icon: I("users-rust-lg"),
              eyebrow: "FOR COMPANIES",
              title: "Otaku for Teams",
              body: "AI training all year, for everyone on your team.",
              cta: "See Otaku for Teams →",
            },
            {
              href: "/#programs",
              icon: I("graduation-cap-rust-lg"),
              eyebrow: "FOR COMPANIES",
              title: "Programs",
              body: "Four programs, 5 to 10 weeks, scoped around one goal.",
              cta: "See the programs →",
            },
            {
              href: "/workshops",
              icon: I("presentation-rust-lg"),
              eyebrow: "FOR COMPANIES",
              title: "Workshops",
              body: "One session, built for your team.",
              cta: "See workshops →",
            },
          ]}
        />
        <LearningObjectives
          tone="cream"
          title="How it starts"
          intro={null}
          items={[
            {
              numeral: "I",
              icon: I("phone-rust"),
              title: "A free call",
              body: "20 to 30 minutes. Tell us what you are trying to do.",
            },
            {
              numeral: "II",
              icon: I("compass-rust"),
              title: "We find the right way in",
              body: "Services, a Program, a workshop, Otaku for Teams or the Retainer, whichever fits the goal.",
            },
            {
              numeral: "III",
              icon: I("clipboard-check-rust"),
              title: "A plan and a price",
              body: "We come back with what we would do and what it costs.",
            },
            {
              numeral: "IV",
              icon: I("rocket-rust"),
              title: "We start",
              body: "You own every account from day one. We open them in your name, not ours.",
            },
          ]}
        />
        <HomeStartFree
          title="See how we teach before you buy"
          intro="Take a free course, join a free live workshop, or watch on YouTube. Then decide."
          wideIntro
        />
        <KeyFacts
          facts={[
            { label: "Running since", value: "2020" },
            { label: "Led by", value: "Tylan Miller, CAO · CTO" },
            { label: "Based in", value: "Los Angeles, CA" },
            { label: "Experience", value: "16 years of API and workflow experience" },
            {
              label: "What we do",
              value: "Educate, consult and develop: internal tools and automated workflows",
            },
            {
              label: "Ways to work with us",
              value:
                "Services · Retainer · Membership · Live cohort · Otaku for Teams · Programs · Workshops",
            },
            { label: "Training language", value: "English" },
            { label: "Where it happens", value: "Online, or on-site for workshops and hackathons" },
            {
              label: "Home for learning",
              value: "Our own platform: courses, recordings, templates and the community",
            },
            {
              label: "Free learning",
              value: "Two free courses, free live workshops on Luma, and YouTube",
            },
          ]}
        />
        <PageTurn
          href={BOOK_CALL_URL}
          external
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
