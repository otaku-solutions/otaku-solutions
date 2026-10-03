import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "Partner with Otaku | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "PARTNERS",
    title: "Partner with Otaku",
    tagline: "Affiliates sell products. Partners refer business.",
    photo: "partners.jpg",
  });
}
