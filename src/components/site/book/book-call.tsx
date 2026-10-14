"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

// The one free call. What it's about, and any detail, is asked in Cal.com's booking form.
const CAL_LINK = "tylanmiller/solutions";

const EYEBROW = "text-eyebrow text-muted font-bold tracking-[0.08em]";

/**
 * Figma "Page · Book a call" (438:7543): the intro beside the booking calendar.
 * Desktop: calendar on the right. Tablet and phone: calendar under the intro, then
 * "What happens next".
 */
export function BookCall() {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "free-call" });
      cal("ui", {
        theme: "light",
        layout: "month_view",
        hideEventTypeDetails: false,
        cssVarsPerTheme: { light: { "cal-brand": "#1e2033" }, dark: { "cal-brand": "#1e2033" } },
      });
    })();
  }, []);

  return (
    <div className="container-site nav:pt-[169px] flex flex-col gap-8 pt-12 pb-16 sm:pt-[150px] lg:grid lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-6 lg:pb-24">
      <div className="flex flex-col items-start gap-4 lg:col-start-1 lg:row-start-1">
        <p className="text-eyebrow text-rust font-bold tracking-[0.08em]">BOOK A FREE CALL</p>
        <h1 className="text-display-l">What’s eating your week?</h1>
        <p className="text-body-l">
          Bring the process that is costing you the most time, or anything else you want to talk
          about.
        </p>
        <p className="text-meta text-muted font-medium">
          Free, 30 minutes. Pick a time, then tell us what you want to talk about.
        </p>
      </div>

      <div className="bg-paper border-rule shadow-card min-h-[640px] overflow-hidden rounded-[20px] border lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
        <Cal
          namespace="free-call"
          calLink={CAL_LINK}
          style={{ width: "100%", height: "100%", overflow: "auto" }}
          config={{ layout: "month_view", theme: "light" }}
        />
      </div>

      <div className="flex flex-col gap-2 lg:col-start-1 lg:row-start-2">
        <p className={EYEBROW}>WHAT HAPPENS NEXT</p>
        <ol className="text-body-s list-decimal pl-5">
          <li>Pick a time that suits you.</li>
          <li>Tell us what you want to talk about, and add any detail.</li>
          <li>You get a confirmation email with the call link.</li>
        </ol>
      </div>
    </div>
  );
}
