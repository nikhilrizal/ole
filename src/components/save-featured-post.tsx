"use client";

import { Bookmark, Heart } from "lucide-react";
import { useSyncExternalStore } from "react";

const changeEvent = "ole-featured-save";

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(changeEvent, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(changeEvent, listener);
  };
}

export function SaveFeaturedPost({ slug, title, bookmark = false }: { slug: string; title: string; bookmark?: boolean }) {
  const Icon = bookmark ? Bookmark : Heart;
  const key = `ole.saved.${slug}`;
  const saved = useSyncExternalStore(subscribe, () => {
    try {
      return localStorage.getItem(key) === "1";
    } catch {
      return false;
    }
  }, () => false);

  function toggleSaved() {
    try {
      if (localStorage.getItem(key) === "1") {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, "1");
      }
    } catch {
      return;
    }

    window.dispatchEvent(new Event(changeEvent));
  }

  return (
    <button
      type="button"
      aria-label={`Save ${title}`}
      aria-pressed={saved}
      className={bookmark ? "grid size-11 place-items-center rounded-full border border-white/35 bg-black/45 text-white" : "absolute top-2 right-2 z-10 grid size-11 place-items-center rounded-pill bg-surface/95 text-ink transition-colors hover:bg-peach-soft aria-pressed:text-brand-strong"}
      onClick={toggleSaved}
    >
      <Icon className={saved ? "size-5 fill-current" : "size-5"} aria-hidden="true" />
    </button>
  );
}
