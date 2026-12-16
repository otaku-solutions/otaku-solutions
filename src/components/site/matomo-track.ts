/*
 * Matomo helpers with no React or Next.js imports, so tests can load them directly.
 */

type Paq = unknown[][];
declare global {
  interface Window {
    _paq?: Paq;
  }
}

/** Matomo's command queue, created if the tracker hasn't set it up yet. */
export const paq = (): Paq => (window._paq = window._paq || []);

/**
 * Queue a Matomo event. Safe when Matomo is off: the command sits in an array nobody reads.
 * Goals in Matomo match on the event action, so keep action strings stable.
 */
export function trackMatomoEvent(category: string, action: string, name?: string) {
  if (typeof window === "undefined") return;
  paq().push(
    name === undefined ? ["trackEvent", category, action] : ["trackEvent", category, action, name]
  );
}

/** The tracker setup snippet: cookieless, heartbeat on so single-page visits get a duration. */
export function matomoSetupScript(matomoUrl: string, siteId: string) {
  return `var _paq = window._paq = window._paq || [];
_paq.push(["disableCookies"]);
_paq.push(["enableHeartBeatTimer"]);
_paq.push(["trackPageView"]);
_paq.push(["enableLinkTracking"]);
_paq.push(["setTrackerUrl", ${JSON.stringify(matomoUrl + "matomo.php")}]);
_paq.push(["setSiteId", ${JSON.stringify(siteId)}]);
var d = document, g = d.createElement("script");
g.async = true; g.src = ${JSON.stringify(matomoUrl + "matomo.js")};
d.head.appendChild(g);`;
}
