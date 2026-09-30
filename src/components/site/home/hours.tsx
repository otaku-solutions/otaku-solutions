import { WorkGrid } from "../work-grid";

/**
 * Figma "02b Where your hours can go" — 225:3875 / 311:160 / 311:589. The Retainer page reuses it
 * as "What counts as a request" (225:3804) with its own heading and intro.
 */
export function HomeHours({
  title = "Where your hours can go",
  intro = "Any hour you book can go toward any of these. We can teach you to build it, help you plan it, or build it for you.",
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <section className="bg-lilac pt-[110px] pb-[140px]">
      <div className="container-site flex flex-col items-center gap-9">
        <h2 className="text-h1 text-rust text-center">{title}</h2>
        <p className="text-body-l max-w-[760px] text-center">{intro}</p>
        <WorkGrid />
      </div>
    </section>
  );
}
