import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { SessionProvider } from "@/components/session-provider";
import { ModeProvider } from "@/contexts/mode-context";
import { PageBackground } from "@/components/ui/page-background";
import { dmMono, manrope, newsreader } from "@/components/site/fonts";
import { ConvexClientProvider } from "./ConvexClientProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Otaku Solutions | Educating, Consulting & Building",
  description: "Learn automation and AI with expert-led training programs. Master no-code tools, AI assistants, and automation workflows to transform your productivity.",
  keywords: ["automation", "AI", "artificial intelligence", "no-code", "training", "courses", "ChatGPT", "Make", "Zapier"],
  authors: [{ name: "Otaku Solutions" }],
  openGraph: {
    title: "Otaku Solutions | Educating, Consulting & Building",
    description: "Learn automation and AI with expert-led training. Master no-code tools and AI assistants.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Otaku Solutions | Educating, Consulting & Building",
    description: "Learn automation and AI with expert-led training. Master no-code tools and AI assistants.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${newsreader.variable} ${dmMono.variable} antialiased`}
      >
        <ConvexClientProvider>
          <SessionProvider>
            {/* One brand theme everywhere: no dark mode */}
            <ThemeProvider attribute="class" forcedTheme="light" disableTransitionOnChange>
              <ModeProvider>
                <PageBackground />
                {children}
              </ModeProvider>
            </ThemeProvider>
          </SessionProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
