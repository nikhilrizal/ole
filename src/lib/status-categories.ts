import {
  getStatusPosts,
  type FixturePost,
  type RoadTopic,
  type StatusKind,
} from "@/lib/fixtures";

export type StatusTopic = {
  slug: string;
  label: string;
};

export type StatusCategoryConfig = {
  kind: StatusKind;
  route: string;
  label: string;
  singular: string;
  heading: string;
  intro: string;
  heroIntro: string;
  note: string;
  banner: string;
  bannerAlt: string;
  topics: readonly StatusTopic[];
};

export const roadTopics: readonly { slug: RoadTopic; label: string }[] = [
  { slug: "landslide", label: "Landslide" },
  { slug: "blocked", label: "Blocked" },
  { slug: "tree-fall", label: "Tree Fall" },
  { slug: "snow", label: "Snow" },
  { slug: "construction", label: "Construction" },
];

export const statusCategories: Record<StatusKind, StatusCategoryConfig> = {
  road: {
    kind: "road",
    route: "/road-updates",
    label: "Road Updates",
    singular: "Road Update",
    heading: "Road Updates",
    intro:
      "Community updates on road conditions, closures, and travel alerts across Sikkim. Road updates expire after 2 days.",
    heroIntro: "Community updates on road conditions, closures, and travel alerts across Sikkim.",
    note: "",
    banner: "/brand/status/road-updates-banner.png",
    bannerAlt: "The OLE mascot in a safety helmet beside road and landslide warning signs",
    topics: roadTopics,
  },
  offer: {
    kind: "offer",
    route: "/local-offers",
    label: "Local Offers",
    singular: "Local Offer",
    heading: "Local Offers",
    intro:
      "Short-lived offers from local shops and people across Sikkim. Local offers expire after 14 days.",
    heroIntro: "Short-lived offers from local shops and people across Sikkim.",
    note: "",
    banner: "/brand/status/local-offers-banner.png",
    bannerAlt: "The OLE mascot carrying shopping bags in a market street",
    topics: [],
  },
  event: {
    kind: "event",
    route: "/events",
    label: "Events",
    singular: "Event",
    heading: "Events",
    intro:
      "DJ nights, runs, meetups, and community happenings across Sikkim. Events expire after they end.",
    heroIntro: "DJ nights, runs, meetups, and community happenings across Sikkim.",
    note: "",
    banner: "/brand/status/events-banner.png",
    bannerAlt: "The OLE mascot at a party, a marathon, a trek, and a cultural festival",
    topics: [],
  },
};

export function getStatusCategory(kind: StatusKind): StatusCategoryConfig {
  return statusCategories[kind];
}

export function parseRoadTopic(value?: string): RoadTopic | undefined {
  return roadTopics.find((topic) => topic.slug === value)?.slug;
}

export function filterStatusPosts(kind: StatusKind, topic?: RoadTopic): FixturePost[] {
  const posts = getStatusPosts(kind);
  if (!topic) return posts;
  return posts.filter((post) => post.tags?.includes(topic));
}

export function getStatusTopicCounts(kind: StatusKind): Record<string, number> {
  const posts = getStatusPosts(kind);
  const counts: Record<string, number> = { all: posts.length };

  for (const topic of statusCategories[kind].topics) {
    counts[topic.slug] = posts.filter((post) =>
      post.tags?.includes(topic.slug as RoadTopic),
    ).length;
  }

  return counts;
}
