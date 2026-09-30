"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";

/*
 * Matomo, self-hosted, in cookieless mode (no consent banner needed; see the Privacy
 * policy "Cookies" section). Off unless both env vars are set in Vercel:
 * NEXT_PUBLIC_MATOMO_URL (e.g. https://matomo.example.com/) and NEXT_PUBLIC_MATOMO_SITE_ID.
 */
const MATOMO_URL = process.env.NEXT_PUBLIC_MATOMO_URL?.replace(/\/?$/, "/");
const SITE_ID = process.env.NEXT_PUBLIC_MATOMO_SITE_ID;

type Paq = unknown[][];
declare global {
  interface Window {
    _paq?: Paq;
  }
}

const paq = () => (window._paq = window._paq || []);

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
      {`var _paq = window._paq = window._paq || [];
_paq.push(["disableCookies"]);
_paq.push(["trackPageView"]);
_paq.push(["enableLinkTracking"]);
_paq.push(["setTrackerUrl", ${JSON.stringify(MATOMO_URL + "matomo.php")}]);
_paq.push(["setSiteId", ${JSON.stringify(SITE_ID)}]);
var d = document, g = d.createElement("script");
g.async = true; g.src = ${JSON.stringify(MATOMO_URL + "matomo.js")};
d.head.appendChild(g);`}
    </Script>
  );
}
