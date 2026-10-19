import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "Tutorials | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "FREE · TUTORIALS",
    title: "Tutorials",
    tagline: "Step-by-step guides to automation and AI.",
    photo: "tutorials.jpg",
  });
}
