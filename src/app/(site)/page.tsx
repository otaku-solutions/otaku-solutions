import { AnnouncementBar } from "@/components/site/home/announcement-bar";
import { HomeFounder } from "@/components/site/home/founder";
import { HomeHero } from "@/components/site/home/home-hero";
import { HomeHours } from "@/components/site/home/hours";
import { HomeIndividuals } from "@/components/site/home/individuals";
import { HomePrograms } from "@/components/site/home/programs";
import { HomeStartFree } from "@/components/site/home/start-free";
import { HomeTestimonials } from "@/components/site/home/testimonials";
import { ScrollStory } from "@/components/site/home/scroll-story";
import { HomeServices } from "@/components/site/home/services";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import { PhoneBar } from "@/components/site/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Otaku Solutions · Educate, consult, build" },
  description:
    "Otaku Solutions is a technology firm that educates, consults, and develops internal tools and automated workflows for businesses and organizations. Start free, or book a free call.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <PhoneBar tone="cream" />
      {/* ScrollStory pins the hero, which moves it into a GSAP .pin-spacer. This wrapper
          keeps that spacer inside a node React owns, so leaving the page can remove it. */}
      <div>
        <HomeHero />
      </div>
      <main id="main">
        <HomeServices />
        <HomeHours />
        <HomePrograms />
        <HomeIndividuals />
        <HomeStartFree />
        <HomeFounder />
        <HomeTestimonials />
      </main>
      <SiteClose />
      <SiteFooter />
      <ScrollStory />
    </>
  );
}
