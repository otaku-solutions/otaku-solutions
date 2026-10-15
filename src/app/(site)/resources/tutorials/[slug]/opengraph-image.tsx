import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";
import { topicLabel } from "@/components/site/tutorials/tutorial-card";
import { getTutorialBySlug, tutorials } from "@/lib/content/tutorials-content";

export const alt = "Free tutorial | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export function generateStaticParams() {
  return tutorials.map((t) => ({ slug: t.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTutorialBySlug((await params).slug);
  return shareImage({
    eyebrow: `FREE TUTORIAL · ${t ? topicLabel(t.category).toUpperCase() : ""}`,
    title: t?.title ?? "Tutorials",
    tagline: t?.duration,
    titleSize: 60,
    photo: t ? `tutorial-${t.category}.jpg` : "tutorials.jpg",
  });
}
