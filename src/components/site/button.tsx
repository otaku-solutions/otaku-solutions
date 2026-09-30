import Link from "next/link";

// Buttons from Foundations → "Interaction states" (Button, Button · on dark).
type Variant = "primary" | "secondary" | "onDarkSolid" | "onDarkOutline";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-button px-[22px] py-3 text-label font-bold whitespace-nowrap transition duration-150 ease-out disabled:opacity-45 motion-safe:hover:-translate-y-px";

const variants: Record<Variant, string> = {
  primary: "bg-peach text-ink hover:bg-burnt-orange hover:text-cream hover:shadow-hard active:translate-y-0",
  secondary: "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-cream hover:shadow-hard",
  onDarkSolid: "bg-burnt-orange text-cream hover:shadow-hard",
  onDarkOutline: "border-[1.5px] border-cream text-cream hover:bg-cream hover:text-ink",
};

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  external = false,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
