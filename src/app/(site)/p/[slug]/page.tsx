import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Phone } from "lucide-react";

import { StatusGallery } from "@/components/status-gallery";
import { StatusDetail } from "@/components/status-detail";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getFixturePost,
  getPostPhotos,
  isStatusPost,
  isVisiblePost,
} from "@/lib/fixtures";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getFixturePost(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  if (isStatusPost(post)) {
    if (!isVisiblePost(post)) {
      return {
        title: "Update unavailable",
        robots: { index: false, follow: false },
      };
    }

    return {
      title: post.title,
      description: post.description,
      alternates: { canonical: `/p/${post.slug}` },
    };
  }

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/p/${post.slug}` },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getFixturePost(slug);

  if (!post) {
    notFound();
  }

  if (isStatusPost(post)) {
    if (!isVisiblePost(post)) {
      notFound();
    }

    return <StatusDetail post={post} />;
  }

  const photos = getPostPhotos(post);

  return (
    <main className="page-shell pt-8 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pt-10">
      <Link
        href="/search"
        className="inline-flex items-center gap-2 text-sm font-bold text-muted transition-colors hover:text-brand"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to search
      </Link>

      <article className={photos.length ? "mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-10" : "mx-auto mt-5 max-w-3xl"}>
        {photos.length > 0 && <StatusGallery key={post.slug} photos={photos} kind={post.kind} listing />}

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="brand">{post.kindLabel}</Badge>
            <span className="text-xs font-medium text-muted">{post.postedLabel}</span>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-2 flex items-center gap-2 text-sm font-medium text-muted">
            <MapPin className="size-4 shrink-0 text-brand" aria-hidden="true" />
            {post.place}
          </p>

          <div>
            <div className="mt-5 grid gap-4">
              {post.priceLabel ? (
                <p className="text-3xl font-extrabold">
                  {post.priceLabel}{" "}
                  {post.priceUnit ? <span className="text-sm font-semibold text-muted">{post.priceUnit}</span> : null}
                </p>
              ) : post.meta ? (
                <p className="text-sm font-semibold">{post.meta}</p>
              ) : null}
            </div>
            {post.facts.length > 0 ? (
              <section className="mt-6 border-t border-line pt-5">
                <h2 className="text-lg font-extrabold">Key details</h2>
                <dl className="mt-3 grid grid-cols-2 gap-3">
                  {post.facts.map((fact) => (
                    <div key={fact.label} className="min-w-0 rounded-xl bg-peach-soft px-3 py-2 wrap-break-word">
                      <dt className="text-xs font-semibold text-muted">{fact.label}</dt>
                      <dd className="mt-1 text-sm font-bold">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            {post.description ? (
              <section className="mt-6 border-t border-line pt-5">
                <h2 className="text-lg font-extrabold">About this post</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-7 text-muted">{post.description}</p>
              </section>
            ) : null}

            <p className="mt-4 text-sm text-muted">Posted by {post.author}</p>
          </div>
        </div>
      </article>
      <footer aria-label="Listing contact" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <div className="page-shell flex justify-end">
          <Button type="button" size="lg" variant="peach" className="w-full sm:max-w-sm disabled:bg-peach disabled:text-muted disabled:opacity-100" disabled>
            <Phone className="size-4" aria-hidden="true" />
            Contact unavailable
          </Button>
        </div>
      </footer>
    </main>
  );
}
