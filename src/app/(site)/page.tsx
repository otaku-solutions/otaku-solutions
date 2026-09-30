import { AnnouncementBar } from "@/components/site/home/announcement-bar";
import { HomeHero } from "@/components/site/home/home-hero";
import { HomeHours } from "@/components/site/home/hours";
import { HomePrograms } from "@/components/site/home/programs";
import { HomeServices } from "@/components/site/home/services";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <HomeHero />
      <main id="main">
        <HomeServices />
        <HomeHours />
        <HomePrograms />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
