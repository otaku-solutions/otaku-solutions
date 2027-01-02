import { ButtonLink } from "@/components/site/button";
import { AFO_MODULES, VCL_MODULES } from "@/components/site/free/free-courses";
import { CourseSection, LIVE_TOUR } from "@/components/site/free/free-sections";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { ProgramHero } from "@/components/site/program/program-hero";
import { ProgramQuestions } from "@/components/site/program/program-questions";
import { PageTurn } from "@/components/site/program/program-sections";
import { ProgramTour } from "@/components/site/program/program-tour";
import { PhoneBar } from "@/components/site/site-header";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Start free | Otaku Solutions" },
  description:
    "Try how we teach before you spend anything: free self-paced courses, live workshops and videos, for teams and for people learning on their own.",
  alternates: { canonical: "/free" },
};

const I = (name: string) => `/site/icons/${name}.svg`;

/** Figma "Page · Free" — Desktop 16:200 · Tablet 343:11845 · Phone 343:12891. */
export default function FreePage() {
  return (
    <>
      <PhoneBar />
      <ProgramHero
        motion="free"
        eyebrow="FREE"
        title="Start free"
        tagline="Try how we teach before you spend anything."
        intro="Whether you’re a team or learning on your own: self-paced courses, live workshops and videos."
        stamps={["SELF-PACED COURSES", "LIVE WORKSHOPS"]}
        membershipLink={false}
        cta={
          <div className="flex w-full flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-4">
            <ButtonLink href="#ai-first-operations" className="w-full px-6 sm:w-auto">
              Start AI-First Operations →
            </ButtonLink>
            <p className="text-body-s">Free. No card needed.</p>
          </div>
        }
      />
      <main id="main">
        <CourseSection
          id="ai-first-operations"
          label="FREE COURSE · FOR BEGINNERS · 16 LESSONS"
          code="AI-FIRST OPERATIONS"
          sideTitle="Automation as a discipline, with AI on top of APIs"
          title="AI-First Operations"
          intro="A free course on running operations with AI. You’ll start with APIs, the thing under every tool, then learn what an operator does, the tools they use, and how to apply them to real work."
          modules={AFO_MODULES}
        />
        <CourseSection
          id="ai-assisted-development"
          tone="lilac"
          label="FREE COURSE · FOR BEGINNERS · 11 LESSONS"
          code="AI-ASSISTED DEVELOPMENT"
          sideTitle="Build with Next.js and coding agents"
          title="AI-Assisted Development"
          intro="A free course on the tools around AI-assisted development. You’ll describe what you want to a coding agent, build it as a Next.js app, save your work with Git and GitHub, and put it live at your own web address."
          modules={VCL_MODULES}
        />
        <ProgramTour
          heading="Build live with us"
          label="Live workshops"
          weeks="FREE"
          parts={LIVE_TOUR}
        />
        <section id="newsletter" className="bg-cream scroll-mt-6 py-12 sm:py-[72px]">
          <div className="container-site flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <p className="text-label-xxs text-rust font-bold">FREE · BY EMAIL</p>
              <h2 className="text-h3">Get new tutorials and workshop dates by email</h2>
              <p className="text-body-s">You’ll confirm by email. Unsubscribe any time.</p>
            </div>
            <NewsletterForm />
          </div>
        </section>
        <ProgramQuestions
          items={[
            {
              q: "Do I need a technical background?",
              a: "No. Both courses start from zero. If you can use a web browser, you can start.",
            },
            {
              q: "Can I go at my own pace?",
              a: "Yes. Both courses are self-paced, and nothing is locked. Start with whichever one fits what you want to do.",
            },
            { q: "How long do I have access?", a: "Always. The free courses stay free." },
            {
              q: "Do I need to pay for anything?",
              a: "The courses are free, with no card needed. To build along in AI-Assisted Development you need a coding agent, and most of them need a paid plan.",
            },
            {
              q: "Are the live workshops free too?",
              a: "Yes. They run on Luma. Register for the next one and build along live.",
            },
            {
              q: "Do I get a certificate?",
              a: "Not for the free courses. Open Badge certificates come with the Membership and the Programs.",
            },
            {
              q: "What comes next?",
              a: "On your own, the Membership gives you all four programs plus a weekly live workshop. For a company, Otaku for Teams or one of the Programs.",
            },
          ].map((item) => ({ icon: I("message-circle-rust"), ...item }))}
        />
        <PageTurn
          href="/membership"
          title="Interested in the Membership?"
          body="All four programs, self-paced, plus a weekly live workshop, office hours and the community."
          secondary={{ href: "/teams", label: "Training a team? See Otaku for Teams →" }}
        />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
