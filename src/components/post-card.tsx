import Link from "next/link";
import {
  BedDouble,
  Briefcase,
  CalendarDays,
  Construction,
  Home,
  MapPin,
  Megaphone,
  ShoppingBag,
  Store,
  Tag,
  type LucideIcon,
} from "lucide-react";

import { PostKindArt } from "@/components/post-kind-art";
import { PostPhoto } from "@/components/post-photo";
import { Badge } from "@/components/ui/badge";
import type { FixturePost, PostKind } from "@/lib/fixtures";
import { cn } from "@/lib/utils";

const kindIcon: Record<PostKind, LucideIcon> = {
  rent: Home,
  job: Briefcase,
  stay: BedDouble,
  sell: ShoppingBag,
  business: Store,
  misc: Megaphone,
  road: Construction,
  offer: Tag,
  event: CalendarDays,
};

type PostCardProps = {
  post: FixturePost;
  compact?: boolean;
};

export function PostCard({ post, compact = false }: PostCardProps) {
  const Icon = kindIcon[post.kind];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-colors duration-150 hover:border-brand/45 focus-within:ring-2 focus-within:ring-brand">
      {post.photo ? (
        <div className="relative aspect-[16/7] overflow-hidden bg-peach-soft">
          <PostPhoto
            photo={post.photo}
            sizes="(min-width: 1280px) 450px, (min-width: 640px) 50vw, 100vw"
            fallback={<PostKindArt kind={post.kind} />}
          />
        </div>
      ) : null}
      <div className="flex flex-1 gap-3 p-4">
        {compact && !post.photo ? (
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-peach-soft text-brand-strong" aria-hidden="true">
            <Icon className="size-5" />
          </span>
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
            <Badge tone="neutral">{post.kindLabel}</Badge>
            <span className="text-xs text-muted">{post.postedLabel}</span>
          </div>
          <h3 className="text-base font-extrabold leading-5">
            <Link href={`/p/${post.slug}`} className="rounded-sm after:absolute after:inset-0 after:rounded-card focus-visible:after:outline-2 focus-visible:after:outline-brand group-hover:text-brand-strong">
              {post.title}
            </Link>
          </h3>
          <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-muted">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="line-clamp-1">{post.place}</span>
          </p>

          <div className="mt-3">
            {post.priceLabel ? (
              <p className="text-lg font-extrabold tracking-tight text-ink">
                {post.priceLabel}{" "}
                {post.priceUnit ? (
                  <span className="text-xs font-semibold text-muted">
                    {post.priceUnit}
                  </span>
                ) : null}
              </p>
            ) : (
              <p className="text-sm font-semibold text-muted">{post.meta}</p>
            )}
          </div>

          <p className={cn("mt-auto pt-3 text-xs text-muted", compact && "sr-only")}>
            Posted by {post.author}
          </p>
        </div>
      </div>
    </article>
  );
}
