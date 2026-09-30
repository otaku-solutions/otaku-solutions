import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "The Retainer | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "THE RETAINER",
    title: "The Retainer",
    tagline: "An automation department, without hiring one.",
    photo: "retainer.jpg",
  });
}
