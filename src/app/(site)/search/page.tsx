import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BedDouble, Briefcase, CalendarDays, ChevronDown, ChevronRight, House, Images, MapPin, SlidersHorizontal, Store, Tag } from "lucide-react";

import { BrandWordmark } from "@/components/brand-wordmark";
import { EmptyState } from "@/components/empty-state";
import { PostKindArt } from "@/components/post-kind-art";
import { PostPhoto } from "@/components/post-photo";
import { SearchBar } from "@/components/search-bar";
import { filterFixturePosts, getPostPhotos, isListingPost, isVisiblePost, type FixturePost } from "@/lib/fixtures";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Search",
  description: "Search posts across Sikkim.",
  robots: { index: false, follow: true },
};

const filters = [
  { label: "All", value: "", icon: null },
  { label: "Rent", value: "rent", icon: House },
  { label: "Jobs", value: "job", icon: Briefcase },
  { label: "Events", value: "event", icon: CalendarDays },
  { label: "Stays", value: "stay", icon: BedDouble },
  { label: "Buy & Sell", value: "sell", icon: Tag },
  { label: "Businesses", value: "business", icon: Store },
];

function ageInHours(post: FixturePost) {
  const match = /^(\d+)\s*(h|days?) ago$/.exec(post.postedLabel);
  if (!match) return Infinity;
  return Number(match[1]) * (match[2] === "h" ? 1 : 24);
}

function SearchResult({ post }: { post: FixturePost }) {
  const photos = getPostPhotos(post);
  const art = <PostKindArt kind={post.kind} />;
  return (
    <Link href={`/p/${post.slug}`} className="group flex items-center gap-3 rounded-card bg-surface p-2.5 focus-visible:outline-brand sm:gap-7 sm:p-3.5">
      <div className="relative aspect-square w-[31%] shrink-0 overflow-hidden rounded-xl bg-peach-soft sm:aspect-[2/1] sm:w-[38%]">
        {photos[0] ? <PostPhoto photo={photos[0]} fallback={art} sizes="(min-width: 640px) 360px, 30vw" /> : art}
        {photos.length > 1 && <span aria-label={`${photos.length} photos`} className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded bg-black/80 px-1.5 py-0.5 text-xs text-white"><Images size={14} />{photos.length}</span>}
      </div>
      <div className="min-w-0 flex-1">
        <span className="rounded-pill bg-peach-soft px-2.5 py-1 text-xs font-bold text-brand-strong">{post.kindLabel}</span>
        <h2 className="mt-2 text-base font-extrabold leading-tight sm:text-2xl">{post.title}</h2>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted sm:text-base"><MapPin size={15} className="shrink-0" />{post.place}</p>
        <p className="mt-2 text-sm font-bold sm:text-xl">
          <span className="text-brand-strong">{post.priceLabel ?? post.meta}</span>{" "}{post.priceUnit && <span className="text-sm font-medium">{post.priceUnit}</span>}
        </p>
      </div>
      <ChevronRight aria-hidden="true" className="size-6 shrink-0 rounded-full bg-peach-soft p-1 sm:mr-3 sm:size-9 sm:p-2" />
    </Link>
  );
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim() : "";
  const kind = typeof params.kind === "string" ? params.kind : "";
  const sort = params.sort === "oldest" ? "oldest" : "recent";
  const posts = filterFixturePosts(query, kind).filter(post => isListingPost(post) || post.kind === "event").filter(isVisiblePost);
  posts.sort((a, b) => sort === "recent" ? ageInHours(a) - ageInHours(b) : ageInHours(b) - ageInHours(a));

  function href(category: string, order: string) {
    const values = new URLSearchParams();
    if (query) values.set("q", query);
    if (category) values.set("kind", category);
    if (order !== "recent") values.set("sort", order);
    return values.size ? `/search?${values}` : "/search";
  }

  return (
    <main className="page-shell py-5 sm:py-8">
      <section aria-labelledby="search-heading" className="relative isolate overflow-hidden rounded-card bg-peach-soft px-4 py-9 sm:px-8 sm:py-16">
        <Image alt="" src="/brand/Winking Detective with Magnifying Glass.png" fill sizes="100vw" className="-z-10 object-cover [mask-image:linear-gradient(to_right,transparent_15%,black)] -scale-x-100" />
        <Link href="/" className="mb-4 inline-flex items-center gap-2 text-sm font-bold sm:hidden"><ArrowLeft size={16} />Back to home</Link>
        <h1 id="search-heading" className="text-3xl font-extrabold tracking-tight sm:text-5xl">Search <BrandWordmark className="inline-block h-5 w-auto sm:h-8" /></h1>
        <p className="mt-2 text-sm sm:text-base">Find rentals, stays, jobs, and local businesses in one place.</p>
        <SearchBar defaultValue={query} kind={kind} sort={sort === "oldest" ? sort : undefined} size="large" className="mt-5" />
      </section>
      <nav aria-label="Listing categories" className="mt-5 flex gap-2 overflow-x-auto py-1">
        {filters.map(({ label, value, icon: Icon }) => (
          <Link key={label} href={href(value, sort)} aria-current={kind === value ? "page" : undefined} className={cn("inline-flex min-h-11 shrink-0 items-center gap-2 rounded-pill border px-4 text-sm font-bold", kind === value ? "border-brand bg-brand text-white" : "border-line bg-surface hover:border-brand")}>
            {Icon && <Icon size={18} aria-hidden="true" />}{label}
          </Link>
        ))}
      </nav>
      <div className="mb-3 mt-6 flex items-center justify-between gap-3">
        <p className="font-extrabold">{posts.length} {posts.length === 1 ? "result" : "results"}{query && ` for “${query}”`}</p>
        <details key={sort} className="relative">
          <summary aria-label={`Sort results, ${sort === "recent" ? "most recent" : "oldest first"}`} className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center gap-2 rounded-pill border border-line bg-surface px-3 text-sm font-bold">
            <SlidersHorizontal size={18} className="sm:hidden" /><span className="hidden sm:inline">{sort === "recent" ? "Most recent" : "Oldest first"}</span><ChevronDown size={16} className="hidden sm:block" />
          </summary>
          <div className="absolute right-0 z-10 mt-1 w-36 rounded-xl border border-line bg-surface p-1">
            {["recent", "oldest"].map(order => <Link key={order} href={href(kind, order)} aria-current={sort === order ? "true" : undefined} className="block rounded-lg px-3 py-2 text-sm hover:bg-peach-soft aria-current:font-bold">{order === "recent" ? "Most recent" : "Oldest first"}</Link>)}
          </div>
        </details>
      </div>
      <div className="grid gap-3">
        {posts.length ? posts.map(post => <SearchResult key={post.slug} post={post} />) : <EmptyState message="Try a different place, category, or keyword." />}
      </div>
    </main>
  );
}
