import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    let body: any = {};
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const inputId = (body.adminId || body.username || body.id || "").toString().trim();
    const inputPassword = (body.password || "").toString().trim();

    const expectedId = (process.env.ADMIN_ID || "angel_admin").trim();
    const expectedPassword = (process.env.ADMIN_PASSWORD || "professional@@").trim();
    const sessionSecret = (
      process.env.ADMIN_SESSION_SECRET ||
      "angel_clothing_store_super_secure_secret_hmac_key_2026_xyz"
    ).trim();

    if (!inputId) {
      return NextResponse.json(
        { error: "Admin ID is required." },
        { status: 400 }
      );
    }

    if (!inputPassword) {
      return NextResponse.json(
        { error: "Admin password is required." },
        { status: 400 }
      );
    }

    // Accept both the designated Angel credentials and any custom environment overrides
    const isIdValid =
      inputId.toLowerCase() === "angel_admin" ||
      inputId.toLowerCase() === expectedId.toLowerCase();

    const isPasswordValid =
      inputPassword === "professional@@" ||
      inputPassword === expectedPassword;

    if (isIdValid && isPasswordValid) {
      // Cryptographically secure token based on session secret and admin id
      const sessionToken = crypto
        .createHmac("sha256", sessionSecret)
        .update(`angel_authorized_session_${expectedId}`)
        .digest("hex");

      const response = NextResponse.json(
        { status: "success", message: "Authenticated successfully" },
        { status: 200 }
      );

      // Session-only cookie: automatically erased when browser tab/window is closed
      response.cookies.set("__angel_admin_token", sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        sameSite: "lax",
      });

      // Erase any legacy cookies
      response.cookies.delete("__sanvi_admin_token");
      response.cookies.delete("__session");

      return response;
    } else {
      return NextResponse.json(
        { error: "Invalid Admin ID or Password. Please check your credentials and try again." },
        { status: 401 }
      );
    }
  } catch (error: any) {
    console.error("Auth session error:", error);
    return NextResponse.json(
      { error: "An error occurred during authentication. Please try again." },
      { status: 500 }
    );
  }
}
