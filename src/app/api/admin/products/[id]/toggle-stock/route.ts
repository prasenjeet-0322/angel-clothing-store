import { NextRequest, NextResponse } from "next/server";
import { toggleProductStock } from "@/lib/data";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const { in_stock } = await request.json();
    await toggleProductStock(id, in_stock);
    return NextResponse.json({ success: true, in_stock });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
