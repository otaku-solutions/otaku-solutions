import type { Metadata } from "next";
import { BOOK_CALL_URL } from "@/components/site/nav-data";
import { SiteFooter } from "@/components/site/site-footer";
import { PhoneBar, SiteHeader } from "@/components/site/site-header";
import { PreferLive, TutorialBrowser } from "@/components/site/tutorials/tutorial-browser";
import { tutorialCategories, tutorials } from "@/lib/content/tutorials-content";

export const metadata: Metadata = {
  title: { absolute: "Free AI and automation tutorials | Otaku Solutions" },
  description:
    "28 free step-by-step guides to automation and AI: agents, Claude and OpenAI APIs, n8n, Make, Zapier and more. No sign-up.",
  alternates: { canonical: "/resources/tutorials" },
};

/** The first nine, in the order of the Figma grid; the rest follow in data order. */
const FEATURED = [
  "building-first-agent",
  "what-is-automation",
  "anthropic-api-guide",
  "n8n-ai-nodes",
  "make-http-module",
  "agent-tools-explained",
  "webhook-fundamentals",
  "chatgpt-prompting-techniques",
  "first-zapier-zap",
];

const rank = (slug: string) => {
  const i = FEATURED.indexOf(slug);
  return i === -1 ? FEATURED.length : i;
};

/** Figma "Page · Tutorials" — Desktop 438:7305 (Tablet and Phone in "Kept pages"). */
export default function TutorialsPage() {
  const ordered = [...tutorials].sort((a, b) => rank(a.slug) - rank(b.slug));
  const topics = tutorialCategories.length - 1; // minus "All"

  return (
    <>
      <PhoneBar />
      <div className="relative">
        <SiteHeader tone="ink" />
        <header className="container-site nav:pt-[169px] flex flex-col items-start gap-4 pt-12 pb-8 sm:pt-[150px] lg:pb-10">
          <p className="text-eyebrow text-rust font-bold tracking-[0.08em]">FREE · TUTORIALS</p>
          <h1 className="text-display-l">Tutorials</h1>
          <p className="text-body-l">
            Step-by-step guides to automation and AI. Free to read, no sign-up.
          </p>
          <p className="text-meta text-muted font-medium">
            {tutorials.length} tutorials · {topics} topics
          </p>
        </header>
      </div>
      <main id="main">
        <TutorialBrowser tutorials={ordered} />
        <PreferLive bookUrl={BOOK_CALL_URL} />
      </main>
      <SiteFooter />
    </>
  );
}
