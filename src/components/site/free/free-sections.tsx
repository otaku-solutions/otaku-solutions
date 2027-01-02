import type { TourPart } from "../program/program-tour";
import { Course, type Module } from "../program/course";

/* Figma "Page · Free" (Desktop 16:200, Tablet 343:11845, Phone 343:12891). */

const I = (name: string) => `/site/icons/${name}.svg`;
const EYEBROW = "text-eyebrow font-bold tracking-[0.08em] uppercase";
const PANEL =
  "bg-navy flex w-full items-center justify-center rounded-[12px] px-4 py-8 sm:px-8 lg:h-[420px] lg:py-0";

/** A course section: heading row, then the course preview. */
export function CourseSection({
  id,
  label,
  tone = "cream",
  ...course
}: {
  id: string;
  label: string;
  tone?: "cream" | "lilac";
  code: string;
  sideTitle: string;
  title: string;
  intro: string;
  modules: Module[];
}) {
  return (
    <section
      id={id}
      className={`sm:py-section scroll-mt-20 py-16 ${tone === "lilac" ? "bg-lilac" : "bg-cream"}`}
    >
      <div className="container-site flex flex-col gap-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 className="text-h2">{course.title}</h2>
          <p className="text-label-xs text-rust font-bold">{label}</p>
        </div>
        <Course {...course} />
      </div>
    </section>
  );
}

/** "Free live workshops": a sample Luma event card. */
function LiveVisual() {
  return (
    <div className={PANEL}>
      <div className="bg-cream flex max-w-full flex-col items-start gap-5 rounded-[16px] p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
        <div className="bg-navy flex flex-col items-center gap-1 rounded-[12px] px-[22px] py-[18px]">
          <img src={I("calendar-cream-lg")} alt="" width={28} height={28} className="size-7" />
          <span className={`${EYEBROW} text-peach`}>LIVE</span>
        </div>
        <div className="flex flex-col items-start gap-2.5">
          <p className="flex items-center gap-2">
            <img src="/site/luma.png" alt="Luma" width={16} height={16} className="size-4" />
            <span className={`${EYEBROW} text-rust`}>FREE · ON LUMA</span>
          </p>
          <p className="text-h3 font-serif font-semibold">Free build workshop</p>
          <p className="text-body-l">Build along with us, live.</p>
          <span className="bg-burnt-orange text-label-s text-cream rounded-[8px] px-[18px] py-2.5 font-bold">
            Register →
          </span>
          <p className="text-caption text-muted">Sample</p>
        </div>
      </div>
    </div>
  );
}

export const LIVE_TOUR: TourPart[] = [
  {
    title: "Free live workshops",
    tag: "LIVE · FREE",
    icon: I("radio-cream-sm"),
    iconLarge: I("radio-cream"),
    visual: <LiveVisual />,
    body: ["Live build workshops on Luma.", "Build along with us, free."],
  },
];
