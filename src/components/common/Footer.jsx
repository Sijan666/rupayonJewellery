import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { siteConfig } from "@/constants/site";

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low py-10">
      <div className="site-container grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link
            className="font-display text-lg font-semibold tracking-[0.12em] text-on-surface"
            href="/"
          >
            RUPAYON
          </Link>
          <p className="mt-3 max-w-xs font-sans text-body-sm leading-relaxed text-on-surface-variant">
            Browse jewellery and watches with live product details, ratings, and
            reviews.
          </p>
        </div>
        <nav aria-label="Shop">
          <h2 className="font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface">
            Shop
          </h2>
          <div className="mt-3 flex flex-col items-start gap-2">
            <Link className="font-sans text-body-sm text-on-surface-variant hover:text-primary" href="/shop">All products</Link>
            <Link className="font-sans text-body-sm text-on-surface-variant hover:text-primary" href="/wishlist">Wishlist</Link>
            <Link className="font-sans text-body-sm text-on-surface-variant hover:text-primary" href="/track-order">Track an order</Link>
          </div>
        </nav>
        <nav aria-label="Information">
          <h2 className="font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface">
            Information
          </h2>
          <div className="mt-3 flex flex-col items-start gap-2">
            <Link className="font-sans text-body-sm text-on-surface-variant hover:text-primary" href="/about">About & catalogue notes</Link>
            <Link className="font-sans text-body-sm text-on-surface-variant hover:text-primary" href="/contact">Contact & support</Link>
          </div>
        </nav>
        <div>
          <h2 className="font-sans text-label-sm font-semibold uppercase tracking-wider text-on-surface">
            Contact
          </h2>
          <p className="mt-3 font-sans text-body-sm text-on-surface-variant">
            {siteConfig.supportEmail || "Use our contact page for enquiries."}
          </p>
          {siteConfig.supportEmail ? (
            <a className="mt-2 inline-block font-sans text-body-sm text-primary hover:underline" href={`mailto:${siteConfig.supportEmail}`}>
              Email support
            </a>
          ) : null}
        </div>
        <p className="border-t border-outline-variant/60 pt-5 font-sans text-label-sm text-on-surface-variant sm:col-span-2 lg:col-span-4">
          © {new Date().getFullYear()} {siteConfig.name}. Product information and
          policies are provided by the source catalogue; see About for demo
          details.
        </p>
      </div>
    </footer>
  );
}
