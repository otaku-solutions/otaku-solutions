import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "What’s eating your week? | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "BOOK A FREE CALL",
    title: "What’s eating your week?",
    tagline: "Free, 20–30 minutes.",
  });
}
