import Image from "next/image";

/* Figma "Page · About" (Desktop 16:214) sections that only the About page uses. */

const I = (name: string) => `/site/icons/${name}.svg`;

const CREDENTIALS = [
  {
    icon: "history-rust-xs",
    text: "16 years of API and workflow experience, automating since IFTTT launched",
  },
  { icon: "bot-rust-xs", text: "Building automation with AI since ChatGPT launched" },
  { icon: "briefcase-rust-xs", text: "Running Otaku Solutions since 2020" },
  { icon: "award-rust-xs", text: "Gamma Ambassador" },
  { icon: "workflow-rust-xs", text: "Creator of Zapier, Make and n8n nodes" },
  { icon: "layers-rust-xs", text: "WordPress, GoHighLevel and 20+ CRMs" },
];

/**
 * "Founder" (110:1558): Tylan's taped polaroid beside the bio and credentials. Photo beside
 * the text from tablet up, above it on phone.
 */
export function AboutFounder() {
  return (
    <section className="bg-cream sm:py-section py-16">
      <div className="container-site flex flex-col items-center gap-10 sm:flex-row sm:items-start sm:gap-10 lg:items-center lg:justify-center lg:gap-[72px]">
        {/* Polaroid */}
        <div className="relative w-[240px] shrink-0 pt-4 sm:w-[220px] lg:w-[270px]">
          <figure className="flex rotate-2 flex-col items-center gap-4 bg-white p-4 shadow-[0_10px_22px_rgb(26_26_64/0.12)] lg:p-5">
            <Image
              src="/site/tylan-polaroid.webp"
              alt="Tylan Miller"
              width={456}
              height={722}
              sizes="(min-width: 1024px) 230px, 200px"
              className="aspect-[228/360] w-full object-cover"
            />
            <figcaption className="text-quote-s font-serif font-semibold whitespace-nowrap italic">
              Tylan Miller · CTAO
            </figcaption>
          </figure>
          <span
            aria-hidden
            className="bg-tape absolute top-0 left-1/2 h-[30px] w-[110px] -translate-x-1/2 rotate-4 opacity-85"
          />
        </div>

        {/* Bio */}
        <div className="flex w-full min-w-0 flex-col gap-3.5 lg:max-w-[720px]">
          <p className="text-eyebrow text-rust font-bold tracking-[0.08em]">CTAO</p>
          <h2 className="text-h2">Built by Tylan Miller</h2>
          <p className="text-body-l">
            What a client is hiring, at a fractional level, is a Chief Automation Officer and/or
            CTO.
          </p>
          <ul className="bg-paper flex flex-col rounded-[12px] px-5 py-3 sm:px-7 sm:py-5">
            {CREDENTIALS.map((c, i) => (
              <li
                key={c.text}
                className={`flex items-center gap-3.5 py-2.5 ${
                  i < CREDENTIALS.length - 1 ? "border-rule border-b" : ""
                }`}
              >
                <span className="bg-lilac flex size-8 shrink-0 items-center justify-center rounded-full">
                  <img src={I(c.icon)} alt="" width={16} height={16} className="size-4" />
                </span>
                <span className="text-body">{c.text}</span>
              </li>
            ))}
          </ul>
          <a
            href="https://chowderr.dev"
            target="_blank"
            rel="noopener"
            className="text-rust flex min-h-11 items-center self-start text-[16px] leading-[1.4] font-semibold hover:underline"
          >
            About Tylan →
          </a>
        </div>
      </div>
    </section>
  );
}

export type Fact = { label: string; value: string };

/**
 * "Key facts" (257:4489): a ruled page of label and value rows. Side by side from tablet up;
 * label above value on phone.
 */
export function KeyFacts({ facts }: { facts: Fact[] }) {
  return (
    <section className="bg-lilac py-16 sm:pt-[90px] sm:pb-[100px]">
      <div className="container-site">
        <div className="bg-paper rounded-[8px] px-5 py-10 sm:px-10 lg:px-[76px] lg:py-14">
          <h2 className="text-h2 mb-6">Key facts</h2>
          <dl>
            {facts.map((f) => (
              <div
                key={f.label}
                className="flex flex-col gap-1 border-b border-[#b9b5e6] py-4 sm:flex-row sm:gap-6"
              >
                <dt className="text-label-s text-rust shrink-0 font-bold sm:w-[200px] lg:w-[280px]">
                  {f.label}
                </dt>
                <dd className="text-body">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
