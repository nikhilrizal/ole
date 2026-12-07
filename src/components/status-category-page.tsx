import { JsonLd } from "@/components/json-ld";
import Link from "next/link";
import { ChevronDown, List, Play, Search } from "lucide-react";
import { StatusExplore } from "@/components/status-explore";
import { StatusCard } from "@/components/status-card";
import { StatusHero } from "@/components/status-hero";
import { filterFixturePosts, isVisiblePost } from "@/lib/fixtures";
import { categoryJsonLd } from "@/lib/seo";
import { filterStatusPosts, statusCategories, type StatusCategoryConfig } from "@/lib/status-categories";

export type StatusSearchParams = { q?: string; type?: string; view?: string };

export function StatusCategoryPage({ category, params }: {
  category: StatusCategoryConfig;
  params: StatusSearchParams;
}) {
  const query = typeof params.q === "string" ? params.q.trim() : "";
  const explore = params.view === "explore";
  const posts = filterStatusPosts(category.kind);

  const searchLabel = `Search ${category.label.toLowerCase()}`;
  const valuesFor = (post: (typeof posts)[number]): string[] => {
    if (category.kind === "road") return post.tags ?? [];
    if (category.kind === "offer") return [post.place];
    return post.event?.topic ? [post.event.topic] : [];
  };
  const topics = category.kind === "road" ? category.topics :
    [...new Set(posts.flatMap(valuesFor))].map(value => ({ slug: value, label: value }));
  const type = topics.find(topic => topic.slug === params.type)?.slug ?? "";
  const results = filterFixturePosts(query, category.kind).filter(isVisiblePost)
    .filter(post => !type || valuesFor(post).includes(type));

  function href(topic: string, showExplore: boolean, route = category.route) {
    const search = new URLSearchParams();
    if (query) search.set("q", query);
    if (topic) search.set("type", topic);
    if (showExplore) search.set("view", "explore");
    return search.size ? `${route}?${search}` : route;
  }

  const searchForm = (
    <form action={category.route} role="search" className="flex items-center gap-2 rounded-pill border border-line bg-surface px-4">
            {type && <input type="hidden" name="type" value={type} />}
            {explore && <input type="hidden" name="view" value="explore" />}
            <input key={query} aria-label={searchLabel} name="q" type="search" defaultValue={query} placeholder={`${searchLabel} or places`} className="min-w-0 flex-1 bg-transparent py-2" />
            <button aria-label={searchLabel} className="p-2"><Search size={18} /></button>
          </form>
  );

  return (
    <>
      <JsonLd data={categoryJsonLd(category)} />
      <main data-events-theme={explore || category.kind === "event" ? "" : undefined} data-explore={explore || undefined} className={explore ? "flex h-full min-h-0 flex-col bg-page" : "pb-10"}>
        {!explore && <StatusHero category={category} />}
        <div className="relative mx-auto w-full max-w-2xl space-y-3 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <details key={category.kind} className="relative z-20">
              <summary aria-label={`Switch category, current category ${category.label}`} className="flex min-h-11 cursor-pointer list-none items-center gap-1 font-extrabold">
                {category.label}<ChevronDown size={16} />
              </summary>
              <nav aria-label="Community categories" className="absolute left-0 top-full w-44 rounded-xl border border-line bg-surface p-1">
                {Object.values(statusCategories).map(item => <Link key={item.kind} href={href(item.kind === category.kind ? type : "", explore, item.route)} aria-current={item.kind === category.kind ? "page" : undefined} className="block rounded-lg px-3 py-3 text-sm hover:bg-peach-soft aria-[current=page]:font-bold">{item.label}</Link>)}
              </nav>
            </details>
            {explore && <h1 className="sr-only">{category.label}</h1>}
            <nav aria-label="Browse view" className="flex rounded-pill border border-line p-1">
              {[{ label: "List", active: false, Icon: List }, { label: "Explore", active: true, Icon: Play }].map(({ label, active, Icon }) =>
                <Link key={label} scroll={false} href={href(type, active)} aria-current={explore === active ? "page" : undefined} className="inline-flex items-center gap-2 rounded-pill px-3 py-2 text-sm font-bold aria-[current=page]:bg-brand-soft aria-[current=page]:ring-1 aria-[current=page]:ring-brand-strong"><Icon size={16} />{label}</Link>)}
            </nav>
          </div>
          {explore ? (
            <details className="group">
              <summary className="flex w-fit cursor-pointer list-none items-center gap-2 text-xs text-muted"><Search size={14} />{query || searchLabel}</summary>
              {searchForm}
            </details>
          ) : searchForm}
          <nav
            aria-label={category.kind === "offer" ? "Offer locations" : `${category.label} types`}
            data-overlay={explore && results.length > 0 || undefined}
            className="event-type-filters no-scrollbar flex gap-2 overflow-x-auto"
          >
            {[{slug: "", label: "All"}, ...topics].map(({slug: topic, label}) => <Link key={topic} scroll={false} href={href(topic, explore)} aria-current={type === topic ? "page" : undefined} className="shrink-0 rounded-pill border border-line px-3 py-2 text-sm aria-[current=page]:border-brand aria-[current=page]:bg-brand-soft">{label}</Link>)}
          </nav>
        </div>
        {!results.length ? <p className="p-6 text-center">No matching {category.label.toLowerCase()}. <Link className="underline" href={explore ? `${category.route}?view=explore` : category.route}>Clear filters</Link></p> :
          explore ? <StatusExplore key={href(type, true)} posts={results} category={category} /> :
          <ul className="mx-auto max-w-2xl divide-y divide-line px-4">{results.map(post => <li key={post.slug}><StatusCard post={post} /></li>)}</ul>}
      </main>
    </>
  );
}
