import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "About Otaku Solutions | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "ABOUT",
    title: "Otaku Solutions",
    tagline: "Where your systems and agents come to life.",
    photo: "about.jpg",
  });
}
