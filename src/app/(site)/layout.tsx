import type { Metadata } from "next";
import { Manrope, Newsreader } from "next/font/google";
import "./site.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"],
  display: "swap",
});

// Variable font: one file covers weights 200–800.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://otakusolutions.io"),
  title: {
    default: "Otaku Solutions · AI training, consulting and automation",
    template: "%s | Otaku Solutions",
  },
};

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${manrope.variable}`}>
      {/* Phone header is fixed (65px); desktop/tablet headers sit over each hero */}
      <body className="pt-[65px] sm:pt-0">{children}</body>
    </html>
  );
}
