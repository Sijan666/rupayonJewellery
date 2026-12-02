export const siteConfig = {
  name: "Rupayon Jewellery",
  descriptor: "Artisan Boutique",
  description:
    "Discover feminine, artisan-inspired jewellery in dreamy pastels, luminous pearls, and joyful colour—crafted for everyday glow, festive moments, and gifting across Bangladesh.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://rupayonjewellery.vercel.app",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801711000000",
  supportPhone: "+880 1711-000000",
  supportEmail: "concierge@rupayonjewellery.com",
  studioAddress: "House 24, Road 11, Banani, Dhaka 1213, Bangladesh",
  businessHours: "Daily, 10:00 AM – 8:00 PM BST",
  socialLinks: {
    instagram: "https://instagram.com/rupayonjewellery",
    facebook: "https://facebook.com/rupayonjewellery",
  },
  socialImage: "/images/hero-editorial.jpg",
  freeDeliveryThreshold: 3000,
  deliveryCharges: {
    insideDhaka: 70,
    outsideDhaka: 130,
  },
  deliveryEtas: {
    insideDhaka: "24–48 hours",
    outsideDhaka: "3–5 business days",
  },
  promoCodes: {
    RUPAYON10: { type: "percent", value: 10, minSubtotal: 0, label: "10% off" },
    WELCOME200: { type: "fixed", value: 200, minSubtotal: 2500, label: "৳200 off orders above ৳2,500" },
  },
  guarantees: [
    "6-Month Anti-Tarnish Plating Warranty",
    "7-Day Easy Exchange",
    "Signature Velvet Gift Box",
    "Nationwide Cash on Delivery",
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Collections", href: "/collections" },
    { label: "Gift Guide", href: "/gift-guide" },
    { label: "Orders", href: "/orders" },
  ],
};

export function createPageMetadata(title, description, { noIndex = false } = {}) {
  return {
    title,
    description,
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      siteName: siteConfig.name,
      locale: "en_BD",
      type: "website",
      images: [siteConfig.socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [siteConfig.socialImage],
    },
  };
}
