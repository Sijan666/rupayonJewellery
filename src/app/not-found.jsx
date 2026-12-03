import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export const metadata = {
  title: "Page Not Found",
  description: "The page or piece you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden bg-linear-to-b from-surface via-surface-container-low/60 to-surface px-6 py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-secondary/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full border border-primary/20 bg-surface-bright shadow-peony-sm">
          <svg
            aria-hidden="true"
            className="size-7 text-primary"
            fill="none"
            viewBox="0 0 32 32"
          >
            <path
              d="M16 3L27 16L16 29L5 16L16 3Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M16 9L21.5 16L16 23L10.5 16L16 9Z"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.24em] text-primary">
          Error 404
        </p>

        <h1 className="mt-2 font-display text-display-md font-semibold tracking-tight text-on-surface sm:text-display-lg">
          This piece has slipped away
        </h1>

        <p className="mx-auto mt-4 max-w-md font-sans text-body-md leading-relaxed text-on-surface-variant">
          The page you are looking for may have been moved, renamed, or the
          piece is no longer in our current edit.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button as={Link} href="/shop" size="lg">
            <span>Explore the collection</span>
            <Icon className="size-4" name="arrowRight" />
          </Button>

          <Button as={Link} href="/" size="lg" variant="outline">
            <span>Return to homepage</span>
          </Button>
        </div>

        <div className="mt-10 border-t border-outline-variant/50 pt-6">
          <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.18em] text-on-surface-variant">
            Popular categories
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {[
              { label: "All Jewellery", href: "/shop" },
              { label: "Rings", href: "/shop?category=rings" },
              { label: "Necklaces", href: "/shop?category=necklaces" },
              { label: "Watches", href: "/shop?category=watches" },
            ].map((item) => (
              <Link
                className="rounded-full border border-outline-variant/70 bg-surface-bright px-3.5 py-1.5 font-sans text-label-sm font-medium text-on-surface transition hover:border-primary hover:text-primary"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}