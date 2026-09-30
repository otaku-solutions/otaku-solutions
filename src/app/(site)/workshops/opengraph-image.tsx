import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "Custom workshops | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "FOR COMPANIES",
    title: "Custom workshops",
    tagline: "One session, built for your team.",
    photo: "workshops.jpg",
  });
}
