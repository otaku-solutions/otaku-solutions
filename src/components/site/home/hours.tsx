import { WorkGrid } from "../work-grid";

/** Figma "02b Where your hours can go" — 225:3875 / 311:160 / 311:589. */
export function HomeHours() {
  return (
    <section className="bg-lilac pt-[110px] pb-[140px]">
      <div className="container-site flex flex-col items-center gap-9">
        <h2 className="text-center text-h1 text-rust">Where your hours can go</h2>
        <p className="max-w-[760px] text-center text-body-l">
          Any hour you book can go toward any of these. We can teach you to build it, help you plan it, or
          build it for you.
        </p>
        <WorkGrid />
        <p className="text-center text-nav font-medium">
          Every one is an interface over an API. Learn that, and you’re never locked into a single tool.
        </p>
      </div>
    </section>
  );
}
