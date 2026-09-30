"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "../button";
import { BOOK_CALL_URL } from "../nav-data";

/**
 * Phone-only call bar pinned to the bottom of the screen (Figma "Sticky call bar" 347:17737).
 * It slides away once the closing section, which has its own call button, reaches the
 * screen, so the close and footer are never covered, and comes back when scrolling up.
 */
export function PhoneCallBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const close = document.getElementById("close-heading")?.closest("section");
    if (!close) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      setHidden(close.getBoundingClientRect().top < window.innerHeight);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      inert={hidden}
      className={`border-lilac-line bg-cream fixed inset-x-0 bottom-0 z-40 border-t px-6 py-3 transition-transform duration-300 ease-out motion-reduce:transition-none sm:hidden ${
        hidden ? "translate-y-full" : ""
      }`}
    >
      <ButtonLink
        href={BOOK_CALL_URL}
        external
        variant="onDarkSolid"
        className="bg-rust hover:bg-burnt-orange w-full"
      >
        Book a free call →
      </ButtonLink>
    </div>
  );
}
