import Image from "next/image";
import Link from "next/link";

/** Figma "06 Founder strip · links to About page" — 29:252 / 311:284 / 311:713. */
export function HomeFounder() {
  return (
    <section className="bg-cream py-14">
      <div className="container-site flex flex-col items-start gap-10 sm:flex-row sm:items-center">
        <Image
          src="/site/tylan-round.png"
          alt="Tylan Miller"
          width={120}
          height={120}
          className="size-[120px] shrink-0"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="text-eyebrow font-semibold tracking-[0.06em] text-burnt-orange">CAO · CTO</p>
          <h2 className="text-h3 lg:whitespace-nowrap">Built by Tylan Miller, CAO · CTO</h2>
          <p className="text-nav font-medium whitespace-pre-wrap text-ink-soft">
            16 years of API &amp; workflow experience{"  ·  "}Claude Code Los Angeles Ambassador{"  ·  "}Zapier,
            Make &amp; n8n node creator
          </p>
        </div>
        <Link
          href="/about"
          className="flex min-h-11 shrink-0 items-center text-[16px] leading-[1.4] font-semibold text-rust hover:underline"
        >
          About Tylan →
        </Link>
      </div>
    </section>
  );
}
