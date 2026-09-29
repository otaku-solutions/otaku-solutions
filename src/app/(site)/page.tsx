import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export default function HomePage() {
  return (
    <>
      <div className="relative min-h-[810px] bg-[#737fd6]">
        <SiteHeader tone="cream" />
      </div>
      <main />
      <SiteClose />
      <SiteFooter />
    </>
  );
}
