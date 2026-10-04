import { NextRequest, NextResponse } from "next/server";
import { getProducts, saveProduct } from "@/lib/data";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("categoryId") || undefined;
    const searchQuery = searchParams.get("searchQuery") || undefined;
    const sort = (searchParams.get("sort") as any) || "newest";

    const products = await getProducts({
      categoryId,
      searchQuery,
      sort,
      activeOnly: false, // In admin, show all products (both active and hidden)
    });

    return NextResponse.json(products);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const product = await saveProduct(body);
    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
