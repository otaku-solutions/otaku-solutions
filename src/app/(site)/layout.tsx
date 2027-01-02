import type { Metadata } from "next";
import { Suspense } from "react";
import { manrope, newsreader } from "@/components/site/fonts";
import { Matomo } from "@/components/site/matomo";
import { OrganizationJsonLd } from "@/components/site/organization-jsonld";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://otakusolutions.io"),
  title: {
    default: "Otaku Solutions · Educate, consult, build",
    template: "%s | Otaku Solutions",
  },
  // Each page's share image comes from its opengraph-image.tsx
  openGraph: { siteName: "Otaku Solutions", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${manrope.variable}`}>
      <body>
        <OrganizationJsonLd />
        {children}
        <Suspense>
          <Matomo />
        </Suspense>
      </body>
    </html>
  );
}
