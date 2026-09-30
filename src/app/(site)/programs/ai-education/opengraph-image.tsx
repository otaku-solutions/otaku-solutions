import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "AI Education | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "PROGRAM · FOR COMPANIES",
    title: "AI Education",
    tagline: "You already use AI. Now make it earn its keep.",
    photo: "ai-education.jpg",
  });
}
