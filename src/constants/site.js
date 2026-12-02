export const siteConfig = {
  name: "Rupayon Jewellery",
  descriptor: "Jewellery & Watches",
  description:
    "Explore a considered edit of jewellery and watches sourced from the DummyJSON product catalogue.",
  url: "https://rupayonjewellery.vercel.app",
  whatsappNumber: "8801828871277",
  supportEmail: "majharulislamsijan.dev@gmail.com",
  socialImage: "/images/hero-editorial.jpg",
  freeDeliveryThreshold: 3000,
  deliveryCharges: {
    insideDhaka: 70,
    outsideDhaka: 130,
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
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
