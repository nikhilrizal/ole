import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";

import { AroundSikkim } from "@/components/around-sikkim";
import { CategoryNav } from "@/components/category-nav";
import { CommunityUpdates } from "@/components/community-updates";
import { FeaturedPostCard } from "@/components/featured-post-card";
import { Hero } from "@/components/hero";
import { HomeIntro } from "@/components/home-intro";
import { MobileHomeNavigation, MobileHomeSections } from "@/components/mobile-home-sections";
import { SectionHeading } from "@/components/section-heading";
import { getFixturePost } from "@/lib/fixtures";

const featuredSlugs = [
  "cozy-homestay-in-lachung",
  "mountain-bike-good-condition",
  "2-bhk-flat-near-mg-road",
];

export default function HomePage() {
  const featuredPosts = featuredSlugs.map(getFixturePost).filter((post) => post !== undefined);

  return (
    <main className="bg-page pb-[calc(5rem+env(safe-area-inset-bottom))] sm:pb-20">
      <HomeIntro />
      <Hero />

      <div className="page-shell relative z-10 mt-3 flex flex-col gap-5 sm:mt-9 sm:gap-9 md:mt-12 md:gap-14">
        <MobileHomeSections />
        <div className="hidden sm:block"><CategoryNav /></div>
        <CommunityUpdates />

        <section aria-labelledby="featured-posts">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <SectionHeading id="featured-posts" icon={Layers}>
              Featured around town
            </SectionHeading>
            <Link href="/search" className="group inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-strong hover:underline">
              View all posts
              <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="no-scrollbar mt-1 grid auto-cols-[calc(40%-0.4rem)] grid-flow-col snap-x snap-mandatory gap-2 overflow-x-auto py-1 sm:mt-5 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-[repeat(3,minmax(0,18rem))] sm:gap-5 sm:overflow-visible sm:py-0 lg:gap-6">
            {featuredPosts.map((post) => (
              <div key={post.slug} className="min-w-0 snap-start">
                <FeaturedPostCard post={post} />
              </div>
            ))}
          </div>
        </section>

        <AroundSikkim />
      </div>
      <MobileHomeNavigation />
    </main>
  );
}
