"use client";

import { SunMoon } from "lucide-react";

export function ThemePicker() {
  return (
    <label title="Appearance" className="relative grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-peach-soft focus-within:ring-2 focus-within:ring-brand">
      <SunMoon size={20} aria-hidden="true" />
      <select
        aria-label="Appearance"
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        defaultValue="system"
        onFocus={event => { event.currentTarget.value = document.documentElement.dataset.theme ?? "system"; }}
        onChange={event => {
          const theme = event.currentTarget.value;
          document.documentElement.dataset.theme = theme;
          document.cookie = `ole-theme=${theme}; Path=/; Max-Age=31536000; SameSite=Lax`;
        }}
      >
        <option value="system">Use device setting</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
