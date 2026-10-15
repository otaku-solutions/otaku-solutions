import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "Book a partnership call | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "BOOK A PARTNERSHIP CALL",
    title: "Let’s talk about working together",
    tagline: "Free, 30 minutes.",
    photo: "partners.jpg",
  });
}
