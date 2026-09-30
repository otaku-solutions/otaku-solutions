"use client";

import { useState } from "react";

/*
 * Comparison table on a ruled page (Figma "Membership vs Otaku for Teams" 232:4139; the
 * Membership page's "Free vs Membership" uses the same layout). Tablet and desktop show
 * both plans side by side. On phone a toggle picks which plan is shown beside the row
 * labels (Figma phone 337:11691, "Comparison toggle").
 */

export type Cell = {
  mark?: "yes" | "no";
  text?: string;
  href?: string;
  external?: boolean;
};
export type CompareRow = { label: string; cells: [Cell, Cell] };
export type CompareGroup = { name: string; rows: CompareRow[] };
export type Plan = { name: string; sub: string };

function Mark({ kind }: { kind: "yes" | "no" }) {
  return kind === "yes" ? (
    <span className="bg-rust text-label-xs text-cream flex size-6 shrink-0 items-center justify-center rounded-full font-bold">
      <span aria-hidden>✓</span>
      <span className="sr-only">Included</span>
    </span>
  ) : (
    <span className="bg-lilac text-label-xs text-muted flex h-6 w-[88px] shrink-0 items-center justify-center rounded-full font-bold sm:w-6">
      <span aria-hidden>—</span>
      <span className="sr-only">Not included</span>
    </span>
  );
}

function CellBody({ cell, strong }: { cell: Cell; strong: boolean }) {
  const text = cell.href ? (
    <a
      href={cell.href}
      {...(cell.external ? { target: "_blank", rel: "noopener" } : {})}
      className="text-rust font-bold underline-offset-2 hover:underline"
    >
      {cell.text}
    </a>
  ) : (
    cell.text
  );
  return (
    <div className="flex flex-col items-start gap-x-3 gap-y-2 sm:flex-row">
      {cell.mark && <Mark kind={cell.mark} />}
      {cell.text && (
        <span className={`text-body-m ${strong || !cell.mark ? "text-ink" : "text-muted"}`}>
          {text}
        </span>
      )}
    </div>
  );
}

export function ComparisonTable({
  title,
  intro,
  plans,
  groups,
}: {
  title: string;
  intro: string;
  plans: [Plan, Plan];
  groups: CompareGroup[];
}) {
  const [pick, setPick] = useState<0 | 1>(0);
  const show = (i: number) => (i === pick ? "" : "hidden sm:table-cell");
  const col = (i: number) => (i === 1 ? "bg-butter" : "");

  return (
    <section className="bg-cream sm:py-section py-16">
      <div className="container-site">
        <div className="bg-paper rounded-[6px] px-4 py-10 sm:px-10 lg:py-12 lg:pr-14 lg:pl-24">
          <h2 className="text-h2">{title}</h2>
          <p className="text-body-l">{intro}</p>

          <div
            role="group"
            aria-label="Show plan"
            className="border-rule mt-6 grid grid-cols-2 gap-1 rounded-[12px] border p-1 sm:hidden"
          >
            {plans.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={pick === i}
                onClick={() => setPick(i as 0 | 1)}
                className={`text-label-s min-h-11 rounded-[8px] px-2 font-bold transition-colors ${
                  pick === i ? "bg-ink text-cream" : "text-ink"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>

          <table className="mt-6 w-full border-collapse text-left sm:table-fixed">
            <thead>
              <tr className="border-rule border-b">
                <td className="w-[40%] py-4 sm:w-[34%]" />
                {plans.map((p, i) => (
                  <th
                    key={p.name}
                    scope="col"
                    className={`text-label-xs px-3 py-4 align-top font-bold sm:px-5 ${i === 1 ? "sm:w-[37%]" : "sm:w-[29%]"} ${show(i)} ${col(i)} ${
                      i === 1 ? "text-rust" : "text-muted"
                    }`}
                  >
                    <span className="block uppercase">{p.name}</span>
                    <span className="block">{p.sub}</span>
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map((g) => (
              <tbody key={g.name}>
                <tr>
                  <th
                    colSpan={3}
                    scope="colgroup"
                    className="text-eyebrow text-rust pt-7 pb-2 font-bold tracking-[0.08em] uppercase"
                  >
                    {g.name}
                  </th>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.label} className="border-rule border-b">
                    <th
                      scope="row"
                      className="text-label-m py-4 pr-3 align-top font-sans font-bold"
                    >
                      {r.label}
                    </th>
                    {r.cells.map((c, i) => (
                      <td key={i} className={`px-3 py-4 align-top sm:px-5 ${show(i)} ${col(i)}`}>
                        <CellBody cell={c} strong={i === 1} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
