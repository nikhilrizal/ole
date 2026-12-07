import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { LoginMethods } from "@/components/login-methods";
import { LoginWelcome } from "@/components/login-welcome";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <div className="text-center">
        <Image
          src="/brand/main-logo.png"
          alt=""
          width={152}
          height={131}
          preload
          className="mx-auto h-auto"
        />
        <LoginWelcome />
        <p className="mt-1.5 text-sm">Discover. Post. Connect.</p>
      </div>

      <LoginMethods />

      <div className="mt-5 flex items-center gap-3 text-sm font-semibold">
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
        or
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      <Link
        href="/signup"
        className="mx-auto flex min-h-11 w-fit items-center rounded-md px-3 text-sm font-bold text-brand-strong hover:underline"
      >
        Create an Account
      </Link>
    </>
  );
}
