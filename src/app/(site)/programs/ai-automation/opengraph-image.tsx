import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "AI Automation | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "PROGRAM · FOR COMPANIES",
    title: "AI Automation",
    tagline: "You've hit what the tool can do. Build past it.",
    photo: "ai-automation.jpg",
  });
}
