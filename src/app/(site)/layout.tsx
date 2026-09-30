import type { Metadata } from "next";
import { manrope, newsreader } from "@/components/site/fonts";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://otakusolutions.io"),
  title: {
    default: "Otaku Solutions · AI training, consulting and automation",
    template: "%s | Otaku Solutions",
  },
};

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
