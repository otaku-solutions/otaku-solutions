import type { Metadata } from "next";
import { Suspense } from "react";
import { SignInCard } from "@/components/site/playground/sign-in-card";
import { SiteFooter } from "@/components/site/site-footer";
import { PhoneBar, SiteHeader } from "@/components/site/site-header";

// Unlisted: the link goes out by email only.
export const metadata: Metadata = {
  title: "AI Playground",
  robots: { index: false, follow: false },
};

/** Figma "Page · Playground (unlisted entry)" — Desktop 438:7612 (Tablet and Phone in "Kept pages"). */
export default function PlaygroundLoginPage() {
  return (
    <>
      <PhoneBar />
      <div className="relative">
        <SiteHeader tone="ink" />
        {/* Cream band behind the header; the lilac starts under it */}
        <div aria-hidden className="nav:h-[108px] hidden h-24 sm:block" />
      </div>
      <main
        id="main"
        className="bg-lilac nav:py-24 flex justify-center px-4 pt-10 pb-16 sm:px-10 sm:py-[72px]"
      >
        <Suspense>
          <SignInCard />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
