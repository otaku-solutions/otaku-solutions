import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "Refund Policy | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({ eyebrow: "LEGAL", title: "Refund Policy", photo: "refunds.jpg" });
}
