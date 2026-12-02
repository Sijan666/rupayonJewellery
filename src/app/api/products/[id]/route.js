import { fetchJewelleryProductById } from "@/lib/dummyjson";

export async function GET(_request, { params }) {
  const { id } = await params;
  try {
    const product = await fetchJewelleryProductById(id);
    if (!product) {
      return Response.json({ error: "Product not found." }, { status: 404 });
    }
    return Response.json({ product });
  } catch (error) {
    console.error("Could not fetch the requested DummyJSON product.", error);
    return Response.json(
      { error: "The product is temporarily unavailable." },
      { status: 502 },
    );
  }
}
