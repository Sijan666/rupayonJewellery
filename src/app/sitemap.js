import { siteConfig } from "@/constants/site";
import { fetchJewelleryProducts } from "@/lib/dummyjson";

/**
 * Generates dynamic sitemap for search engines
 * @returns {import('next').MetadataRoute.Sitemap}
 */
export default async function sitemap() {
  let products = [];
  try {
    products = await fetchJewelleryProducts();
  } catch (error) {
    console.error("Could not load jewellery products for the sitemap.", error);
  }
  const routes = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/track-order",
    ...products.map((product) => `/products/${product.slug}`),
  ];

  return routes.map((route) => ({
    url: new URL(route, `${siteConfig.url}/`).toString(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : route === "/shop" ? 0.9 : 0.8,
  }));
}
