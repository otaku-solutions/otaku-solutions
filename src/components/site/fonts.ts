import localFont from "next/font/local";

// Site fonts, shared by the (site) layout and the global 404 page. Self-hosted (src/fonts)
// so builds never depend on downloading from Google Fonts.
export const newsreader = localFont({
  variable: "--font-newsreader",
  src: [
    { path: "../../fonts/newsreader-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/newsreader-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
  display: "swap",
});

// Variable font: one file covers weights 200–800.
export const manrope = localFont({
  variable: "--font-manrope",
  src: "../../fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
});

// Code blocks in tutorials. Not preloaded: only tutorial pages use it.
export const dmMono = localFont({
  variable: "--font-dm-mono",
  src: "../../fonts/dm-mono-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
  preload: false,
});
