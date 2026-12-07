import Link from "next/link";
import { MapPin } from "lucide-react";

import { PostKindArt } from "@/components/post-kind-art";
import { PostPhoto } from "@/components/post-photo";
import { SaveFeaturedPost } from "@/components/save-featured-post";
import { Badge } from "@/components/ui/badge";
import type { FixturePost } from "@/lib/fixtures";

export function FeaturedPostCard({ post }: { post: FixturePost }) {
  const fallback = <PostKindArt kind={post.kind} />;

  return (
    <article className="group relative flex h-full flex-col rounded-card bg-transparent shadow-none focus-within:ring-2 focus-within:ring-brand">
      <div className="relative aspect-[9/16] overflow-hidden rounded-card">
        {post.photo ? (
          <PostPhoto hideSampleLabel photo={post.photo} sizes="(min-width: 1024px) 288px, (min-width: 640px) 33vw, 40vw" fallback={fallback} />
        ) : fallback}
        <Badge tone="neutral" className="absolute top-3 left-3 max-sm:hidden bg-surface/95 text-ink">
          {post.kindLabel}
        </Badge>
      </div>
      <SaveFeaturedPost slug={post.slug} title={post.title} />
      <div className="flex flex-1 flex-col gap-1 pt-2 sm:gap-2 sm:pt-3">
        <h3 className="text-xs font-extrabold leading-snug sm:text-base lg:text-lg">
          <Link href={`/p/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-brand-strong">
            {post.title}
          </Link>
        </h3>
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <p className="flex items-center gap-1.5 text-sm text-muted max-sm:hidden">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            {post.place}
          </p>
          {post.priceLabel && (
            <p className="text-xs font-extrabold text-brand-strong sm:text-base">
              {post.priceLabel}{post.priceUnit && <span className="text-xs"> {post.priceUnit}</span>}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
