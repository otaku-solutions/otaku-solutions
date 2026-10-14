"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";

// Free Cal.com events. "Discover Automation & AI Opportunities" (25 min) for the work
// options; "Quick Chat" (60 min) for anything that isn't about buying work.
const DISCOVERY_CALL = { calLink: "tylanmiller/solutions", length: "25 minutes" };
const QUICK_CHAT = { calLink: "tylanmiller/quick-chat", length: "up to an hour" };

const OPTIONS = [
  { key: "learn", title: "Learn it", body: "Training for you or your team.", ...DISCOVERY_CALL },
  {
    key: "scope",
    title: "Scope it",
    body: "Find what to automate first, and plan it.",
    ...DISCOVERY_CALL,
  },
  { key: "build", title: "Hand it over", body: "Get it built for you.", ...DISCOVERY_CALL },
  {
    key: "talk",
    title: "Just talk",
    body: "Partnerships, community, or something else.",
    ...QUICK_CHAT,
  },
] as const;

type Choice = (typeof OPTIONS)[number];

const EYEBROW = "text-eyebrow text-muted font-bold tracking-[0.08em]";

/**
 * Figma "Page · Book a call" (438:7543): the intro and "What do you want to do?" beside the
 * booking calendar. The choice is filled into the booking's notes so the call starts on it.
 * Desktop: calendar on the right. Tablet and phone: calendar under the options, then
 * "What happens next".
 */
export function BookCall() {
  const [choice, setChoice] = useState<Choice>(OPTIONS[0]);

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
          Bring the process that is costing you the most time. We will tell you whether to learn it,
          scope it, or hand it over.
        </p>
        <p className="text-meta text-muted font-medium">
          {choice.key === "talk"
            ? `Free, ${choice.length}. Tell us what you'd like to talk about.`
            : `Free, ${choice.length}. We look at what you need and scope it together.`}
        </p>

        <fieldset className="flex w-full flex-col gap-2.5 pt-2">
          <legend className={`${EYEBROW} mb-2.5`}>WHAT DO YOU WANT TO DO?</legend>
          <div className="flex flex-col gap-2.5 sm:grid sm:grid-cols-2 lg:flex lg:flex-col">
            {OPTIONS.map((o) => {
              const on = o.key === choice.key;
              return (
                <label
                  key={o.key}
                  className={`has-[:focus-visible]:ring-burnt-orange flex min-h-11 flex-1 cursor-pointer flex-col gap-1 rounded-[12px] border px-[18px] py-3.5 transition-colors has-[:focus-visible]:ring-[3px] ${
                    on ? "border-ink bg-ink text-cream" : "border-rule bg-paper hover:border-ink"
                  }`}
                >
                  <input
                    type="radio"
                    name="intent"
                    value={o.key}
                    checked={on}
                    onChange={() => setChoice(o)}
                    className="sr-only"
                  />
                  <span className="text-label font-bold">{o.title}</span>
                  <span className="text-body-s">{o.body}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="bg-paper border-rule shadow-card min-h-[640px] overflow-hidden rounded-[20px] border lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
        <Cal
          // A new choice reloads the calendar with the matching note
          key={choice.key}
          namespace="free-call"
          calLink={choice.calLink}
          style={{ width: "100%", height: "100%", overflow: "auto" }}
          config={{
            layout: "month_view",
            theme: "light",
            notes: `I want to: ${choice.title} (${choice.body.replace(/\.$/, "")})`,
          }}
        />
      </div>

      <div className="flex flex-col gap-2 lg:col-start-1 lg:row-start-2">
        <p className={EYEBROW}>WHAT HAPPENS NEXT</p>
        <ol className="text-body-s list-decimal pl-5">
          <li>Pick a time that suits you.</li>
          <li>You get a confirmation email with the call link.</li>
          <li>We talk, and agree the next step.</li>
        </ol>
      </div>
    </div>
  );
}
