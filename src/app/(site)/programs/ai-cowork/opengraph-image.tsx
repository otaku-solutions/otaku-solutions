import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "AI Cowork | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "PROGRAM · FOR COMPANIES",
    title: "AI Cowork",
    tagline: "You're using it well. Now hand it the work.",
    photo: "ai-cowork.jpg",
  });
}
