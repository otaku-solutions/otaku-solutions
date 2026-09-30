import { getImageProps } from "next/image";
import Link from "next/link";
import { ToolChip } from "../tool-chip";

const PROGRAMS = [
  {
    name: "AI Education",
    href: "/programs/ai-education",
    pitch: "You already use AI. Now make it earn its keep.",
    who: "For people already using AI who want better results from it.",
    weeks: "5–6 WEEKS",
    tools: [["claude", "Claude"], ["openai", "OpenAI"], ["gemini", "Gemini"]],
  },
  {
    name: "AI Cowork",
    href: "/programs/ai-cowork",
    pitch: "You’re using it well. Now hand it the work.",
    who: "For companies ready to hand real work to an assistant.",
    weeks: "5–10 WEEKS",
    tools: [["claude", "Claude"], ["openai", "OpenAI"], ["codex", "Codex"]],
  },
  {
    name: "AI Automation",
    href: "/programs/ai-automation",
    pitch: "You’ve hit what the tool can do. Build past it.",
    who: "For companies who have hit the ceiling of a no-code tool.",
    weeks: "5–6 WEEKS",
    tools: [["zapier", "Zapier"], ["make", "Make"], ["n8n", "n8n"]],
  },
  {
    name: "Production-Ready Agents",
    href: "/programs/production-ready-agents",
    pitch: "Anyone can get an agent working once. This is how you run one.",
    who: "For companies who want to own their agents outright.",
    weeks: "5–8 WEEKS",
    tools: [["mastra", "Mastra"], ["supabase", "Supabase"], ["turso", "Turso"]],
  },
] as const;

/** Figma "04 Programs · doors open on scroll" — 29:175 / 311:165 / 311:594. */
export function HomePrograms() {
  const common = { alt: "", sizes: "100vw" } as const;
  const { props: { srcSet: desktop } } = getImageProps({ ...common, src: "/site/programs-room-desktop.jpg", width: 1440, height: 886 });
  const { props: { srcSet: tablet } } = getImageProps({ ...common, src: "/site/programs-room-tablet.jpg", width: 768, height: 1008 });
  const { props: phone } = getImageProps({ ...common, src: "/site/programs-room-phone.jpg", width: 390, height: 1551 });

  return (
    <section id="programs" className="relative isolate overflow-hidden bg-lilac text-ink">
      <picture>
        <source media="(min-width: 1024px)" srcSet={desktop} />
        <source media="(min-width: 640px)" srcSet={tablet} />
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img {...phone} className="absolute inset-0 -z-10 size-full object-cover" />
      </picture>

      <div className="container-site flex flex-col gap-6 pt-5 pb-16 sm:gap-8 sm:pt-7 sm:pb-[110px] lg:min-h-[886px] lg:gap-0 lg:pt-14 lg:pb-[60px]">
        <div className="flex flex-col gap-6 sm:gap-8 lg:gap-0 lg:pl-[30px]">
          <p className="text-label-xs font-bold">FOR COMPANIES</p>
          <h2 className="text-h1 lg:mt-4">
            Stop waiting on a developer. <br className="hidden sm:inline" />
            Train your team.
          </h2>
          <p className="max-w-[600px] text-body-l lg:mt-4">
            Four programs, each shaped around what your team is trying to get done.
          </p>
        </div>
        <div className="hidden flex-1 lg:block" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((p) => (
            <li key={p.name} className="flex">
              <Link
                href={p.href}
                className="group flex w-full flex-col gap-3 rounded-[10px] bg-paper p-[22px] shadow-ink transition duration-150 ease-out motion-safe:hover:-translate-y-px lg:h-[295px]"
              >
                <h3 className="text-h4 lg:min-h-[52px]">{p.name}</h3>
                <p className="text-body lg:min-h-[46px]">{p.pitch}</p>
                <p className="text-body opacity-75 lg:text-meta lg:font-medium">{p.who}</p>
                <div className="flex items-center gap-2">
                  <span className="text-eyebrow font-semibold tracking-[0.06em] whitespace-nowrap">{p.weeks}</span>
                  {p.tools.map(([n, l]) => (
                    <ToolChip key={n} name={n} label={l} />
                  ))}
                </div>
                <span aria-hidden className="h-px sm:hidden" />
                <span className="text-label-s font-bold text-rust group-hover:underline sm:mt-auto">
                  See program →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
