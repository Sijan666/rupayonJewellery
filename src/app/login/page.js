import { Suspense } from "react";
import { AuthPage } from "@/components/auth/AuthPage";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "Sign In",
  "Sign in to your Rupayon Jewellery account.",
  { noIndex: true },
);

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <section className="site-container min-h-[55vh] py-16" role="status">
          Loading sign in…
        </section>
      }
    >
      <AuthPage mode="login" />
    </Suspense>
  );
}
