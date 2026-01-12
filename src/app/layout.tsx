import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SessionProvider } from "@/components/session-provider";
import { PageBackground } from "@/components/ui/page-background";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Otaku Solutions | Master Automation & AI",
  description: "Learn automation and AI with expert-led training programs. Master no-code tools, AI assistants, and automation workflows to transform your productivity.",
  keywords: ["automation", "AI", "artificial intelligence", "no-code", "training", "courses", "ChatGPT", "Make", "Zapier"],
  authors: [{ name: "Otaku Solutions" }],
  openGraph: {
    title: "Otaku Solutions | Master Automation & AI",
    description: "Learn automation and AI with expert-led training. Master no-code tools and AI assistants.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Otaku Solutions | Master Automation & AI",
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
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SessionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <PageBackground />
            {children}
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
