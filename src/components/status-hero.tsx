import Image, { getImageProps } from "next/image";

import type { StatusCategoryConfig } from "@/lib/status-categories";

type StatusHeroProps = {
  category: StatusCategoryConfig;
};

const artworkPosition = {
  road: "object-center sm:object-[14%_center] md:object-left",
  offer: "object-center",
  event: "object-[72%_center] md:object-center",
} satisfies Record<StatusCategoryConfig["kind"], string>;

const mobileBanners: Partial<Record<StatusCategoryConfig["kind"], { src: string; width: number; height: number }>> = {
  road: { src: "/brand/Safety Mascot Reporting Road Hazard.png", width: 1774, height: 887 },
  event: { src: "/brand/Neon Sikkim Festival Events.png", width: 2172, height: 724 },
};

export function StatusHero({ category }: StatusHeroProps) {
  const isEvent = category.kind === "event";
  const mobileBanner = mobileBanners[category.kind];
  const mobileArtwork = mobileBanner
    ? getImageProps({ ...mobileBanner, alt: "", sizes: "100vw" }).props
    : undefined;

  return (
    <section
      aria-labelledby={`${category.kind}-heading`}
      className="relative isolate overflow-hidden"
    >
      <div className="page-shell relative z-10 flex max-w-5xl! items-center max-sm:absolute sm:min-h-44 md:min-h-80 lg:min-h-[500px]">
        <div className="w-[54%] sm:py-5 md:w-[44%] md:py-12">
          <h1
            id={`${category.kind}-heading`}
            className="wrap-break-word text-2xl leading-tight font-extrabold tracking-tight text-ink max-sm:sr-only sm:text-4xl lg:text-[3.5rem]"
          >
            {category.heading}
          </h1>
          <p className="mt-2 hidden max-w-md text-base leading-6 text-ink sm:block md:mt-3 md:max-w-sm">
            {category.heroIntro}
          </p>
        </div>
      </div>

      <div className={`pointer-events-none relative w-full sm:absolute sm:inset-y-0 sm:right-0 ${isEvent ? "" : "max-sm:py-3 sm:w-[52%] md:w-[67%]"}`}>
        <picture>
          {mobileArtwork ? (
            <source
              media="(width < 640px)"
              srcSet={mobileArtwork.srcSet}
              sizes={mobileArtwork.sizes}
              width={mobileArtwork.width}
              height={mobileArtwork.height}
            />
          ) : null}
          <Image
            src={category.banner}
            alt=""
            width={2172}
            height={724}
            loading="eager"
            fetchPriority="high"
            // The 3:1 artwork scales to cover the hero height before it is cropped.
            sizes={isEvent ? "(min-width: 1024px) max(1500px, 100vw), 100vw" : "(min-width: 1024px) max(1500px, 67vw), (min-width: 768px) 960px, (min-width: 640px) 600px, 100vw"}
            className={`block h-auto w-full object-cover sm:absolute sm:inset-0 sm:h-full ${artworkPosition[category.kind]} ${isEvent ? "max-sm:min-h-36 max-sm:object-contain" : ""}`}
          />
        </picture>
        <div
          aria-hidden="true"
          className={`absolute inset-0 hidden bg-linear-to-r from-page sm:block ${isEvent ? "from-4% via-page/90 via-35% to-page/0 to-64%" : "from-20% via-page/0 via-54% md:from-30% md:via-58%"}`}
        />
        {isEvent ? (
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-transparent from-65% to-page" />
        ) : null}
      </div>
    </section>
  );
}
