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

    const { password } = body;
    const expectedPassword = process.env.ADMIN_PASSWORD || "sanvistore550";

    if (!password) {
      return NextResponse.json(
        { error: "Password is required." },
        { status: 400 }
      );
    }

    // Verify Password
    if (password.trim() === expectedPassword.trim()) {
      // Cryptographically secure token based on master password
      const sessionToken = crypto
        .createHmac("sha256", expectedPassword.trim())
        .update("sanvi_authorized_session_v2")
        .digest("hex");

      const response = NextResponse.json(
        { status: "success", message: "Authenticated successfully" },
        { status: 200 }
      );

      // Session-only cookie: automatically erased when browser tab/window is closed
      response.cookies.set("__sanvi_admin_token", sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        sameSite: "lax",
      });

      // Erase any legacy 7-day persistent cookie
      response.cookies.delete("__session");

      return response;
    } else {
      return NextResponse.json(
        { error: "Incorrect admin password. Please try again." },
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
