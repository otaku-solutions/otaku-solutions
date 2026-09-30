"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { LottieRefCurrentProps } from "lottie-react";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

/**
 * Plays a Lottie file from /public once when it scrolls into view (or on
 * load), per the motion table in the build spec. With reduced motion the
 * `still` element is shown instead of the animation.
 */
export function LottiePlay({
  src,
  still,
  delayMs = 0,
  loop = false,
  trigger = "view",
  fit = "contain",
  className,
}: {
  src: string;
  still: React.ReactNode;
  delayMs?: number;
  loop?: boolean;
  trigger?: "view" | "load";
  /** "cover" fills the box and crops the edges (hero frame). */
  fit?: "contain" | "cover";
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const player = useRef<LottieRefCurrentProps>(null);
  const [data, setData] = useState<object | null>(null);
  const [reduced, setReduced] = useState(false);
  const [go, setGo] = useState(false);

  // Scroll-triggered files wait until they are close to the viewport, so the player
  // and the JSON don't load with the page
  const [near, setNear] = useState(trigger === "load");

  useEffect(() => {
    if (near || !box.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), {
      rootMargin: "300px 0px",
    });
    io.observe(box.current);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      return;
    }
    if (!near) return;
    let alive = true;
    fetch(src)
      .then((r) => r.json())
      .then((j) => alive && setData(j))
      .catch(() => alive && setReduced(true));
    return () => {
      alive = false;
    };
  }, [src, near]);

  useEffect(() => {
    if (!data || !box.current) return;
    if (trigger === "load") {
      const t = setTimeout(() => setGo(true), delayMs);
      return () => clearTimeout(t);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => setGo(true), delayMs);
          if (!loop) io.disconnect();
        } else if (loop) {
          player.current?.pause();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, [data, delayMs, loop, trigger]);

  // The player can mount after `go` flips (it loads on demand), so play on both
  const goRef = useRef(false);
  useEffect(() => {
    goRef.current = go;
    if (go) player.current?.play();
  }, [go]);

  return (
    <div ref={box} className={className}>
      {reduced || !data ? (
        reduced ? (
          still
        ) : null
      ) : (
        <Lottie
          lottieRef={player}
          animationData={data}
          loop={loop}
          autoplay={false}
          onDOMLoaded={() => goRef.current && player.current?.play()}
          renderer="svg"
          rendererSettings={{
            preserveAspectRatio: fit === "cover" ? "xMidYMid slice" : "xMidYMid meet",
          }}
          className="size-full"
        />
      )}
    </div>
  );
}
