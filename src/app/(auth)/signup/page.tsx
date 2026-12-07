import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = { title: "Create an account" };

export default function SignupPage() {
  return (
    <>
      <Link href="/login" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to sign in
      </Link>
      <h1 className="mt-3 text-2xl font-extrabold tracking-tight">Create an account</h1>
      <p className="mt-2 text-sm text-muted">
        Account creation will be available once sign-in is set up.
      </p>

      <div className="mt-6 space-y-4">
        <label className="block text-sm font-bold">
          Display name
          <Input className="mt-1.5" name="name" autoComplete="name" placeholder="Your name" disabled />
        </label>
        <label className="block text-sm font-bold">
          Email
          <Input className="mt-1.5" name="email" type="email" autoComplete="email" placeholder="you@example.com" disabled />
        </label>
        <label className="block text-sm font-bold">
          Password
          <Input className="mt-1.5" name="password" type="password" autoComplete="new-password" disabled />
        </label>
        <Button type="button" className="w-full" size="lg" disabled>
          Create account
        </Button>
      </div>
    </>
  );
}
