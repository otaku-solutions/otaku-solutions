const HUB_EVENT_URL =
  "https://hub.otakusolutions.io/?fluent-booking=calendar&host=otaku-solutions&event=";

type Props = {
  /** FluentBooking event slug on the hub ("free-call" or "partnerships"). */
  event: string;
  eyebrow: string;
  title: string;
  body: string;
  note: string;
};

/**
 * A free call booked in FluentBooking on the hub, embedded so the visitor stays on the site.
 * The intro sits above the hub's booking page; the topic and details are asked in its form.
 */
export function HubBooking({ event, eyebrow, title, body, note }: Props) {
  const src = HUB_EVENT_URL + event;
  return (
    <div className="container-site nav:pt-[169px] flex flex-col gap-8 pt-12 pb-16 sm:pt-[150px] lg:pb-24">
      <div className="flex max-w-[720px] flex-col items-start gap-4">
        <p className="text-eyebrow text-rust font-bold tracking-[0.08em]">{eyebrow}</p>
        <h1 className="text-display-l">{title}</h1>
        <p className="text-body-l">{body}</p>
        <p className="text-meta text-muted font-medium">{note}</p>
      </div>
      <iframe
        src={src}
        title={`${title}: booking calendar`}
        className="border-rule h-[1400px] w-full rounded-[16px] border bg-white sm:h-[900px]"
      />
      <p className="text-meta text-muted">
        Calendar not loading?{" "}
        <a href={src} target="_blank" rel="noopener noreferrer" className="underline">
          Open it in a new tab
        </a>
        .
      </p>
    </div>
  );
}
