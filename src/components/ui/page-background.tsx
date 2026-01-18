"use client";

import { usePathname } from "next/navigation";
import { BackgroundEffects } from "./background-effects";

export function PageBackground() {
  const pathname = usePathname();

  // Don't render background on playground or admin pages
  if (pathname?.startsWith("/playground") || pathname?.startsWith("/admin")) {
    return null;
  }

  return <BackgroundEffects />;
}
