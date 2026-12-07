import Image from "next/image";
import { Camera } from "lucide-react";
import { z } from "zod";

import { InstagramEmbedScript } from "@/components/instagram-embed-script";
import { PostPhoto } from "@/components/post-photo";
import { SectionHeading } from "@/components/section-heading";

const rowClass = "no-scrollbar mt-1 grid auto-cols-[calc(40%-0.4rem)] grid-flow-col snap-x snap-mandatory gap-2 overflow-x-auto py-1 sm:mt-5 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-[repeat(3,minmax(0,18rem))] sm:gap-5 sm:overflow-visible sm:py-0 lg:gap-6";
const samplePhotoSizes = "(min-width: 1024px) 288px, (min-width: 640px) 33vw, 40vw";

const samplePosts = [
  {
    caption: "Morning among the hills",
    image: "/brand/Warm Orange Mountain Cityscape.png",
  },
  {
    caption: "A plate of steaming momos",
    image: "/brand/Sikkim Momos Local Offer Diorama-1.png",
  },
  {
    caption: "Kanchenjunga above the clouds",
    photo: {
      url: "https://cdn.pixabay.com/photo/2022/06/10/10/40/himalaya-7254302_1280.jpg",
      alt: "Snow-covered Himalayan peaks rising above a sea of clouds",
    },
    image: "/brand/himalayan-sunset-monastery.png",
  },
];

const instagramPostUrl = z.string().trim().regex(
  /^https:\/\/(?:www\.)?instagram\.com\/(p|reel)\/[\w-]+\/?(?:\?[^\s#]*)?$/,
);

const instagramHandle = "olesikkim";
const profileUrl = `https://www.instagram.com/${instagramHandle}/`;
const instagramMedia = z.object({
  data: z.array(z.object({ username: z.string(), permalink: z.string() })),
});

async function getLatestPostUrls() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  if (!token) return [];

  const url = new URL("https://graph.instagram.com/v26.0/me/media");
  url.search = new URLSearchParams({ fields: "username,permalink", limit: "3" }).toString();

  try {
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      console.warn("Instagram feed request failed", response.status);
      return [];
    }

    const result = instagramMedia.safeParse(await response.json());
    if (!result.success) return [];
    return result.data.data
      .filter(({ username }) => username.toLowerCase() === instagramHandle)
      .map(({ permalink }) => permalink);
  } catch {
    console.warn("Instagram feed is unavailable");
    return [];
  }
}

function normalizePostUrls(entries: string[]) {
  const posts = new Set<string>();

  for (const entry of entries) {
    const result = instagramPostUrl.safeParse(entry);
    if (result.success) {
      const { pathname } = new URL(result.data);
      posts.add(`https://www.instagram.com${pathname.replace(/\/$/, "")}/`);
    }
  }

  return [...posts];
}

export async function AroundSikkim() {
  const latestPosts = normalizePostUrls(await getLatestPostUrls());
  const posts = latestPosts.length
    ? latestPosts
    : normalizePostUrls((process.env.INSTAGRAM_POST_URLS ?? "").split(","));

  return (
    <section aria-labelledby="around-sikkim">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <SectionHeading id="around-sikkim" icon={Camera}>
          From around Sikkim
        </SectionHeading>
        <a
          href={profileUrl}
          className="inline-flex min-h-11 items-center text-sm font-bold text-brand-strong hover:underline"
        >
          @olesikkim on Instagram
        </a>
      </div>
      {posts.length > 0 ? (
        <>
          <ul className={rowClass}>
            {posts.map((url) => (
              <li key={url} className="min-w-0 snap-start [&_.instagram-media]:min-w-0! [&_.instagram-media]:w-full!">
                <blockquote
                  className="instagram-media flex min-h-24 items-center justify-center rounded-card p-4"
                  data-instgrm-permalink={url}
                  data-instgrm-version="14"
                >
                  <a href={url} className="text-sm font-bold text-brand-strong hover:underline">
                    View post on Instagram
                  </a>
                </blockquote>
              </li>
            ))}
          </ul>
          <InstagramEmbedScript />
        </>
      ) : (
        <ul className={rowClass}>
          {samplePosts.map(({ caption, image, photo }) => (
            <li key={image} className="min-w-0 snap-start">
              <div className="relative aspect-[9/16] overflow-hidden rounded-card">
                {photo ? (
                  <PostPhoto
                    hideSampleLabel
                    photo={photo}
                    sizes={samplePhotoSizes}
                    fallback={
                      <Image src={image} alt="" fill sizes={samplePhotoSizes} className="object-cover" />
                    }
                  />
                ) : (
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes={samplePhotoSizes}
                    className="object-cover"
                  />
                )}
              </div>
              <div className="pt-2 sm:pt-3">
                <p className="sr-only">Sample post</p>
                <p className="text-sm font-extrabold">{caption}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
