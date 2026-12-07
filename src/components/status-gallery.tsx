"use client";

import Image from "next/image";
import { useState } from "react";

import { PostKindArt } from "@/components/post-kind-art";
import { PostPhoto } from "@/components/post-photo";
import type { FixturePhoto, PostKind } from "@/lib/fixtures";
import { cn } from "@/lib/utils";

type StatusGalleryProps = {
  photos: FixturePhoto[];
  kind: PostKind;
  listing?: boolean;
};

export function StatusGallery({ photos, kind, listing = false }: StatusGalleryProps) {
  const [selected, setSelected] = useState(0);

  if (photos.length === 0) return null;

  const current = photos[Math.min(selected, photos.length - 1)];
  const fallback = <PostKindArt kind={kind} iconClassName="size-12" />;

  return (
    <div className={listing ? "min-w-0" : "mt-5"}>
      <div className={cn("relative overflow-hidden rounded-panel bg-peach-soft", listing ? "aspect-[4/3]" : "aspect-[16/10] border border-line")}>
        <PostPhoto
          photo={current}
          sizes="(min-width: 1024px) 768px, 100vw"
          fallback={fallback}
        />
        {listing && photos.length > 1 && (
          <span className="absolute bottom-2 left-2 rounded-pill bg-black/80 px-2 py-1 text-xs font-bold text-white" aria-live="polite">
            {selected + 1} / {photos.length}
          </span>
        )}
      </div>

      {photos.length > 1 ? (
        <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-5">
          {photos.map((photo, index) => (
            <button
              key={`${photo.url}-${index}`}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Show photo ${index + 1} of ${photos.length}`}
              aria-pressed={index === selected}
              className={cn(
                listing ? "aspect-[3/2]" : "aspect-square",
                "relative overflow-hidden rounded-lg border bg-peach-soft transition-colors",
                index === selected
                  ? "border-brand-strong ring-2 ring-brand/30"
                  : "border-line opacity-80 hover:opacity-100",
              )}
            >
              <Image
                src={photo.url}
                alt=""
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
