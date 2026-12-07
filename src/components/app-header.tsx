"use client";

import { usePathname } from "next/navigation";
import { ThemePicker } from "@/components/theme-picker";
import Image from "next/image";
import Link from "next/link";
import { Plus, Search, UserRound } from "lucide-react";

import { BrandWordmark } from "@/components/brand-wordmark";

const actionClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-pill text-ink transition-colors duration-150 hover:bg-peach-soft";

export function AppHeader() {
  const home = usePathname() === "/";

  return (
    <header className="sticky top-0 z-50 bg-transparent px-3 py-2 backdrop-blur-sm sm:px-6 sm:py-3">
      <div className="app-header-bar mx-auto grid max-w-[1480px] grid-cols-[1fr_auto] items-center gap-x-3 rounded-panel border border-line px-3 py-1.5 sm:px-6 lg:rounded-pill lg:px-8">
        <Link
          href="/"
          className="flex min-h-11 w-fit items-center gap-2 rounded-lg"
          aria-label="OLE SIKKIM home"
        >
          <Image
            src="/brand/main-logo.png"
            alt=""
            width={1351}
            height={1164}
            preload
            className="h-9 w-auto sm:h-11"
          />
          <BrandWordmark decorative className="h-3 w-auto sm:h-4" />
        </Link>

        <div className="flex items-center justify-end">
          <ThemePicker />
          <Link href="/search" aria-label="Search" className={`${actionClass} ${home ? "max-sm:hidden" : ""}`}>
            <Search className="size-5 sm:size-6" aria-hidden="true" />
          </Link>
          <Link
            href="/post/new"
            aria-label="Create post"
            title="Create post"
            className={`${actionClass} app-header-create text-brand-strong ${home ? "max-sm:hidden" : ""}`}
          >
            <Plus className="size-6" aria-hidden="true" />
          </Link>
          <Link
            href="/login"
            aria-label="Account"
            className={`${actionClass} ml-1 border border-line bg-peach-soft hover:bg-peach`}
          >
            <UserRound className="size-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
