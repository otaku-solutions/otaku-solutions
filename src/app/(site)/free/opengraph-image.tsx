import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "Start free | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "FREE",
    title: "Start free",
    tagline: "Try how we teach before you spend anything.",
    photo: "free.jpg",
  });
}
