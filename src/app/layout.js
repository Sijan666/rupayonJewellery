import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { WishlistProvider } from "@/components/shop/WishlistProvider";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { BrandLoader } from "@/components/ui/BrandLoader";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { siteConfig } from "@/constants/site";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

/** @type {import('next').Metadata} */
export const metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_BD",
    type: "website",
    images: [
      {
        url: siteConfig.socialImage,
        width: 1200,
        height: 1600,
        alt: "Rupayon Jewellery Peony & Lavender Edit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.socialImage],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full`}
    >
      <body className="min-h-full bg-surface font-sans text-on-surface antialiased">
        <SmoothScrollProvider>
          <BrandLoader />
          <a
            href="#main-content"
            className="sr-only z-60 rounded bg-surface-bright px-4 py-2 text-on-surface focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <ToastProvider>
            <AuthProvider>
              <WishlistProvider>
                <CartProvider>
                  <ScrollProgress />
                  <Header />
                  <main id="main-content" className="pt-20 sm:pt-27">
                    {children}
                  </main>
                  <Footer />
                  <CartDrawer />
                  <BackToTopButton />
                </CartProvider>
              </WishlistProvider>
            </AuthProvider>
          </ToastProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}