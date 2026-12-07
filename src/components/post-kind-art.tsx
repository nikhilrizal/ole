import {
  BedDouble,
  Briefcase,
  CalendarDays,
  Construction,
  Home,
  Megaphone,
  ShoppingBag,
  Store,
  Tag,
  type LucideIcon,
} from "lucide-react";

import type { PostKind } from "@/lib/fixtures";
import { cn } from "@/lib/utils";

const kinds: Record<PostKind, { icon: LucideIcon; surface: string }> = {
  rent: { icon: Home, surface: "from-peach via-peach-soft to-blue" },
  job: { icon: Briefcase, surface: "from-blue via-peach-soft to-peach" },
  stay: { icon: BedDouble, surface: "from-blue via-blue-soft/50 to-peach-soft" },
  sell: { icon: ShoppingBag, surface: "from-peach-soft via-peach to-blue-soft/60" },
  business: { icon: Store, surface: "from-peach-soft via-blue to-peach" },
  misc: { icon: Megaphone, surface: "from-peach-soft via-blue-soft/50 to-peach" },
  road: { icon: Construction, surface: "from-peach via-blue-soft/50 to-peach-soft" },
  offer: { icon: Tag, surface: "from-peach-soft via-peach to-blue" },
  event: { icon: CalendarDays, surface: "from-blue via-peach-soft to-blue-soft/60" },
};

type PostKindArtProps = {
  kind: PostKind;
  className?: string;
  iconClassName?: string;
};

export function PostKindArt({
  kind,
  className,
  iconClassName,
}: PostKindArtProps) {
  const style = kinds[kind];
  const Icon = style.icon;

  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center bg-gradient-to-br",
        style.surface,
        className,
      )}
    >
      <span className="flex size-16 items-center justify-center rounded-full bg-white/70 text-brand shadow-soft">
        <Icon className={cn("size-8", iconClassName)} aria-hidden="true" />
      </span>
    </div>
  );
}
