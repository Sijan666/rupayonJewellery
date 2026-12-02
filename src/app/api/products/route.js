import { fetchJewelleryProducts } from "@/lib/dummyjson";

export async function GET() {
  try {
    const products = await fetchJewelleryProducts();
    return Response.json(
      { products },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch (error) {
    console.error("Could not fetch jewellery from DummyJSON.", error);
    return Response.json(
      { error: "Jewellery catalogue is temporarily unavailable." },
      { status: 502 },
    );
  }
}
