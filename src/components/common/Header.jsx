"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/constants/site";
import { CartLink } from "@/components/cart/CartLink";
import { Icon } from "@/components/ui/Icon";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-primary-container/25 bg-surface/95 shadow-[0_4px_24px_rgba(35,29,17,0.06)] backdrop-blur-xl">
      <div className="hidden h-7 items-center justify-center gap-2 bg-[#0B2B26] px-4 text-primary-fixed sm:flex">
        <span aria-hidden="true" className="size-1 rounded-full bg-primary-fixed" />
        <p className="font-sans text-[9px] font-medium uppercase tracking-[0.22em]">
          Artful details · Jewellery for every day and celebration
        </p>
        <span aria-hidden="true" className="size-1 rounded-full bg-primary-fixed" />
      </div>

      <div className="site-container grid h-20 grid-cols-[1fr_auto] items-center gap-2 lg:grid-cols-[auto_1fr_auto]">
        <Link
          aria-label={`${siteConfig.name} home`}
          className="group flex w-fit items-center gap-2 sm:gap-3"
          href="/#hero"
          onClick={closeMenu}
        >
          <span           className="relative flex size-8 items-center justify-center rounded-full border border-primary/50 text-primary before:absolute before:inset-1 before:rounded-full before:border before:border-primary/20 sm:size-10">
            <span className="font-display text-base leading-none sm:text-lg">R</span>
          </span>
          <span className="flex flex-col">
            <span className="font-display text-[13px] font-semibold leading-none tracking-[0.12em] text-primary sm:text-lg sm:tracking-[0.22em]">
              RUPAYON
            </span>
            <span className="mt-1 hidden font-sans text-[8px] uppercase tracking-[0.25em] text-on-surface-variant min-[380px]:block sm:text-[9px] sm:tracking-[0.3em]">
              {siteConfig.descriptor}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-self-center gap-6 lg:flex xl:gap-8"
        >
          {siteConfig.navLinks.map((item, index) => (
            <Link
              aria-current={
                pathname === "/" && index === 0 ? "page" : undefined
              }
              className={`group relative py-2 font-sans text-label-md uppercase tracking-[0.1em] transition-colors duration-200 ${
                pathname === "/" && index === 0
                  ? "font-semibold text-primary"
                  : "text-on-surface-variant hover:text-primary"
              }`}
              href={item.href}
              key={item.href}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-px bg-primary transition-opacity duration-200 ${
                  pathname === "/" && index === 0
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-1.5 sm:gap-3">
          <Link
            className="inline-flex min-h-9 items-center justify-center gap-2 rounded-sm border border-primary bg-[#0B2B26] px-2 font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-primary-fixed shadow-[0_3px_12px_rgba(11,43,38,0.12)] transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-11 sm:px-5 sm:text-label-md sm:tracking-[0.12em]"
            href="/#contact"
            onClick={closeMenu}
          >
            <span>Contact</span>
            <Icon className="hidden size-4 sm:block" name="arrowUpRight" />
          </Link>
          <CartLink />

          <button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="flex size-9 items-center justify-center rounded-sm border border-outline-variant/70 text-primary transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-10 lg:hidden"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <Icon className="size-5" name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className={`site-container absolute inset-x-0 top-full border-t border-outline-variant/30 bg-surface py-3 shadow-[0_16px_30px_rgba(35,29,17,0.1)] lg:hidden ${
          menuOpen ? "block" : "hidden"
        }`}
        id="mobile-navigation"
      >
        {siteConfig.navLinks.map((item) => (
          <Link
            className="block border-b border-outline-variant/30 py-3.5 font-sans text-label-md font-medium uppercase tracking-[0.12em] text-on-surface-variant last:border-b-0 hover:text-primary"
            href={item.href}
            key={item.href}
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
