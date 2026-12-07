import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="page-shell flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand">
        404
      </p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.02em] text-ink">
        This page is not here
      </h1>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted">
        The post may have been filled, expired, or removed. Try searching for
        something else.
      </p>
      <Link href="/" className={`${buttonVariants()} mt-6`}>
        Back to home
      </Link>
    </main>
  );
}
