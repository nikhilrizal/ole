import Link from "next/link";
import { ArrowRight, Briefcase, Home, ShoppingBag, Store } from "lucide-react";

const items = [
  {
    label: "Find a Job Near You",
    href: "/search?kind=job",
    icon: Briefcase,
    tone: "bg-peach-soft",
  },
  {
    label: "Looking for a Room?",
    href: "/search?kind=rent",
    icon: Home,
    tone: "bg-blue/70",
  },
  {
    label: "Buy & Sell Locally",
    href: "/search?kind=sell",
    icon: ShoppingBag,
    tone: "bg-peach-soft",
  },
  {
    label: "Discover Businesses",
    href: "/search?kind=business",
    icon: Store,
    tone: "bg-blue/70",
  },
];

export function ExploreMore() {
  return (
    <section className="page-shell mt-10">
      <h2 className="text-xl font-extrabold">Explore more</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`group ${item.tone} flex items-center gap-3 rounded-card border border-line p-4 transition-colors duration-150 hover:border-brand/45`}
          >
            <span className="flex size-8 shrink-0 items-center justify-center text-brand-strong">
              <item.icon className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1 text-sm font-extrabold text-ink">
              {item.label}
            </span>
            <ArrowRight className="size-4 shrink-0 text-brand-strong motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
