import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { PageBackground } from "@/components/ui/page-background";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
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
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <PageBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
