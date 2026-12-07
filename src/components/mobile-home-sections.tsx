import Link from "next/link";
import { BedDouble, Briefcase, CalendarDays, Plus, Store, Tag } from "lucide-react";

const categories = [
  { label: "All", href: "/search" },
  { label: "Stay", href: "/search?kind=stay", icon: BedDouble },
  { label: "Jobs", href: "/search?kind=job", icon: Briefcase },
  { label: "Business", href: "/search?kind=business", icon: Store },
  { label: "Rent", href: "/search?kind=rent" },
  { label: "Cab", href: "/search?q=cab" },
  { label: "Buy & Sell", href: "/search?kind=sell" },
  { label: "Services", href: "/search?kind=misc" },
];

const destinations = [
  { label: "Jobs", href: "/search?kind=job", icon: Briefcase },
  { label: "Events", href: "/events", icon: CalendarDays },
  { label: "Post", href: "/post/new", icon: Plus },
  { label: "Buy & Sell", href: "/search?kind=sell", icon: Tag },
];

export function MobileHomeSections() {
  return (
    <nav aria-label="Browse categories" className="no-scrollbar flex gap-2 overflow-x-auto p-1 sm:hidden">
      {categories.map(({ label, href, icon: Icon }, index) => (
        <Link key={href} href={href} className={`inline-flex min-h-11 shrink-0 items-center gap-1 rounded-pill px-3 text-xs font-bold ${index === 0 ? "bg-brand-strong text-white" : "bg-peach-soft text-ink"}`}>
          {Icon && <Icon className="size-4" aria-hidden="true" />}
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function MobileHomeNavigation() {
  return (
    <nav aria-label="Home shortcuts" className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1fr_1fr_3.5rem_2fr] items-center border-t border-line bg-surface px-3 pb-[env(safe-area-inset-bottom)] sm:hidden">
      {destinations.map(({ label, href, icon: Icon }) => {
        const isPost = href === "/post/new";
        return (
          <Link
            key={href}
            href={href}
            className="group flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg text-[11px] leading-none font-bold text-ink"
          >
            <span className={isPost
              ? "grid h-7 w-10 place-items-center rounded-lg bg-brand text-white"
              : "grid h-7 place-items-center text-muted group-hover:text-ink"}>
              <Icon className="size-5" aria-hidden="true" />
            </span>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
