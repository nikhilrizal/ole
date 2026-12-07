"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

type PostPhotoProps = {
  photo: { url: string; alt: string };
  sizes: string;
  fallback: ReactNode;
  hideSampleLabel?: boolean;
};

export function PostPhoto({ photo, sizes, fallback, hideSampleLabel = false }: PostPhotoProps) {
  const [failedUrl, setFailedUrl] = useState("");

  if (failedUrl === photo.url) {
    return fallback;
  }

  return (
    <>
      <Image
        src={photo.url}
        alt={photo.alt}
        fill
        sizes={sizes}
        className="object-cover"
        onError={() => setFailedUrl(photo.url)}
      />
      <span className={hideSampleLabel ? "sr-only" : "absolute bottom-2 right-2 rounded bg-surface/90 px-1.5 py-0.5 text-[10px] font-medium text-ink"}>
        Sample photo
      </span>
    </>
  );
}
