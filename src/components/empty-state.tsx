import { SearchX } from "lucide-react";

type EmptyStateProps = {
  title?: string;
  message?: string;
};

export function EmptyState({
  title = "Nothing found yet",
  message = "Try a different search or another category.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-panel border border-dashed border-line bg-surface px-6 py-16 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-peach-soft text-brand">
        <SearchX className="size-6" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-lg font-extrabold text-ink">{title}</h2>
      <p className="mt-1 max-w-sm text-sm leading-6 text-muted">{message}</p>
    </div>
  );
}
