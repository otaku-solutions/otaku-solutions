import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "AI TRAINING, CONSULTING AND AUTOMATION",
    title: "Your team’s hours belong on the work only people can do.",
    tagline: "Where your systems and agents come to life.",
    photo: "home.jpg",
    titleSize: 52,
  });
}
