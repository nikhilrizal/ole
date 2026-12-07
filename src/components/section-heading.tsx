import type { LucideIcon } from "lucide-react";

export function SectionHeading({
  id,
  icon: Icon,
  children,
}: {
  id: string;
  icon: LucideIcon;
  children: string;
}) {
  return (
    <h2 id={id} className="flex items-center gap-2 font-(family-name:--font-montserrat) text-base max-sm:leading-tight font-black tracking-tight min-[23.4375rem]:text-lg sm:gap-3 sm:text-3xl">
      <Icon className="size-4 shrink-0 text-brand-strong sm:size-6" aria-hidden="true" />
      {children}
    </h2>
  );
}
