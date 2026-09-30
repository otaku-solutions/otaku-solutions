/**
 * Figma "07 Testimonials · video" — 29:259 / 311:291 / 311:720.
 * Renders only when there are real client videos in TESTIMONIALS.
 */
type Testimonial = { videoSrc: string; poster: string; credit: string };

const TESTIMONIALS: Testimonial[] = [];

export function HomeTestimonials() {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section className="bg-linen py-[110px]">
      <div className="container-site flex flex-col gap-9">
        <h2 className="text-h1 text-rust">What clients say</h2>
        <div className="flex flex-col gap-7 sm:grid sm:grid-cols-2 lg:flex lg:flex-row">
          {TESTIMONIALS.map((t) => (
            <figure key={t.videoSrc} className="flex flex-1 flex-col gap-2.5">
              <video
                src={t.videoSrc}
                poster={t.poster}
                controls
                preload="none"
                className="aspect-[816/456] w-full bg-lilac object-cover"
              />
              <figcaption className="text-[16px] leading-[1.4] font-semibold">{t.credit}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
