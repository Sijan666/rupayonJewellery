import { siteConfig } from "@/constants/site";
import { Icon } from "@/components/ui/Icon";
import Link from "next/link";

const footerGroups = [
  {
    title: "Curations",
    links: [
      { label: "Gifts & Gift Sets", href: "/#collections" },
      { label: "Necklaces & Chokers", href: "/#collections" },
      { label: "Jhumkas & Earrings", href: "/#collections" },
      { label: "Bangles & Bracelets", href: "/#collections" },
    ],
  },
  {
    title: "Materials & Care",
    links: [
      { label: "Our Craft", href: "/#craft" },
      { label: "Materials & Care", href: "/#craft" },
      { label: "Delivery & Orders", href: "/#how-to-order" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#0B2B26] pb-8 pt-space-xl text-surface-bright">
      <div className="site-container">
        <div className="grid gap-space-xl border-b border-primary-container/25 pb-space-xl md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-start">
            <Link className="mb-5 flex items-center gap-3" href="/#hero">
              <span className="flex size-8 items-center justify-center rounded-full border border-primary-fixed/50 bg-white/5 font-display text-base leading-none text-primary-fixed">
                R
              </span>
              <span className="flex flex-col">
                <span className="font-display text-lg font-bold leading-none tracking-[0.22em] text-primary-fixed">
                  RUPAYON
                </span>
                <span className="mt-1 font-sans text-[9px] uppercase tracking-[0.3em] text-surface-dim/70">
                  {siteConfig.descriptor}
                </span>
              </span>
            </Link>
            <p className="mb-4 max-w-xs font-sans text-body-sm leading-relaxed text-surface-dim/80">
              Artisan-inspired jewellery with expressive details, everyday
              comfort, and a little colour.
            </p>
            <div className="inline-flex items-center gap-2 rounded border border-primary-container/40 bg-white/5 px-3 py-2 text-primary-fixed">
              <Icon className="size-4" name="verified" />
              <span className="font-sans text-label-sm uppercase tracking-widest">
                Made for every day
              </span>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div className="flex flex-col" key={group.title}>
              <h2 className="mb-4 font-sans text-label-md font-semibold uppercase tracking-widest text-primary-fixed">
                {group.title}
              </h2>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      className="font-sans text-body-sm text-surface-dim/80 transition-colors hover:text-primary-fixed"
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col">
            <h2 className="mb-4 font-sans text-label-md font-semibold uppercase tracking-widest text-primary-fixed">
              Concierge & Delivery
            </h2>
            <p className="mb-3 font-sans text-body-sm leading-relaxed text-surface-dim/80">
              Delivery options and order processing are not connected in this
              frontend preview.
            </p>
            <Link
              className="inline-flex min-h-10 items-center justify-center rounded border border-primary-container/40 px-4 font-sans text-label-sm font-semibold uppercase tracking-wider text-primary-fixed transition-colors hover:border-primary-fixed hover:bg-white/10"
              href="/#contact"
            >
              Contact us
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-sans text-body-sm text-surface-dim/60">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
          <Link
            className="font-sans text-label-sm uppercase tracking-widest text-surface-dim/60 transition-colors hover:text-primary-fixed"
            href="/#how-to-order"
          >
            Delivery information
          </Link>
        </div>
      </div>
    </footer>
  );
}
