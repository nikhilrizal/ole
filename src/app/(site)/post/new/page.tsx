import Link from "next/link";
import { ArrowLeft, BedDouble, Briefcase, Home, ShoppingBag } from "lucide-react";

const kinds = [
  { label: "Rent", icon: Home },
  { label: "Job", icon: Briefcase },
  { label: "Stay", icon: BedDouble },
  { label: "Buy & Sell", icon: ShoppingBag },
];

export default function NewPostPage() {
  return (
    <main className="page-shell py-8 sm:py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-muted transition-colors hover:text-brand"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mx-auto mt-6 max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-[-0.02em] text-ink sm:text-4xl">
          Create a post
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Choose what you are posting. The form and publishing are being wired
          next.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {kinds.map((kind) => (
            <div
              key={kind.label}
              className="flex items-center gap-4 rounded-card border border-line bg-surface p-5 shadow-soft"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-peach-soft text-brand">
                <kind.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-ink">{kind.label}</p>
                <p className="text-xs text-muted">Common fields + details</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-panel border border-dashed border-line bg-surface p-8 text-center">
          <p className="text-sm font-bold text-ink">Posting form is next</p>
          <p className="mt-1 text-sm text-muted">
            Auth, validation, image upload, and publish will be connected after
            the UI review.
          </p>
        </div>
      </div>
    </main>
  );
}
