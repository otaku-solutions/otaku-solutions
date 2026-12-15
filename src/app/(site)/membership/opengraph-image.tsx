import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "Membership | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "FOR INDIVIDUALS · FROM $99 A MONTH",
    title: "Membership",
    tagline: "Keep learning without booking anything.",
    photo: "membership.jpg",
  });
}
