import { NextRequest, NextResponse } from "next/server";
import { toggleProductActive } from "@/lib/data";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const { is_active } = await request.json();
    await toggleProductActive(id, is_active);
    return NextResponse.json({ success: true, is_active });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
