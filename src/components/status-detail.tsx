import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";

import { CommunityNote } from "@/components/community-note";
import { ExpiryBadge } from "@/components/expiry-badge";
import { JsonLd } from "@/components/json-ld";
import { SocialLink } from "@/components/social-link";
import { StatusGallery } from "@/components/status-gallery";
import { Badge } from "@/components/ui/badge";
import { formatEventWhen } from "@/lib/dates";
import {
  getPostPhotos,
  type FixturePost,
  type StatusKind,
} from "@/lib/fixtures";
import { postJsonLd } from "@/lib/seo";
import { getStatusCategory } from "@/lib/status-categories";

type StatusDetailProps = {
  post: FixturePost;
};

export function StatusDetail({ post }: StatusDetailProps) {
  const kind = post.kind as StatusKind;
  const isRoad = kind === "road";
  const category = getStatusCategory(kind);
  const photos = getPostPhotos(post);
  const eventWhen = post.event ? formatEventWhen(post.event) : undefined;

  return (
    <main data-events-theme={kind === "event" ? "" : undefined} className={isRoad ? "page-shell max-w-4xl! pt-4 pb-10 sm:pt-6" : "page-shell py-8 sm:py-10"}>
      <Link
        href={category.route}
        className={`inline-flex min-h-11 items-center gap-2 text-sm font-bold transition-colors hover:text-brand ${isRoad ? "text-ink" : "text-muted"}`}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {isRoad ? category.label : `Back to ${category.label}`}
      </Link>

      <article className={isRoad ? "mt-3 sm:mt-4" : "mx-auto mt-5 max-w-3xl"}>
        {post.sample ? null : <JsonLd data={postJsonLd({ ...post, kind })} />}

        {!isRoad ? (
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={kind === "event" ? "peach" : "brand"}>{category.singular}</Badge>
            <span className="text-xs font-medium text-muted">{post.postedLabel}</span>
            {post.expiresLabel ? <ExpiryBadge label={post.expiresLabel} /> : null}
          </div>
        ) : null}

        <h1 className={`wrap-break-word text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl ${isRoad ? "lg:text-5xl" : "mt-3"}`}>
          {post.title}
        </h1>

        {!isRoad ? (
          <div className="mt-4 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-peach-soft text-xs font-extrabold text-brand-strong"
            >
              {post.initials}
            </span>
            <div>
              <p className="text-sm font-bold text-ink">{post.author}</p>
              <p className="text-xs text-muted">
                Posted {post.postedLabel}
              </p>
            </div>
          </div>
        ) : null}

        {photos.length > 0 ? (
          <StatusGallery photos={photos} kind={kind} />
        ) : null}

        {post.description ? (
          <p className={isRoad ? "mt-5 whitespace-pre-line text-base leading-relaxed text-ink sm:text-lg" : "mt-5 whitespace-pre-line text-sm leading-7 text-muted sm:text-base"}>
            {post.description}
          </p>
        ) : null}

        {!isRoad ? (
          <p className="mt-4 flex items-center gap-2 text-sm font-medium text-muted">
            <MapPin className="size-4 shrink-0 text-brand" aria-hidden="true" />
            {post.place}
          </p>
        ) : null}

        {post.event ? (
          <section className="mt-6 rounded-card border border-line bg-surface p-4">
            <h2 className="text-base font-extrabold">When and where</h2>
            {eventWhen ? (
              <p className="mt-2 flex items-start gap-2 text-sm font-semibold text-ink">
                <CalendarDays
                  className="mt-0.5 size-4 shrink-0 text-brand-strong"
                  aria-hidden="true"
                />
                {eventWhen}
              </p>
            ) : null}
            {post.event.venue ? (
              <p className="mt-2 flex items-start gap-2 text-sm text-muted">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                {post.event.venue}
              </p>
            ) : null}
          </section>
        ) : null}

        {post.social ? <SocialLink social={post.social} className="mt-6" /> : null}

        {!isRoad && category.note ? (
          <CommunityNote className="mt-6">{category.note}</CommunityNote>
        ) : null}
      </article>
    </main>
  );
}
