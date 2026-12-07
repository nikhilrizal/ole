import dummyPosts from "./dummie.json";

export type ListingKind = "rent" | "job" | "stay" | "sell" | "business" | "misc";
export type StatusKind = "road" | "offer" | "event";
export type PostKind = ListingKind | StatusKind;
export type RoadTopic = "landslide" | "blocked" | "tree-fall" | "snow" | "construction";
export type PostStatus = "active" | "expired" | "removed";

export type FixtureFact = {
  label: string;
  value: string;
};

export type FixturePhoto = {
  url: string;
  alt: string;
};

export type FixtureSocial = {
  platform: "instagram" | "facebook" | "youtube";
  url: string;
  handle?: string;
};

export type FixtureEvent = {
  topic?: string;
  startsAt: string;
  endsAt?: string;
  venue?: string;
};

export type FixturePost = {
  slug: string;
  kind: PostKind;
  kindLabel: string;
  title: string;
  place: string;
  priceLabel?: string;
  priceUnit?: string;
  meta?: string;
  author: string;
  initials: string;
  postedLabel: string;
  expiresLabel?: string;
  description: string;
  facts: FixtureFact[];
  photo?: FixturePhoto;
  photos?: FixturePhoto[];
  social?: FixtureSocial;
  event?: FixtureEvent;
  tags?: RoadTopic[];
  status?: PostStatus;
  sample?: boolean;
};

const postKinds: readonly string[] = [
  "rent",
  "job",
  "stay",
  "sell",
  "business",
  "misc",
  "road",
  "offer",
  "event",
];

const statusKinds: readonly StatusKind[] = ["road", "offer", "event"];

function isFixturePost(post: (typeof dummyPosts)[number]): post is (typeof dummyPosts)[number] & FixturePost {
  return postKinds.includes(post.kind);
}

export const fixturePosts: FixturePost[] = dummyPosts.filter(isFixturePost);

export function isStatusKind(kind: PostKind): kind is StatusKind {
  return statusKinds.includes(kind as StatusKind);
}

export function isStatusPost(post: FixturePost): boolean {
  return isStatusKind(post.kind);
}

export function isListingPost(post: FixturePost): boolean {
  return !isStatusKind(post.kind);
}

export function isVisiblePost(post: FixturePost): boolean {
  return (post.status ?? "active") === "active";
}

export function getPostPhotos(post: FixturePost): FixturePhoto[] {
  if (post.photos?.length) return post.photos;
  return post.photo ? [post.photo] : [];
}

export function getStatusPosts(kind: StatusKind): FixturePost[] {
  return fixturePosts.filter((post) => post.kind === kind && isVisiblePost(post));
}

export function getFixturePost(slug: string) {
  return fixturePosts.find((post) => post.slug === slug);
}

export function filterFixturePosts(query: string, kind?: string) {
  const normalized = query.trim().toLowerCase();

  return fixturePosts.filter((post) => {
    const matchesKind = !kind || post.kind === kind;
    const searchText = [
      post.title,
      post.place,
      post.kindLabel,
      post.description,
      post.author,
      post.social?.platform,
      post.social?.url,
      post.social?.handle,
      post.event?.venue,
      post.event?.topic,
      ...(post.tags ?? []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const matchesQuery = !normalized || searchText.includes(normalized);

    return matchesKind && matchesQuery;
  });
}
