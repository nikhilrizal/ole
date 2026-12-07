import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Radio } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";

const topics = [
  {
    title: "Road Updates",
    href: "/road-updates",
    image: "/brand/Winding hill road blocked by rockfall-2.png",
  },
  {
    title: "Local Offers",
    href: "/local-offers",
    image: "/brand/Sikkim Momos Local Offer Diorama-1.png",
  },
  {
    title: "Events",
    href: "/events",
    image: "/brand/Pastel Bike and Music Diorama-3.png",
  },
];

export function CommunityUpdates() {
  return (
    <section aria-labelledby="community-updates">
      <SectionHeading id="community-updates" icon={Radio}>
        What’s happening in Sikkim
      </SectionHeading>

      <ul className="mt-5 flex gap-2 sm:grid sm:gap-3 md:gap-4 lg:grid-cols-3 lg:gap-5">
        {topics.map(({ title, href, image }) => (
          <li key={title} className="min-w-0 max-sm:flex-1">
            <Link
              href={href}
              aria-label={`View ${title}`}
              className="group flex h-full items-center gap-3 rounded-card border border-line bg-surface p-3 transition-colors hover:border-brand/45 hover:bg-peach-soft/40 focus-visible:border-brand max-sm:flex-col max-sm:text-center lg:p-4"
            >
              <Image
                src={image}
                alt=""
                width={1254}
                height={1254}
                sizes="166px"
                className="h-auto w-[166px] max-w-[60%] shrink-0 max-sm:w-16 max-sm:max-w-full"
              />
              <span className="flex items-center gap-1.5">
                <h3 className="text-xs font-extrabold sm:text-base">{title}</h3>
                <ArrowUpRight
                  className="hidden size-4 text-brand-strong motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 sm:block"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

