import { ButtonLink } from "../button";
import { EXTERNAL } from "../nav-data";

const CARDS = [
  {
    eyebrow: "FREE COURSE · 16 LESSONS",
    title: "AI-First Operations",
    body: "The starter course: automation as a discipline, with AI as the way you run it and APIs underneath everything.",
    cta: "Start the course →",
    href: "/free#ai-first-operations",
    external: false,
  },
  {
    eyebrow: "FREE COURSE · 11 LESSONS",
    title: "Vibe Code Literacy",
    body: "Build a real app with a coding agent, save it to GitHub, and put it live.",
    cta: "Start the course →",
    href: "/free#vibe-code-literacy",
    external: false,
  },
  {
    eyebrow: "FREE · LIVE",
    title: "Workshops and videos",
    body: "Free live build workshops on Luma, and videos on YouTube.",
    cta: "See upcoming workshops →",
    href: EXTERNAL.liveWorkshops,
    external: true,
  },
];

/** Figma "07 Start free · try before you buy" — 29:381 / 311:254 / 311:683. */
export function HomeStartFree({
  title = "Start free",
  intro = "See how we teach before you buy anything, whether you’re a team or learning on your own.",
  wideIntro = false,
}: {
  title?: string;
  intro?: string;
  /** About's longer intro runs on one line (Figma 257:4460). */
  wideIntro?: boolean;
} = {}) {
  return (
    <section className="bg-cream py-section">
      <div className="container-site flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <p className="text-label-xs font-bold">FREE</p>
          <h2 className="text-h1">{title}</h2>
          <p className={`text-body-l ${wideIntro ? "max-w-[820px]" : "max-w-[520px]"}`}>{intro}</p>
        </div>
        <div className="flex flex-col gap-4 lg:flex-row">
          {CARDS.map((c) => (
            <div
              key={c.title}
              className="bg-paper shadow-ink flex flex-1 flex-col gap-3.5 rounded-[10px] p-9 lg:h-[341px]"
            >
              <p className="text-label-xs font-bold">{c.eyebrow}</p>
              <h3 className="text-h4">{c.title}</h3>
              <p className="text-body-m">{c.body}</p>
              <div className="min-h-px flex-1" />
              <ButtonLink
                href={c.href}
                external={c.external}
                variant="secondary"
                className="w-full px-6 py-3.5 sm:w-auto sm:self-start"
              >
                {c.cta}
              </ButtonLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
