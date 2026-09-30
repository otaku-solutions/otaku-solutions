import type { Metadata } from "next";

// The playground is unlisted: the link goes out by email only.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return children;
}
