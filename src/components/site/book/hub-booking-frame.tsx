"use client";

import { useEffect, useRef, useState } from "react";
import { trackMatomoEvent } from "../matomo-track";

const HUB_ORIGIN = "https://hub.otakusolutions.io";
const EVENT_SLUG = /^[a-z0-9-]{1,40}$/;

/**
 * The hub's booking page in a frame that grows to fit it. The hub posts its height
 * ({ type: "otaku-booking-height", height }) on every step, so the form never scrolls
 * inside the frame. Until a height arrives, the frame is tall enough for the calendar.
 * When a booking is confirmed the hub posts { type: "otaku-booking-done", event }, which is
 * counted once per mount as the Matomo event "Booking" / "Booked: <event>" (the goal).
 */
export function HubBookingFrame({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const booked = useRef(false);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== HUB_ORIGIN || e.source !== ref.current?.contentWindow) return;
      const d = e.data as { type?: string; height?: unknown; event?: unknown };
      if (d?.type === "otaku-booking-height" && typeof d.height === "number" && d.height > 0) {
        setHeight(Math.ceil(d.height));
      } else if (d?.type === "otaku-booking-done" && typeof d.event === "string" && EVENT_SLUG.test(d.event)) {
        if (booked.current) return;
        booked.current = true;
        trackMatomoEvent("Booking", `Booked: ${d.event}`);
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
