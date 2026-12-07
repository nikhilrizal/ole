"use client";

import { useState } from "react";
import { Mail, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";

const methods = [
  { value: "phone", label: "Phone", icon: Phone, variant: "primary" },
  { value: "google", label: "Google", icon: null, variant: "secondary" },
  { value: "email", label: "Email", icon: Mail, variant: "secondary" },
] as const;

export function LoginMethods() {
  const [selected, setSelected] = useState<(typeof methods)[number]["value"]>();

  return (
    <div className="mt-7 space-y-2.5">
      {methods.map(({ value, label, icon: Icon, variant }) => (
        <Button
          key={value}
          type="button"
          variant={variant}
          aria-pressed={selected === value}
          className="relative w-full border border-brand-soft/70 shadow-none"
          onClick={() => setSelected(value)}
        >
          {Icon ? (
            <Icon className="absolute left-5 size-[17px]" aria-hidden="true" />
          ) : (
            <span className="absolute left-5 text-lg font-extrabold text-blue-600" aria-hidden="true">G</span>
          )}
          Continue with {label}
        </Button>
      ))}
      <p role="status" className={selected ? "px-2 text-center text-sm text-muted" : "sr-only"}>
        {selected && `${methods.find(({ value }) => value === selected)?.label} sign-in is not set up yet.`}
      </p>
    </div>
  );
}
