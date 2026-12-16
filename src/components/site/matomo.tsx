"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { matomoSetupScript, paq } from "./matomo-track";

export { trackMatomoEvent } from "./matomo-track";

/*
 * Matomo, self-hosted, in cookieless mode (no consent banner needed; see the Privacy
 * policy "Cookies" section). Off unless both env vars are set in Vercel:
 * NEXT_PUBLIC_MATOMO_URL (e.g. https://matomo.example.com/) and NEXT_PUBLIC_MATOMO_SITE_ID.
 */
const MATOMO_URL = process.env.NEXT_PUBLIC_MATOMO_URL?.replace(/\/?$/, "/");
const SITE_ID = process.env.NEXT_PUBLIC_MATOMO_SITE_ID;

export function Matomo() {
  const pathname = usePathname();
  const search = useSearchParams();
  const first = useRef(true);

  // Page views after client-side navigation (the first one is sent by the setup below)
  useEffect(() => {
    if (!MATOMO_URL || !SITE_ID) return;
    if (first.current) {
      first.current = false;
      return;
    }
    const q = search.toString();
    paq().push(["setCustomUrl", pathname + (q ? `?${q}` : "")]);
    paq().push(["setDocumentTitle", document.title]);
    paq().push(["trackPageView"]);
  }, [pathname, search]);

  if (!MATOMO_URL || !SITE_ID) return null;
  return (
    <Script id="matomo" strategy="afterInteractive">
      {matomoSetupScript(MATOMO_URL, SITE_ID)}
    </Script>
  );
}
