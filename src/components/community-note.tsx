import { Info } from "lucide-react";

import { cn } from "@/lib/utils";

type CommunityNoteProps = {
  children: React.ReactNode;
  className?: string;
};

export function CommunityNote({ children, className }: CommunityNoteProps) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-2 rounded-card border border-line bg-peach-soft px-4 py-3 text-sm leading-6 text-muted",
        className,
      )}
    >
      <Info
        className="mt-0.5 size-4 shrink-0 text-brand-strong"
        aria-hidden="true"
      />
      <p>{children}</p>
    </div>
  );
}
