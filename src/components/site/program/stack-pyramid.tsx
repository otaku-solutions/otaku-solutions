/* "The stack, layer by layer" (Figma Production-Ready Agents 96:605, phone 329:10670). */

type Mark = { src: string; alt: string };
type Chip = { src: string; name: string };

export type StackLayer = {
  eyebrow: string;
  title: string;
  body: string;
  /** Round marks at the right of the layer. */
  marks?: Mark[];
  /** Named tool chips under the text (Observability). */
  chips?: Chip[];
  /** Extra rows of chips with a small label (Deploy: "or any Node.js host"). */
  chipRows?: { label?: string; chips: Chip[] }[];
  also?: string;
  tone?: "navy" | "paper" | "butter";
};

const WIDTHS = [
  "lg:max-w-[560px]",
  "lg:max-w-[680px]",
  "lg:max-w-[800px]",
  "lg:max-w-[920px]",
  "lg:max-w-[1040px]",
  "lg:max-w-[1160px]",
  "",
];

function ChipList({ chips, dark }: { chips: Chip[]; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-x-3.5 gap-y-1.5 lg:justify-end">
      {chips.map((c) => (
        <li
          key={c.name}
          className={`text-label-xxs flex items-center gap-1.5 font-bold ${dark ? "text-cream" : "text-ink"}`}
        >
          <img src={c.src} alt="" width={16} height={16} className="size-4 object-contain" />
          {c.name}
        </li>
      ))}
    </ul>
  );
}

export function StackPyramid({
  layers,
  builtWith,
  rules,
}: {
  layers: StackLayer[];
  builtWith: Chip[];
  rules: string;
}) {
  return (
    <section className="bg-lilac sm:py-section py-16">
      <div className="container-site flex flex-col items-center gap-8 text-center">
        <h2 className="text-h2">The stack, layer by layer</h2>
        <p className="text-body-l max-w-[720px]">
          Every layer a production agent needs, and what we use for each one.
        </p>

        <ol className="flex w-full flex-col items-center gap-2.5 text-left">
          {layers.map((l, i) => {
            const navy = l.tone === "navy";
            const bg = navy ? "bg-navy" : l.tone === "butter" ? "bg-butter" : "bg-paper";
            const hasChips = l.chips || l.chipRows;
            return (
              <li
                key={l.eyebrow}
                className={`border-rule flex w-full flex-col gap-2 rounded-[14px] border px-5 py-4 sm:px-7 sm:py-[18px] lg:flex-row lg:items-center lg:justify-between lg:gap-6 ${bg} ${WIDTHS[Math.min(i, WIDTHS.length - 1)]}`}
              >
                <div className="flex flex-col gap-0.5 lg:shrink-0">
                  <p
                    className={`text-eyebrow-s font-bold tracking-[0.08em] uppercase ${navy ? "text-peach" : "text-rust"}`}
                  >
                    {l.eyebrow}
                  </p>
                  <h3 className={`text-h5 ${navy ? "text-cream" : "text-ink"}`}>{l.title}</h3>
                </div>

                {hasChips ? (
                  <div className="flex flex-col gap-2 lg:items-end lg:text-right">
                    {l.body && <p className="text-body-s text-muted">{l.body}</p>}
                    {l.chips && <ChipList chips={l.chips} />}
                    {l.chipRows?.map((row, r) => (
                      <div
                        key={r}
                        className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 lg:justify-end"
                      >
                        {row.label && (
                          <span className="text-eyebrow-s text-muted font-bold tracking-[0.08em] uppercase">
                            {row.label}
                          </span>
                        )}
                        <ChipList chips={row.chips} />
                      </div>
                    ))}
                    {l.also && <p className="text-caption text-muted opacity-80">{l.also}</p>}
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3.5 lg:justify-end">
                    <p
                      className={`text-body-s lg:text-right ${navy ? "text-cream" : "text-muted"}`}
                    >
                      {l.body}
                    </p>
                    <span className="flex shrink-0 gap-2">
                      {l.marks?.map((m) => (
                        <span
                          key={m.src}
                          className={`flex size-10 items-center justify-center rounded-full ${navy ? "bg-cream" : "bg-lilac"}`}
                        >
                          <img
                            src={m.src}
                            alt={m.alt}
                            width={22}
                            height={22}
                            className="size-[22px] object-contain"
                          />
                        </span>
                      ))}
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <span className="text-eyebrow-s text-muted font-bold tracking-[0.08em] uppercase">
            You build it with a coding agent:
          </span>
          <ChipList chips={builtWith} />
        </div>
        <p className="eyebrow text-rust max-w-[1120px]">{rules}</p>
      </div>
    </section>
  );
}
