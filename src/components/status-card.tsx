import Link from "next/link";
import { MapPin } from "lucide-react";

import { formatEventWhen } from "@/lib/dates";
import { PostKindArt } from "@/components/post-kind-art";
import { PostPhoto } from "@/components/post-photo";
import { getPostPhotos, type FixturePost } from "@/lib/fixtures";

type StatusCardProps = {
  post: FixturePost;
};

export function StatusCard({ post }: StatusCardProps) {
  const cover = getPostPhotos(post)[0];

  return (
    <article data-event={post.kind === "event" ? "" : undefined} className="group relative flex min-h-11 items-center justify-between gap-3 py-3 data-[event]:py-3.5 sm:gap-5 sm:py-4">
      <div className="min-w-0 flex-1">
        <h3 className="wrap-break-word text-base leading-tight font-extrabold text-ink group-data-[event]:font-bold sm:text-lg">
          <Link
            href={`/p/${post.slug}`}
            className="after:absolute after:inset-0 after:rounded-sm focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-brand group-hover:text-brand-strong"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted sm:text-sm">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0 group-data-[event]:text-brand" aria-hidden="true" />
            <span className="wrap-break-word">{post.place}</span>
          </span>
          <span className="min-w-0">
            <span aria-hidden="true" className="mr-1.5">·</span>
            {post.event ? formatEventWhen(post.event) : post.postedLabel}
          </span>
        </p>
      </div>

      {cover ? (
        <div className="relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-md bg-peach-soft sm:w-28">
          <PostPhoto
            photo={cover}
            hideSampleLabel
            sizes="(min-width: 640px) 112px, 80px"
            fallback={<PostKindArt kind={post.kind} iconClassName="size-5" />}
          />
        </div>
      ) : null}
    </article>
  );
}
