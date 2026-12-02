import { siteConfig } from "@/constants/site";
import { products } from "@/constants/shop";

/**
 * Generates dynamic sitemap for search engines
 * @returns {import('next').MetadataRoute.Sitemap}
 */
export default function sitemap() {
  const routes = [
    "",
    "/shop",
    "/gift-guide",
    ...products.map((product) => `/products/${product.slug}`),
  ];

  return routes.map((route) => ({
    url: new URL(route, `${siteConfig.url}/`).toString(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : route === "/shop" ? 0.9 : 0.8,
  }));
}
