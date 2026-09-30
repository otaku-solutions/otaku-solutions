import { shareContentType, shareImage, shareSize } from "@/components/site/og/share-image";

export const alt = "Production-Ready Agents | Otaku Solutions";
export const size = shareSize;
export const contentType = shareContentType;

export default function Image() {
  return shareImage({
    eyebrow: "PROGRAM · FOR COMPANIES",
    title: "Production-Ready Agents",
    tagline: "Anyone can get an agent working once. This is how you run one.",
    photo: "production-ready-agents.jpg",
  });
}
