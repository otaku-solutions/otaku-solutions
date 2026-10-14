import type { Metadata } from "next";
import { BookCall } from "@/components/site/book/book-call";
import { SiteFooter } from "@/components/site/site-footer";
import { PhoneBar, SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: { absolute: "Book a free call | Otaku Solutions" },
  description:
    "A free 30-minute call. Bring the process costing you the most time, or anything else you want to talk about.",
  alternates: { canonical: "/book" },
};

/** Figma "Page · Book a call" — Desktop 438:7543 (Tablet and Phone in "Kept pages"). */
export default function BookPage() {
  return (
    <>
      <PhoneBar />
      <div className="relative">
        <SiteHeader tone="ink" />
        <main id="main">
          <BookCall />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
