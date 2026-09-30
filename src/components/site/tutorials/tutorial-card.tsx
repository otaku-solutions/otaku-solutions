import Link from "next/link";
import { tutorialCategories, type Tutorial } from "@/lib/content/tutorials-content";

export const topicLabel = (id: Tutorial["category"]) =>
  tutorialCategories.find((c) => c.id === id)?.label ?? id;

export const tutorialHref = (t: Tutorial) => `/resources/tutorials/${t.slug}`;

/** Figma "Tutorial card" (438:7354): topic, title, one line, read time. The whole card links. */
export function TutorialCard({
  tutorial: t,
  className = "",
}: {
  tutorial: Tutorial;
  className?: string;
}) {
  return (
    <Link
      href={tutorialHref(t)}
      className={`group bg-paper border-rule hover:shadow-card flex h-full flex-col gap-2.5 rounded-[20px] border p-6 transition-[box-shadow,translate] duration-150 motion-safe:hover:-translate-y-px sm:p-7 ${className}`}
    >
      <span className="text-eyebrow text-rust font-bold tracking-[0.08em] uppercase">
        {topicLabel(t.category)}
      </span>
      <span className="text-h5 font-serif font-semibold group-hover:underline">{t.title}</span>
      <span className="text-body-s">{t.description}</span>
      <span className="text-muted mt-auto text-[0.875rem] leading-[1.4] font-semibold">
        {t.duration} →
      </span>
    </Link>
  );
}
