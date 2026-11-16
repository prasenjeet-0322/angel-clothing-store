import { NextRequest, NextResponse } from "next/server";
import { createOrder } from "@/lib/data";
import { OrderFormData } from "@/types/database";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      customer_name,
      customer_phone,
      customer_address,
      customer_pincode,
      customer_size,
      customer_notes,
      product_id,
      product_name,
      product_slug,
      product_image,
      quantity,
      total_amount,
      deal_applied,
      payment_screenshot_url,
      transaction_id,
    } = body;

    if (!customer_name?.trim()) {
      return NextResponse.json({ error: "Customer name is required" }, { status: 400 });
    }
    if (!customer_phone?.trim()) {
      return NextResponse.json({ error: "Customer phone number is required" }, { status: 400 });
    }
    if (!customer_address?.trim()) {
      return NextResponse.json({ error: "Customer delivery address is required" }, { status: 400 });
    }
    if (!product_name?.trim()) {
      return NextResponse.json({ error: "Product name is required" }, { status: 400 });
    }
    if (!total_amount || Number(total_amount) <= 0) {
      return NextResponse.json({ error: "Valid total amount is required" }, { status: 400 });
    }
    if (!payment_screenshot_url?.trim()) {
      return NextResponse.json(
        { error: "Payment screenshot proof is required before placing your order." },
        { status: 400 }
      );
    }

    const orderPayload: OrderFormData = {
      customer_name: customer_name.trim(),
      customer_phone: customer_phone.trim(),
      customer_address: customer_address.trim(),
      customer_pincode: customer_pincode?.trim() || "",
      customer_size: customer_size?.trim() || "All sizes available",
      customer_notes: customer_notes?.trim() || "",
      product_id: product_id || `prod_${Date.now()}`,
      product_name: product_name.trim(),
      product_slug: product_slug || "",
      product_image: product_image || "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.27.jpeg",
      quantity: Number(quantity) || 1,
      total_amount: Number(total_amount),
      deal_applied: deal_applied || undefined,
      payment_method: "UPI_QR",
      payment_screenshot_url: payment_screenshot_url.trim(),
      transaction_id: transaction_id?.trim() || "",
      status: "pending_verification",
    };

    const newOrder = await createOrder(orderPayload);

    return NextResponse.json({
      success: true,
      order: newOrder,
      message: "Order placed successfully! Pending payment verification.",
    });
  } catch (error: any) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to place order" },
      { status: 500 }
    );
  }
}

