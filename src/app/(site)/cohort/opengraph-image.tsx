import { COHORT } from "@/components/site/cohort/cohort-dates";
import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt =
  "Build your first app or tool with your favorite AI coding agent | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: `FOR INDIVIDUALS · LIVE COHORT · ${COHORT.eyebrowDate}`,
    title: "Build your first app or tool with your favorite AI coding agent",
    tagline: "A 5-week live cohort.",
    photo: "cohort.jpg",
    titleSize: 44,
  });
}
