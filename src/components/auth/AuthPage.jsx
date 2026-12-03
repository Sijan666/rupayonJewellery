"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName } from "@/components/ui/FormField";
import { Icon } from "@/components/ui/Icon";

function getSafeRedirect(value) {
  if (typeof value !== "string") {
    return "/account";
  }
  try {
    const target = new URL(value, "https://rupayon.local");
    if (
      target.origin !== "https://rupayon.local" ||
      target.pathname === "/login" ||
      target.pathname === "/signup"
    ) {
      return "/account";
    }
    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return "/account";
  }
}

export function AuthPage({ mode }) {
  const isRegister = mode === "signup";
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isHydrated, login, register } = useAuth();
  const redirectTo = getSafeRedirect(searchParams.get("redirect"));
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!isHydrated) {
      setError("Please wait while your account data loads.");
      return;
    }
    setIsSubmitting(true);
    try {
      if (isRegister) {
        await register(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
      router.replace(redirectTo);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : `We could not ${isRegister ? "create your account" : "sign you in"}. Please try again.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isHydrated) {
    return (
      <section
        aria-live="polite"
        className="site-container flex min-h-[55vh] items-center justify-center py-12"
        role="status"
      >
        Loading your account…
      </section>
    );
  }

  if (user) {
    return (
      <section className="site-container flex min-h-[55vh] items-center justify-center py-12">
        <div className="w-full max-w-lg rounded-3xl border border-outline-variant/70 bg-surface-container-lowest p-6 text-center shadow-peony-sm sm:p-9">
          <Badge variant="lavender">Rupayon Account</Badge>
          <h1 className="mt-3 font-display text-headline-lg font-semibold text-on-surface">
            You’re already signed in
          </h1>
          <p className="mt-2 font-sans text-body-sm text-on-surface-variant">
            Continue where you left off.
          </p>
          <Button as={Link} className="mt-5" href={redirectTo}>
            Continue
            <Icon className="size-4" name="arrowRight" />
          </Button>
        </div>
      </section>
    );
  }

  const alternatePath = isRegister ? "/login" : "/signup";
  const alternateLabel = isRegister ? "Sign in" : "Create an account";

  return (
    <section className="site-container flex min-h-[65vh] items-center justify-center py-10 sm:py-14">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-outline-variant/70 bg-surface-container-lowest shadow-peony-md lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <aside className="flex flex-col justify-between bg-gradient-to-br from-primary-fixed/80 via-surface-container-low to-lavender-light/80 p-6 sm:p-9 lg:p-10">
          <div>
            <Badge variant="lavender">Rupayon Jewellery</Badge>
            <h1 className="mt-5 font-display text-headline-lg font-semibold text-on-surface sm:text-display-md">
              {isRegister ? "A lovely place to keep it all." : "Welcome back to Rupayon."}
            </h1>
            <p className="mt-3 max-w-md font-sans text-body-md leading-relaxed text-on-surface-variant">
              {isRegister
                ? "Create an account to save your profile, delivery addresses, favourite pieces, and order history."
                : "Sign in to pick up where you left off and keep your orders and favourite pieces close."}
            </p>
          </div>
          <p className="mt-8 font-sans text-label-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Thoughtfully selected · Beautifully remembered
          </p>
        </aside>

        <div className="min-w-0 p-5 sm:p-9 lg:p-10">
          <div className="mb-6">
            <p className="font-sans text-label-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {isRegister ? "Join the collection" : "Your account"}
            </p>
            <h2 className="mt-1 font-display text-headline-md font-semibold text-on-surface">
              {isRegister ? "Create account" : "Sign in"}
            </h2>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {isRegister ? (
              <>
                <FormField htmlFor="auth-name" label="Full name">
                  <input
                    autoComplete="name"
                    className={inputClassName}
                    id="auth-name"
                    maxLength={100}
                    minLength={2}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, name: event.target.value }))
                    }
                    required
                    value={form.name}
                  />
                </FormField>
                <FormField htmlFor="auth-phone" label="Phone number">
                  <input
                    autoComplete="tel"
                    className={inputClassName}
                    id="auth-phone"
                    onChange={(event) =>
                      setForm((current) => ({ ...current, phone: event.target.value }))
                    }
                    required
                    type="tel"
                    value={form.phone}
                  />
                </FormField>
              </>
            ) : null}
            <FormField htmlFor="auth-email" label="Email address">
              <input
                autoComplete="email"
                className={inputClassName}
                id="auth-email"
                maxLength={254}
                onChange={(event) =>
                  setForm((current) => ({ ...current, email: event.target.value }))
                }
                required
                type="email"
                value={form.email}
              />
            </FormField>
            <FormField htmlFor="auth-password" label="Password">
              <input
                autoComplete={isRegister ? "new-password" : "current-password"}
                className={inputClassName}
                id="auth-password"
                maxLength={128}
                minLength={isRegister ? 8 : undefined}
                onChange={(event) =>
                  setForm((current) => ({ ...current, password: event.target.value }))
                }
                required
                type="password"
                value={form.password}
              />
              {isRegister ? (
                <p className="mt-1.5 font-sans text-label-sm text-on-surface-variant">
                  Use at least 8 characters.
                </p>
              ) : null}
            </FormField>

            {error ? (
              <p
                aria-live="assertive"
                className="rounded-xl border border-error/30 bg-error/10 px-4 py-3 font-sans text-body-sm text-error"
                role="alert"
              >
                {error}
              </p>
            ) : null}

            <Button
              className="w-full"
              disabled={!isHydrated || isSubmitting}
              size="lg"
              type="submit"
            >
              <span>
                {isSubmitting
                  ? "Please wait…"
                  : isRegister
                    ? "Create Account"
                    : "Sign In"}
              </span>
              <Icon className="size-4" name="arrowRight" />
            </Button>
          </form>

          <p className="mt-5 text-center font-sans text-body-sm text-on-surface-variant">
            {isRegister ? "Already have an account?" : "New to Rupayon?"}{" "}
            <Link
              className="font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              href={`${alternatePath}?redirect=${encodeURIComponent(redirectTo)}`}
            >
              {alternateLabel}
            </Link>
          </p>
          <p className="mt-4 text-center font-sans text-label-sm leading-relaxed text-on-surface-variant">
            Your account is stored in this browser for this storefront preview.
          </p>
        </div>
      </div>
    </section>
  );
}
