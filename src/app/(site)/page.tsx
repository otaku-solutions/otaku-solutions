import { AnnouncementBar } from "@/components/site/home/announcement-bar";
import { HomeHero } from "@/components/site/home/home-hero";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <HomeHero />
      <main id="main" />
      <SiteClose />
      <SiteFooter />
    </>
  );
}
