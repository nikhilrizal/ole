"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Image from "next/image";
import { SaveFeaturedPost } from "@/components/save-featured-post";
import { PostPhoto } from "@/components/post-photo";
import { PostKindArt } from "@/components/post-kind-art";
import { getPostPhotos, type FixturePost } from "@/lib/fixtures";
import { formatEventWhen } from "@/lib/dates";

function StatusSlide({ post, singular }: { post: FixturePost; singular: string }) {
  const photos = getPostPhotos(post);
  const gallery = useRef<HTMLDivElement>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const fallback = <PostKindArt kind={post.kind} />;
  return (
    <article aria-label={post.title} className="relative h-full snap-start snap-always overflow-hidden bg-black">
      <div ref={gallery} onScroll={event => {
        const el = event.currentTarget;
        setPhotoIndex(Math.round(el.scrollLeft / el.clientWidth));
      }} aria-label={`${singular} photos`} tabIndex={photos.length > 1 ? 0 : undefined} className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain">
        {photos.length ? photos.map((photo, i) => (
          <div key={i} className="relative h-full w-full shrink-0 snap-center">
            {post.sample && post.slug === "old-school-dj-night-in-gangtok" && i === 0 ? (
              <div className="absolute inset-0 overflow-hidden [container-type:size]">
                <Image src="/brand/Neon Sikkim Festival Events.png" alt="OLE mascot behind the DJ decks under purple stage lights" width={2172} height={724} sizes="1600px" className="absolute top-1/2 left-0 h-auto w-[max(380cqw,300cqh)] max-w-none -translate-y-1/2" />
              </div>
            ) : <PostPhoto photo={photo} sizes="(min-width: 768px) 672px, 100vw" hideSampleLabel fallback={fallback} />}
          </div>
        )) : fallback}
      </div>
      {photos.length > 1 && <div className="pointer-events-none absolute inset-x-3 top-1/3 flex justify-between">
        {[-1, 1].map(direction => <button key={direction} aria-label={direction < 0 ? "Previous photo" : "Next photo"} className="pointer-events-auto grid size-11 place-items-center rounded-full bg-black/65 text-white" onClick={() => gallery.current?.scrollBy({ left: direction * gallery.current.clientWidth })}>
          {direction < 0 ? <ChevronLeft /> : <ChevronRight />}
        </button>)}
      </div>}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black via-black/85 to-transparent px-5 pt-16 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-white">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-3xl leading-tight font-extrabold">{post.title}</h2>
            <p className="mt-2 flex items-center gap-2 text-sm"><MapPin size={16} className="text-brand-strong" />{post.place}</p>
            {!post.event && <p className="mt-1 text-sm">{post.postedLabel}</p>}
            {post.event && <p className="mt-1 flex items-center gap-2 text-sm"><CalendarDays size={16} />{formatEventWhen(post.event)}</p>}
          </div>
          <div className="pointer-events-auto"><SaveFeaturedPost slug={post.slug} title={post.title} bookmark /></div>
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/90">{post.description}</p>
        {photos.length > 1 && <div aria-label={`Photo ${photoIndex + 1} of ${photos.length}`} className="mt-3 flex gap-1">
          {photos.map((_, index) => <span key={index} className={`h-1 flex-1 rounded-full ${photoIndex === index ? "bg-white" : "bg-white/35"}`} />)}
        </div>}
        <Link href={`/p/${post.slug}`} className="pointer-events-auto mx-auto mt-4 flex min-h-11 w-fit items-center gap-2 rounded-pill border border-brand-strong bg-brand-soft px-7 font-bold text-white">View {singular} <ArrowRight size={17} /></Link>
      </div>
    </article>
  );
}

export function StatusExplore({ posts, category }: { posts: FixturePost[]; category: { label: string; singular: string } }) {
  return <div tabIndex={0} aria-label={`Explore ${category.label.toLowerCase()}`} role="region" className="mx-auto min-h-0 w-full max-w-2xl flex-1 snap-y snap-mandatory overflow-y-auto overscroll-contain">
    {posts.map(post => <StatusSlide key={post.slug} post={post} singular={category.singular} />)}
  </div>;
}
