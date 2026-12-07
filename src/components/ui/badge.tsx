import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-pill px-2.5 py-1 text-[11px] font-bold leading-none",
  {
    variants: {
      tone: {
        brand: "bg-brand text-white",
        peach: "bg-peach text-ink",
        blue: "bg-blue text-ink",
        success: "bg-success/10 text-success",
        neutral: "bg-peach-soft text-muted",
        outline: "border border-line bg-surface text-muted",
      },
    },
    defaultVariants: {
      tone: "peach",
    },
  },
);

function Badge({
  className,
  tone,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span className={cn(badgeVariants({ tone }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
