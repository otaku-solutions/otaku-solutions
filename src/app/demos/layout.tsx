import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

export default function DemosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20">{children}</main>
      <Footer />
    </>
  );
}
