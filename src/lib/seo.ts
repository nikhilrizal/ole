import { absoluteUrl, siteUrl } from "@/lib/site";
import type { FixturePost, StatusKind } from "@/lib/fixtures";
import type { StatusCategoryConfig } from "@/lib/status-categories";

export function categoryJsonLd(category: StatusCategoryConfig) {
  const categoryUrl = absoluteUrl(category.route);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: category.label,
            item: categoryUrl,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: category.label,
        description: category.intro,
        url: categoryUrl,
        isPartOf: {
          "@type": "WebSite",
          name: "OLE SIKKIM",
          url: siteUrl,
        },
      },
    ],
  };
}

type StructuredStatusPost = FixturePost & { kind: StatusKind };

export function postJsonLd(post: StructuredStatusPost) {
  const url = absoluteUrl(`/p/${post.slug}`);

  if (post.kind === "event" && post.event) {
    return {
      "@context": "https://schema.org",
      "@type": "Event",
      name: post.title,
      description: post.description,
      url,
      startDate: post.event.startsAt,
      ...(post.event.endsAt ? { endDate: post.event.endsAt } : {}),
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: post.event.venue ?? post.place,
        address: post.place,
      },
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    url,
    articleSection: post.kindLabel,
    author: {
      "@type": "Person",
      name: post.author,
    },
  };
}
