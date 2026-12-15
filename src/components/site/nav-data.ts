// Site navigation, as designed in Figma (Menus and parts → Nav dropdowns,
// Mobile menu 315:7037). Hrefs follow the approved routes in the build spec.

// The free call. /book embeds the FluentBooking "Free call" event from the hub,
// so every button shares one link.
export const BOOK_CALL_URL = "/book";

// Free call for partnerships, community groups and government offices. /book/partnerships
// embeds the FluentBooking "Partnerships" event.
export const PARTNERSHIP_CALL_URL = "/book/partnerships";

// The paid booking checkout on otaku-booking. Only the Services page books through it.
export const PAID_CALL_URL = "https://book.otakusolutions.io";

// Custom form on otaku-booking for buying a block of hours.
export const BUY_HOURS_URL = "https://book.otakusolutions.io/book";

// FluentCart instant checkout on the hub: one link per price (the FluentCart variation id).
const hubCheckout = (variation: number) =>
  `https://hub.otakusolutions.io/?fluent-cart=instant_checkout&item_id=${variation}&quantity=1`;

export const CHECKOUT = {
  membershipMonthly: hubCheckout(3),
  membershipQuarterly: hubCheckout(4),
  membership6Months: hubCheckout(5),
  membershipAnnual: hubCheckout(6),
  cohortPass: hubCheckout(2),
} as const;

// External destinations that aren't in the Figma file yet.
export const EXTERNAL = {
  liveWorkshops: "https://luma.com/otaku-solutions",
  youtube: "https://www.youtube.com/@otakusolutions",
  // Fluent Forms application on the hub; each submission becomes a pending FluentAffiliate affiliate.
  partnerApplication: "https://hub.otakusolutions.io/partner-application/",
} as const;

export type NavItem = { label: string; href: string; note?: string; external?: boolean };
export type NavGroup = { label: string; heading: string; items: NavItem[] };

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Work With Us",
    heading: "WORK WITH US",
    items: [
      { label: "Services", href: "/services", note: "Education, consulting and development · one block of hours" },
      { label: "The Retainer", href: "/retainer", note: "Unlimited requests, one at a time · monthly" },
    ],
  },
  {
    label: "For Individuals",
    heading: "FOR INDIVIDUALS",
    items: [
      { label: "Membership", href: "/membership", note: "For individuals · library, live, community" },
      { label: "Live cohort", href: "/cohort", note: "For individuals · 5 weeks" },
    ],
  },
  {
    label: "For Companies",
    heading: "FOR COMPANIES",
    items: [
      { label: "Otaku for Teams", href: "/teams", note: "All year · every employee" },
      { label: "AI Education", href: "/programs/ai-education", note: "For companies · 5–6 weeks" },
      { label: "AI Cowork", href: "/programs/ai-cowork", note: "For companies · 5–10 weeks" },
      { label: "AI Automation", href: "/programs/ai-automation", note: "For companies · 5–6 weeks" },
      { label: "Production-Ready Agents", href: "/programs/production-ready-agents", note: "For companies · 5–8 weeks" },
      { label: "Workshops", href: "/workshops", note: "One session · built for your team" },
    ],
  },
  {
    label: "Free",
    heading: "FREE",
    items: [
      { label: "AI-First Operations", href: "/free#ai-first-operations", note: "Self-paced course" },
      { label: "Vibe Code Literacy", href: "/free#vibe-code-literacy", note: "Self-paced course" },
      { label: "Tutorials", href: "/resources/tutorials", note: "Step-by-step guides" },
      { label: "Live workshops", href: EXTERNAL.liveWorkshops, note: "Live, on Luma", external: true },
      { label: "YouTube", href: EXTERNAL.youtube, external: true },
    ],
  },
];

export const PARTNERS = { label: "Partners", href: "/partners" };
export const ABOUT = { label: "About", href: "/about" };
