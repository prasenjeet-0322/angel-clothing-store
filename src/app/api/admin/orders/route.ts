import { NextRequest, NextResponse } from "next/server";
import { getOrders } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const orders = await getOrders();
    return NextResponse.json(orders);
  } catch (error: any) {
    console.error("Admin fetch orders error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

