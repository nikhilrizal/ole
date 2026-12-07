import type { FixtureEvent } from "@/lib/fixtures";

const dateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
});

const timeFormatter = new Intl.DateTimeFormat("en-IN", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
});

const dayKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Kolkata",
});

function validDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function formatEventWhen(event: FixtureEvent): string | undefined {
  const start = validDate(event.startsAt);
  if (!start) return undefined;

  const end = validDate(event.endsAt);
  if (!end) return dateTimeFormatter.format(start);

  if (dayKeyFormatter.format(start) === dayKeyFormatter.format(end)) {
    return `${dateTimeFormatter.format(start)} - ${timeFormatter.format(end)}`;
  }

  return `${dateTimeFormatter.format(start)} - ${dateTimeFormatter.format(end)}`;
}
