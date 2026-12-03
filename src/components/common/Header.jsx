"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/constants/site";
import { CartLink } from "@/components/cart/CartLink";
import { useAuth } from "@/components/auth/AuthProvider";
import { SearchModal } from "@/components/common/SearchModal";
import { useWishlist } from "@/components/shop/WishlistProvider";
import { Icon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const { wishlistCount, isHydrated } = useWishlist();
  const { user, logout } = useAuth();

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function isNavActive(href) {
    if (href === "/shop") {
      return pathname === "/shop" || pathname.startsWith("/products/");
    }
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href;
  }

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-outline-variant bg-surface/90 shadow-header backdrop-blur-md">
      <div className="hidden h-7 items-center justify-center gap-2 bg-gradient-to-r from-primary via-primary-accent to-lavender px-4 text-on-primary sm:flex">
        <Icon className="size-3 text-primary-fixed" name="sparkles" />
        <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em]">
          Jewellery and watches, thoughtfully selected
        </p>
        <Icon className="size-3 text-primary-fixed" name="sparkles" />
      </div>

      <div className="site-container grid h-20 grid-cols-[1fr_auto] items-center gap-2 lg:grid-cols-[auto_1fr_auto]">
        <Link
          aria-label={`${siteConfig.name} home`}
          className="group flex w-fit items-center gap-2.5 sm:gap-3"
          href="/"
          onClick={closeMenu}
        >
          <span className="relative flex size-9 items-center justify-center rounded-full border border-primary/40 bg-gradient-to-br from-primary-fixed to-lavender-light text-primary shadow-xs before:absolute before:inset-1 before:rounded-full before:border before:border-lavender/40 sm:size-10">
            <span className="font-display text-base font-semibold leading-none sm:text-lg">
              R
            </span>
          </span>
          <span className="flex flex-col">
            <span className="font-display text-[13px] font-semibold leading-none tracking-[0.14em] text-on-surface transition-colors group-hover:text-primary sm:text-lg sm:tracking-[0.22em]">
              RUPAYON
            </span>
            <span className="mt-1 hidden font-sans text-[8px] uppercase tracking-[0.26em] text-primary min-[380px]:block sm:text-[9px] sm:tracking-[0.3em]">
              {siteConfig.descriptor}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-self-center gap-6 lg:flex xl:gap-8"
        >
          {siteConfig.navLinks.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={`group relative py-2 font-sans text-label-md uppercase tracking-[0.1em] transition-colors duration-200 ${
                  active
                    ? "font-semibold text-primary"
                    : "text-on-surface-variant hover:text-primary"
                }`}
                href={item.href}
                key={item.href}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-gradient-to-r from-primary to-lavender transition-opacity duration-200 ${
                    active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-1.5 sm:gap-2.5">
          <IconButton
            aria-label="Open jewellery search"
            className="hidden min-[360px]:inline-flex"
            onClick={() => {
              closeMenu();
              setSearchOpen(true);
            }}
          >
            <Icon className="size-[18px]" name="search" />
          </IconButton>

          <IconButton
            aria-label={
              isHydrated
                ? `Wishlist, ${wishlistCount} ${wishlistCount === 1 ? "item" : "items"}`
                : "Wishlist"
            }
            as={Link}
            href="/wishlist"
            onClick={closeMenu}
          >
            <Icon
              className="size-[18px]"
              name={isHydrated && wishlistCount > 0 ? "heartFilled" : "heart"}
            />
            {isHydrated && wishlistCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-primary to-lavender px-1 text-[10px] font-semibold leading-5 text-on-primary shadow-xs">
                {wishlistCount}
              </span>
            ) : null}
          </IconButton>

          <CartLink />

          <div className="hidden lg:block">
            {user ? (
              <details className="group relative">
                <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-full border border-outline-variant bg-surface-bright px-3 font-sans text-label-sm font-semibold text-on-surface transition hover:border-primary hover:text-primary [&::-webkit-details-marker]:hidden">
                  <span className="flex size-7 items-center justify-center rounded-full bg-primary-fixed font-display text-sm text-primary">
                    {user.name
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join("")
                      .toUpperCase()}
                  </span>
                  <span className="max-w-24 truncate">{user.name.split(" ")[0]}</span>
                  <Icon className="size-3.5" name="chevronDown" />
                </summary>
                <div className="absolute right-0 top-full z-[60] mt-2 w-52 rounded-2xl border border-outline-variant bg-surface-container-lowest p-2 shadow-drawer">
                  {[
                    { label: "Account overview", href: "/account" },
                    { label: "Orders", href: "/account?tab=orders" },
                    { label: "Addresses", href: "/account?tab=addresses" },
                    { label: "Wishlist", href: "/account?tab=wishlist" },
                  ].map((item) => (
                    <Link
                      className="block rounded-xl px-3 py-2.5 font-sans text-body-sm text-on-surface-variant hover:bg-primary-fixed/50 hover:text-primary"
                      href={item.href}
                      key={item.href}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <button
                    className="block w-full rounded-xl px-3 py-2.5 text-left font-sans text-body-sm font-semibold text-primary hover:bg-primary-fixed/50"
                    onClick={() => {
                      closeMenu();
                      logout();
                    }}
                    type="button"
                  >
                    Sign out
                  </button>
                </div>
              </details>
            ) : (
              <Link
                className="rounded-full border border-outline-variant bg-surface-bright px-4 py-2.5 font-sans text-label-sm font-semibold uppercase tracking-wide text-primary transition hover:border-primary hover:bg-primary-fixed/40"
                href="/login"
              >
                Sign In
              </Link>
            )}
          </div>

          <IconButton
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="lg:hidden"
            id="mobile-menu-toggle"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <Icon className="size-5" name={menuOpen ? "close" : "menu"} />
          </IconButton>
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className={`site-container absolute inset-x-0 top-full border-t border-outline-variant/40 bg-surface/95 py-3 shadow-drawer backdrop-blur-xl lg:hidden ${
          menuOpen ? "block" : "hidden"
        }`}
        id="mobile-navigation"
      >
        {siteConfig.navLinks.map((item) => (
          <Link
            aria-current={isNavActive(item.href) ? "page" : undefined}
            className="block border-b border-outline-variant/30 py-3.5 font-sans text-label-md font-medium uppercase tracking-[0.12em] text-on-surface-variant last:border-b-0 hover:text-primary"
            href={item.href}
            key={item.href}
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        ))}
        {user ? (
          <>
            <Link
              className="block border-b border-outline-variant/30 py-3.5 font-sans text-label-md font-semibold uppercase tracking-[0.12em] text-primary"
              href="/account"
              onClick={closeMenu}
            >
              {user.name} · Account
            </Link>
            {[
              { label: "Orders", href: "/account?tab=orders" },
              { label: "Addresses", href: "/account?tab=addresses" },
              { label: "Wishlist", href: "/account?tab=wishlist" },
            ].map((item) => (
              <Link
                className="block border-b border-outline-variant/30 py-3.5 pl-3 font-sans text-label-md font-medium uppercase tracking-[0.12em] text-on-surface-variant hover:text-primary"
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <button
              className="block w-full py-3.5 text-left font-sans text-label-md font-semibold uppercase tracking-[0.12em] text-primary hover:text-on-surface"
              onClick={() => {
                closeMenu();
                logout();
              }}
              type="button"
            >
              Sign out
            </button>
          </>
        ) : (
          <Link
            className="block w-full border-b border-outline-variant/30 py-3.5 text-left font-sans text-label-md font-semibold uppercase tracking-[0.12em] text-primary hover:text-on-surface"
            href="/login"
            onClick={closeMenu}
          >
            Sign in / Create account
          </Link>
        )}
        <button
        className="block w-full py-3.5 text-left font-sans text-label-md font-medium uppercase tracking-[0.12em] text-primary hover:text-on-surface"
        onClick={() => {
          closeMenu();
          setSearchOpen(true);
        }}
        type="button"
        >
        Search the collection
        </button>
      </nav>
    </header>
    <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
