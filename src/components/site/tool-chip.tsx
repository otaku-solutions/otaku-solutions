import Image from "next/image";

/** Tool logo chip (Figma "Tool · <name>"): 36px sand tile with a 20px logo. */
export function ToolChip({ name, label }: { name: string; label: string }) {
  return (
    <span className="flex size-9 items-center justify-center rounded-[8px] border border-stone bg-sand" title={label}>
      <Image src={`/site/logos/${name}.svg`} alt={label} width={20} height={20} className="size-5" />
    </span>
  );
}
