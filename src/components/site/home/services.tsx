import Link from "next/link";
import { ButtonLink } from "../button";
import { LottiePlay } from "../lottie-play";

const SERVICES = [
  {
    name: "Education",
    icon: "graduation-cap",
    motion: "icon-education",
    outcome: "You walk away with capability: you can now do it.",
    body: "One-on-one time learning how to do something, mainly automation and AI.",
  },
  {
    name: "Consulting",
    icon: "compass",
    motion: "icon-consulting",
    outcome: "You walk away with a decision: you know what to do.",
    body: "Decisions about the business: automation, AI, system architecture.",
  },
  {
    name: "Development",
    icon: "hammer",
    motion: "icon-development",
    outcome: "You walk away with an artifact: the thing exists and runs.",
    body: "Actually building the projects: automations, AI, internal tools, apps.",
  },
];

/** Figma "02 Services" — Desktop 29:80 · Tablet 311:134 · Phone 311:563. */
export function HomeServices() {
  return (
    <section className="bg-cream py-[110px]">
      <div className="container-site flex flex-col items-center gap-10">
        <h2 className="text-center text-h1 text-rust">Three services, one block of hours</h2>
        <p className="max-w-[760px] text-center text-body-l">
          Buy a block of hours and use it for any mix of education, consulting and development. Three hours
          might be one of each.
        </p>
        <div className="flex w-full flex-col gap-7 lg:flex-row">
          {SERVICES.map((s, i) => (
            <Link
              key={s.name}
              href="/services"
              className="flex flex-1 flex-col gap-3.5 rounded-[10px] border-[1.5px] border-ink bg-paper px-4 pt-4 pb-7 transition duration-150 ease-out hover:shadow-card motion-safe:hover:-translate-y-px"
            >
              <div className="relative aspect-[373/300] w-full bg-lilac">
                <div className="absolute top-1/2 left-1/2 aspect-square w-[42%] -translate-x-1/2 -translate-y-1/2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/site/icons/badge.svg"
                    alt=""
                    className="absolute inset-[-7.69%_-11.54%_-15.38%_-11.54%] size-auto max-w-none"
                    style={{ width: "123.08%", height: "123.08%" }}
                  />
                  <LottiePlay
                    src={`/site/motion/${s.motion}.json`}
                    delayMs={i * 120}
                    className="absolute top-1/2 left-1/2 w-[92%] -translate-x-1/2 -translate-y-1/2"
                    still={
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`/site/icons/${s.icon}.svg`} alt="" className="mx-auto w-1/2" />
                    }
                  />
                </div>
              </div>
              <h3 className="text-h4">{s.name}</h3>
              <p className="text-label font-bold">{s.outcome}</p>
              <p className="text-body text-ink-soft">{s.body}</p>
            </Link>
          ))}
        </div>
        <div className="flex w-full flex-col items-center gap-2.5 sm:w-auto sm:flex-row sm:gap-6">
          <ButtonLink href="/services" variant="onDarkSolid" className="w-full bg-rust px-6 py-3.5 hover:bg-burnt-orange sm:w-auto">
            See services and book →
          </ButtonLink>
          <Link href="/retainer" className="text-label-s font-bold text-rust hover:underline">
            Ongoing work with no end date? See the Retainer →
          </Link>
        </div>
      </div>
    </section>
  );
}
