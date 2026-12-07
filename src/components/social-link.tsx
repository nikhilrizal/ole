import {
  Camera,
  ExternalLink,
  Play,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { FixtureSocial } from "@/lib/fixtures";
import { cn } from "@/lib/utils";

const socialPlatforms: Record<
  FixtureSocial["platform"],
  { label: string; icon: LucideIcon }
> = {
  instagram: { label: "Instagram", icon: Camera },
  facebook: { label: "Facebook", icon: Users },
  youtube: { label: "YouTube", icon: Play },
};

const allowedHosts = new Set([
  "instagram.com",
  "www.instagram.com",
  "facebook.com",
  "www.facebook.com",
  "m.facebook.com",
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
]);

function isSafeSocialUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && allowedHosts.has(url.hostname);
  } catch {
    return false;
  }
}

type SocialLinkProps = {
  social: FixtureSocial;
  className?: string;
};

export function SocialLink({ social, className }: SocialLinkProps) {
  const platform = socialPlatforms[social.platform];
  if (!platform || !isSafeSocialUrl(social.url)) return null;

  const Icon = platform.icon;

  return (
    <a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      aria-label={`View the original post on ${platform.label} (opens in a new tab)`}
      className={cn(
        "flex min-h-12 items-center justify-between gap-3 rounded-card border border-line bg-surface px-4 py-3 text-sm font-bold text-ink transition-colors hover:border-brand/40 hover:bg-peach-soft focus-visible:ring-2 focus-visible:ring-brand",
        className,
      )}
    >
      <span className="flex items-center gap-2">
        <Icon className="size-5 text-brand-strong" aria-hidden="true" />
        {`View on ${platform.label}`}
      </span>
      <ExternalLink className="size-4 text-muted" aria-hidden="true" />
    </a>
  );
}
