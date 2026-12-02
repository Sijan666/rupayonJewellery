const DUMMYJSON_BASE_URL = "https://dummyjson.com/products";
const PRODUCT_CATEGORIES = ["womens-jewellery", "womens-watches"];
const USD_TO_BDT_RATE = 110;
const FALLBACK_IMAGE = "/images/hero-editorial.jpg";

function toSafeNumber(value, fallback = 0) {
  if (value == null || value === "") {
    return fallback;
  }
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function normalizeReview(review) {
  return {
    rating: toSafeNumber(review?.rating),
    comment: typeof review?.comment === "string" ? review.comment : "",
    date: typeof review?.date === "string" ? review.date : "",
    reviewerName:
      typeof review?.reviewerName === "string" ? review.reviewerName : "Customer",
  };
}

export function mapDummyJsonProduct(item) {
  const id = toSafeNumber(item?.id);
  const sourcePrice = toSafeNumber(item?.price);
  const discountPercentage = Math.min(
    99.99,
    Math.max(0, toSafeNumber(item?.discountPercentage)),
  );
  const price = Math.round(sourcePrice * USD_TO_BDT_RATE);
  const compareAtPrice =
    discountPercentage > 0
      ? Math.round(price / (1 - discountPercentage / 100))
      : null;
  const images = Array.isArray(item?.images)
    ? item.images.filter((image) => typeof image === "string" && image.length > 0)
    : [];
  const image =
    (typeof item?.thumbnail === "string" && item.thumbnail) ||
    images[0] ||
    FALLBACK_IMAGE;
  const category = PRODUCT_CATEGORIES.includes(item?.category)
    ? item.category
    : PRODUCT_CATEGORIES[0];
  const dimensions = item?.dimensions || {};
  const dimensionValues = [dimensions?.width, dimensions?.height, dimensions?.depth]
    .filter((value) => value != null && Number.isFinite(Number(value)));

  return {
    id: String(id),
    slug: String(id),
    title: typeof item?.title === "string" ? item.title : "Jewellery",
    description:
      typeof item?.description === "string" ? item.description : "",
    category,
    categoryLabel: category === "womens-watches" ? "Women's Watches" : "Jewellery",
    price,
    sourcePrice,
    compareAtPrice,
    discountPercentage,
    rating: toSafeNumber(item?.rating),
    stock: Math.max(0, Math.floor(toSafeNumber(item?.stock))),
    brand: typeof item?.brand === "string" ? item.brand : "",
    sku: typeof item?.sku === "string" ? item.sku : "",
    weight: toSafeNumber(item?.weight),
    dimensions: {
      width: dimensions?.width == null ? null : toSafeNumber(dimensions.width),
      height: dimensions?.height == null ? null : toSafeNumber(dimensions.height),
      depth: dimensions?.depth == null ? null : toSafeNumber(dimensions.depth),
    },
    warrantyInformation:
      typeof item?.warrantyInformation === "string"
        ? item.warrantyInformation
        : "Not specified",
    shippingInformation:
      typeof item?.shippingInformation === "string"
        ? item.shippingInformation
        : "Shipping information unavailable",
    availabilityStatus:
      typeof item?.availabilityStatus === "string"
        ? item.availabilityStatus
        : toSafeNumber(item?.stock) > 0
          ? "In Stock"
          : "Out of Stock",
    reviews: Array.isArray(item?.reviews)
      ? item.reviews.map(normalizeReview)
      : [],
    returnPolicy:
      typeof item?.returnPolicy === "string"
        ? item.returnPolicy
        : "Return information unavailable",
    image,
    gallery: images.length > 0 ? images : [image],
    details: Array.isArray(item?.tags)
      ? item.tags.filter((tag) => typeof tag === "string").join(" · ")
      : typeof item?.brand === "string"
        ? item.brand
        : "Jewellery",
    label:
      discountPercentage > 0
        ? `${Math.round(discountPercentage)}% off`
        : toSafeNumber(item?.stock) <= 5
          ? "Low Stock"
          : "",
    featured: toSafeNumber(item?.rating) >= 4,
    occasion: "Everyday",
    finishes: [],
    specs: {
      brand: typeof item?.brand === "string" ? item.brand : "Not specified",
      sku: typeof item?.sku === "string" ? item.sku : "Not specified",
      weight: item?.weight != null ? `${item.weight} g` : "Not specified",
      dimensions:
        dimensionValues.length > 0
          ? dimensionValues.join(" × ")
          : "Not specified",
      warrantyInformation:
        typeof item?.warrantyInformation === "string"
          ? item.warrantyInformation
          : "Not specified",
      shippingInformation:
        typeof item?.shippingInformation === "string"
          ? item.shippingInformation
          : "Not specified",
      returnPolicy:
        typeof item?.returnPolicy === "string"
          ? item.returnPolicy
          : "Not specified",
    },
  };
}

async function fetchCategory(category) {
  const response = await fetch(
    `${DUMMYJSON_BASE_URL}/category/${category}?limit=100`,
    { next: { revalidate: 3600 } },
  );

  if (!response.ok) {
    throw new Error(
      `DummyJSON ${category} request failed with status ${response.status}.`,
    );
  }

  const data = await response.json();
  return Array.isArray(data?.products) ? data.products : [];
}

export async function fetchJewelleryProducts() {
  const products = await Promise.all(PRODUCT_CATEGORIES.map(fetchCategory));
  return products
    .flat()
    .filter((product) => PRODUCT_CATEGORIES.includes(product?.category))
    .map(mapDummyJsonProduct);
}

export async function fetchJewelleryProductById(id) {
  const response = await fetch(
    `${DUMMYJSON_BASE_URL}/${encodeURIComponent(id)}`,
    { next: { revalidate: 3600 } },
  );

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`DummyJSON product request failed with status ${response.status}.`);
  }

  const product = await response.json();
  if (!PRODUCT_CATEGORIES.includes(product?.category)) {
    return null;
  }

  return mapDummyJsonProduct(product);
}
