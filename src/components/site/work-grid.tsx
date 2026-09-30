import Image from "next/image";

// Figma "Work grid · 6 kinds × 18 tiles (shared)" (296:4808). Used on the
// homepage and the Services page. Desktop 6 columns, tablet 3; on phone each
// kind is one row of its 3 tiles (fixed, no sideways scrolling).
const KINDS: { name: string; tiles: [string, string][] }[] = [
  { name: "Automations", tiles: [["Data transfers", "data-transfers"], ["Data syncs", "data-syncs"], ["Routers", "routers"]] },
  { name: "AI Workflows", tiles: [["Summarizers", "summarizers"], ["Extractors", "extractors"], ["Generators", "generators"]] },
  { name: "AI Agents", tiles: [["Research agents", "research-agents"], ["Inbox agents", "inbox-agents"], ["Internal agents", "internal-agents"]] },
  { name: "Alert Systems", tiles: [["Custom alerts", "custom-alerts"], ["Interactive alerts", "interactive-alerts"], ["Reporting alerts", "reporting-alerts"]] },
  { name: "Applications", tiles: [["Small apps you sell", "micro-saas"], ["Customer portals", "customer-portals"], ["Surveys", "surveys"]] },
  { name: "Internal Tools", tiles: [["Dashboards", "dashboards"], ["Admin panels", "admin-panels"], ["Team portals", "team-portals"]] },
];

export function WorkGrid() {
  return (
    <div className="grid w-full grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-x-4 nav:grid-cols-6 nav:gap-4">
      {KINDS.map((kind) => (
        <div key={kind.name} data-story="work-kind" className="flex min-w-0 flex-col gap-2.5 sm:gap-3.5 nav:items-center">
          <h3 className="font-sans text-label font-bold text-rust sm:text-label-m">{kind.name}</h3>
          <ul
            aria-label={kind.name}
            className="grid grid-cols-3 gap-2 sm:flex sm:flex-col sm:gap-3.5 nav:w-full"
          >
            {kind.tiles.map(([label, slug]) => (
              <li
                key={slug}
                className="flex min-w-0 flex-col items-center justify-start gap-2 rounded-[12px] border-[1.5px] border-ink bg-paper px-2 pt-2 pb-2.5 sm:h-[169px] sm:justify-center sm:gap-2.5 sm:px-3 sm:pt-3 sm:pb-3.5"
              >
                <Image
                  src={`/site/work/${slug}.png`}
                  alt=""
                  width={130}
                  height={110}
                  className="aspect-[130/110] h-auto w-full rounded-[6px] object-cover sm:h-[110px] sm:w-[130px]"
                />
                <p className="text-center text-label-xs font-semibold sm:text-label-s sm:whitespace-nowrap">{label}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
