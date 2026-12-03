import { Suspense } from "react";
import { AuthPage } from "@/components/auth/AuthPage";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "Create Account",
  "Create a Rupayon Jewellery account to manage your profile and orders.",
  { noIndex: true },
);

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <section className="site-container min-h-[55vh] py-16" role="status">
          Loading account registration…
        </section>
      }
    >
      <AuthPage mode="signup" />
    </Suspense>
  );
}
