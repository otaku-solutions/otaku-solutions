import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { InteractiveDemos } from "@/components/sections/interactive-demos";
import { About } from "@/components/sections/about";
import { CaseStudies } from "@/components/sections/case-studies";
import { Testimonials } from "@/components/sections/testimonials";
import { Integrations } from "@/components/sections/integrations";
import { Events } from "@/components/sections/events";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <InteractiveDemos />
        <About />
        <Integrations />
        <CaseStudies />
        <Testimonials />
        <Events />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
