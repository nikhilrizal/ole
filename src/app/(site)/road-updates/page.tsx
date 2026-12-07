import type { Metadata } from "next";

import { StatusCategoryPage, type StatusSearchParams } from "@/components/status-category-page";
import { statusCategories } from "@/lib/status-categories";

const category = statusCategories.road;

export const metadata: Metadata = {
  title: category.label,
  description: category.intro,
  alternates: { canonical: category.route },
  openGraph: {
    title: `${category.label} · OLE SIKKIM`,
    description: category.intro,
    url: category.route,
    images: [{ url: category.banner, alt: category.bannerAlt }],
  },
};

export default async function RoadUpdatesPage({ searchParams }: { searchParams: Promise<StatusSearchParams> }) {
  return <StatusCategoryPage category={category} params={await searchParams} />;
}
