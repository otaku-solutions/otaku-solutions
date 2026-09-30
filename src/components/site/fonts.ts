import { Manrope, Newsreader } from "next/font/google";

// Site fonts, shared by the (site) layout and the global 404 page.
export const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"],
  display: "swap",
});

// Variable font: one file covers weights 200–800.
export const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});
