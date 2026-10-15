"use client";

import { useEffect, useRef, useState } from "react";

const HUB_ORIGIN = "https://hub.otakusolutions.io";

/**
 * The hub's booking page in a frame that grows to fit it. The hub posts its height
 * ({ type: "otaku-booking-height", height }) on every step, so the form never scrolls
 * inside the frame. Until a height arrives, the frame is tall enough for the calendar.
 */
export function HubBookingFrame({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== HUB_ORIGIN || e.source !== ref.current?.contentWindow) return;
      const d = e.data as { type?: string; height?: unknown };
      if (d?.type === "otaku-booking-height" && typeof d.height === "number" && d.height > 0) {
        setHeight(Math.ceil(d.height));
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={ref}
      src={src}
      title={title}
      style={height ? { height } : undefined}
      className="border-rule h-[1450px] w-full rounded-[16px] border bg-white sm:h-[1000px]"
    />
  );
}
