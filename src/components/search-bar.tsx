import { Search } from "lucide-react";

import { cn } from "@/lib/utils";

type SearchBarProps = {
  className?: string;
  size?: "default" | "large";
  placeholder?: string;
  defaultValue?: string;
  kind?: string;
  sort?: string;
};

export function SearchBar({
  className,
  size = "default",
  placeholder = "Search anything in Sikkim…",
  defaultValue,
  kind,
  sort,
}: SearchBarProps) {
  const large = size === "large";

  return (
    <form
      action="/search"
      method="get"
      role="search"
      className={cn(
        "flex items-center gap-2 rounded-pill border border-line bg-surface p-1.5 transition-colors duration-150 focus-within:border-brand",
        large ? "min-h-14 pl-5" : "min-h-11 pl-4",
        className,
      )}
    >
      {kind && <input type="hidden" name="kind" value={kind} />}
      {sort && <input type="hidden" name="sort" value={sort} />}
      <Search
        className={cn("shrink-0 text-muted", large ? "size-5" : "size-4")}
        aria-hidden="true"
      />
      <label htmlFor="site-search" className="sr-only">
        Search OLE SIKKIM
      </label>
      <input
        id="site-search"
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder={placeholder}
        className={cn(
          "min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-muted",
          large ? "text-base" : "text-sm",
        )}
      />
      <button
        type="submit"
        aria-label="Search"
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-pill bg-brand text-white transition-colors hover:bg-brand-strong",
          large ? "size-11" : "size-8",
        )}
      >
        <Search className={large ? "size-5" : "size-4"} aria-hidden="true" />
      </button>
    </form>
  );
}
