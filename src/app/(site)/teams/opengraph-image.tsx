import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "Otaku for Teams | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "FOR COMPANIES",
    title: "Otaku for Teams",
    tagline: "Training in automation and AI all year, for everyone on your team.",
    photo: "teams.jpg",
  });
}
