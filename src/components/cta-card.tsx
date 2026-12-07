import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CTACardProps = {
  className?: string;
};

export function CTACard({ className }: CTACardProps) {
  return (
    <aside
      className={cn(
        "flex h-full flex-col items-start justify-center rounded-card border border-line bg-peach p-5",
        className,
      )}
    >
      <div>
        <Megaphone className="size-6 text-brand-strong" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-extrabold leading-6 text-ink">
          Post Something
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          Share something with your community.
        </p>
      </div>

      <Link
        href="/post/new"
        className={cn(buttonVariants({ size: "md" }), "mt-5")}
      >
        Create Post
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </aside>
  );
}
