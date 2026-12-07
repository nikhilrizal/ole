import Image from "next/image";
import Link from "next/link";
import { Compass } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";

const categories = [
  { label: "Stay", href: "/search?kind=stay", artwork: "stay" },
  { label: "Rent", href: "/search?kind=rent", artwork: "rent" },
  { label: "Jobs", href: "/search?kind=job", artwork: "jobs" },
  { label: "Cab", href: "/search?q=cab", artwork: "cab" },
  { label: "Buy & Sell", href: "/search?kind=sell", artwork: "buy-sell" },
  { label: "Services", href: "/search?kind=misc", artwork: "services" },
];

export function CategoryNav() {
  return (
    <nav aria-labelledby="discover-categories">
      <SectionHeading id="discover-categories" icon={Compass}>
        Discover
      </SectionHeading>
      <ul className="mt-5 grid grid-cols-3 gap-2 rounded-panel border border-line bg-surface px-3 py-4 sm:grid-cols-6 sm:gap-3 sm:p-5">
        {categories.map(({ label, href, artwork }) => (
          <li key={label}>
            <Link
              href={href}
              className="group flex h-full flex-col items-center justify-center gap-2 rounded-xl px-1 py-3 text-center text-sm font-bold transition-colors hover:bg-peach-soft focus-visible:bg-peach-soft sm:gap-3 sm:text-base"
            >
              <Image
                src={`/brand/categories/${artwork}.png`}
                alt=""
                width={60}
                height={60}
                className="aspect-square w-10 max-w-full object-contain motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:-translate-y-1 motion-safe:group-focus-visible:scale-105 sm:w-13 lg:w-15"
                unoptimized
              />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
