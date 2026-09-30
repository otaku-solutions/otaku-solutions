import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "Services | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "SERVICES",
    title: "Services",
    tagline: "Three services, one block of hours.",
    photo: "services.jpg",
  });
}
