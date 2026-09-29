import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SessionProvider } from "@/components/session-provider";
import { ModeProvider } from "@/contexts/mode-context";
import { PageBackground } from "@/components/ui/page-background";
import { ConvexClientProvider } from "./ConvexClientProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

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
      <body className={`${inter.variable} antialiased`}>
        <ConvexClientProvider>
          <SessionProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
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
