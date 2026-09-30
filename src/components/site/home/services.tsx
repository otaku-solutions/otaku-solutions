import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "../button";
import { LottiePlay } from "../lottie-play";

const SERVICES = [
  {
    name: "Education",
    motion: "education",
    outcome: "You walk away with capability: you can now do it.",
    body: "One-on-one time learning how to do something, mainly automation and AI.",
  },
  {
    name: "Consulting",
    motion: "consulting",
    outcome: "You walk away with a decision: you know what to do.",
    body: "Decisions about the business: automation, AI, system architecture.",
  },
  {
    name: "Development",
    motion: "development",
    outcome: "You walk away with an artifact: the thing exists and runs.",
    body: "Actually building the projects: automations, AI, internal tools, apps.",
  },
];

/** Figma "02 Services" — Desktop 29:80 · Tablet 311:134 · Phone 311:563. */
export function HomeServices() {
  return (
    <section className="bg-cream py-[110px]">
      <div className="container-site flex flex-col items-center gap-10">
        <h2 className="text-h1 text-rust text-center">Three services, one block of hours</h2>
        <p className="text-body-l max-w-[760px] text-center">
          Buy a block of hours and use it for any mix of education, consulting and development.
          Three hours might be one of each.
        </p>
        <div className="flex w-full flex-col gap-7 lg:flex-row">
          {SERVICES.map((s, i) => (
            <Link
              key={s.name}
              data-story="service-card"
              href="/services"
              className="border-ink bg-paper hover:shadow-card flex flex-1 flex-col gap-3.5 rounded-[10px] border-[1.5px] px-4 pt-4 pb-7 transition-[box-shadow,translate] duration-150 ease-out motion-safe:hover:-translate-y-px"
            >
              <LottiePlay
                src={`/site/motion/services/${s.motion}.json`}
                delayMs={i * 120}
                loop
                fit="cover"
                className="aspect-[373/300] w-full overflow-hidden rounded-[6px] bg-[#faf5eb]"
                still={
                  <Image
                    src={`/site/motion/services/${s.motion}.webp`}
                    alt=""
                    width={746}
                    height={600}
                    sizes="(min-width: 64rem) 373px, 100vw"
                    className="size-full object-cover"
                  />
                }
              />
              <h3 className="text-h4">{s.name}</h3>
              <p className="text-label font-bold">{s.outcome}</p>
              <p className="text-body text-ink-soft">{s.body}</p>
            </Link>
          ))}
        </div>
        <div className="flex w-full flex-col items-center gap-2.5 sm:w-auto sm:flex-row sm:gap-6">
          <ButtonLink
            href="/services"
            variant="onDarkSolid"
            className="bg-rust hover:bg-burnt-orange w-full px-6 py-3.5 sm:w-auto"
          >
            See services and book →
          </ButtonLink>
          <Link href="/retainer" className="text-label-s text-rust font-bold hover:underline">
            Ongoing work with no end date? See the Retainer →
          </Link>
        </div>
      </div>
    </section>
  );
}
