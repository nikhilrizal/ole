import Link from "next/link";
import { Construction } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

export function StatusUnavailable() {
  return (
    <main className="page-shell py-16 sm:py-20">
      <div className="mx-auto max-w-xl rounded-panel border border-line bg-surface p-8 text-center shadow-soft">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-peach-soft text-brand-strong">
          <Construction className="size-8" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          This update is no longer available.
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          It may have expired or been removed by the author.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/road-updates"
            className={buttonVariants({ variant: "primary", size: "md" })}
          >
            Back to Road Updates
          </Link>
          <Link
            href="/"
            className={buttonVariants({ variant: "secondary", size: "md" })}
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
