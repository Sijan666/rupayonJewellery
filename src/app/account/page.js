import { Suspense } from "react";
import { AccountDashboard } from "@/components/auth/AccountDashboard";
import { createPageMetadata } from "@/constants/site";

export const metadata = createPageMetadata(
  "Your Account",
  "Manage your Rupayon Jewellery profile, saved addresses, wishlist, and orders.",
  { noIndex: true },
);

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <section className="site-container min-h-[55vh] py-16" role="status">
          Loading your account…
        </section>
      }
    >
      <AccountDashboard />
    </Suspense>
  );
}
