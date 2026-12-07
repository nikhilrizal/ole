import Image from "next/image";

import { SearchBar } from "@/components/search-bar";

export function Hero() {
  return (
    <section className="home-hero relative isolate overflow-hidden bg-peach-soft" aria-labelledby="home-title">
      <div className="page-shell relative md:flex md:min-h-80 md:items-center lg:min-h-[500px]">
        <div className="hero-enter relative z-10 pt-6 sm:pt-10 md:w-[49%] md:py-10">
          <h1
            id="home-title"
            className="max-sm:max-w-[55%] text-2xl sm:text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink"
          >
            Discover. Share.
            <br />
            <span className="text-brand-strong">Grow locally.</span>
          </h1>
          <p className="mt-2 max-w-[52%] text-xs leading-5 text-muted sm:mt-3 sm:max-w-sm sm:text-base sm:leading-6">
            Find jobs, rentals, stays and businesses across Sikkim.
          </p>
          <SearchBar size="large" className="mt-5 max-w-md max-sm:mb-3" />
        </div>
        <div className="hero-art max-sm:absolute max-sm:top-0 max-sm:right-0 max-sm:bottom-[4.75rem] max-sm:m-0 max-sm:w-[49%] max-sm:aspect-auto pointer-events-none relative -mx-4 mt-3 aspect-[3/1] sm:-mx-6 md:absolute md:inset-y-0 md:right-0 md:m-0 md:aspect-auto md:w-[72%] lg:left-1/2 lg:w-screen lg:max-w-[1800px] lg:-translate-x-1/2">
          <Image
            src="/brand/marketplace-banner.png"
            alt=""
            fill
            unoptimized
            preload
            className="object-contain max-sm:object-cover max-sm:object-[55%_center] md:object-right lg:object-center"
          />
        </div>
      </div>
    </section>
  );
}
