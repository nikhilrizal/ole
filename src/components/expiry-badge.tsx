import { CalendarClock } from "lucide-react";

import { cn } from "@/lib/utils";

type ExpiryBadgeProps = {
  label: string;
  className?: string;
};

export function ExpiryBadge({ label, className }: ExpiryBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-pill bg-peach-soft px-2.5 py-1 text-[11px] font-bold text-brand-strong",
        className,
      )}
    >
      <CalendarClock className="size-3.5" aria-hidden="true" />
      {label}
    </span>
  );
}
