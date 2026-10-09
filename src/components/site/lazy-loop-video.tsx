"use client";

import { useEffect, useRef, useState } from "react";

type Source = { src: string; media?: string };

/**
 * Silent looping background video that only starts downloading when it comes near the
 * viewport (for sections far down the page). The poster shows until then, and is all that
 * shows for visitors who prefer reduced motion.
 */
export function LazyLoopVideo({
  sources,
  poster,
  className,
}: {
  sources: Source[];
  /** Optional: leave out when a picture already sits behind the video. */
  poster?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!near || !el) return;
    el.load();
    el.play().catch(() => {});
  }, [near]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden
      className={className}
    >
      {near &&
        sources.map((s) => <source key={s.src} src={s.src} type="video/mp4" media={s.media} />)}
    </video>
  );
}
