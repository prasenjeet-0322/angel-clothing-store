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
      // 2-hour session lifetime (requires re-login after closing browser or after 2 hours)
      const expiresInSeconds = 60 * 60 * 2;

      // Generate cryptographically secure signature for the session cookie
      const sessionToken = crypto
        .createHmac("sha256", expectedPassword.trim())
        .update("sanvi_authorized_session_v1")
        .digest("hex");

      const response = NextResponse.json(
        { status: "success", message: "Authenticated successfully" },
        { status: 200 }
      );

      response.cookies.set("__session", sessionToken, {
        maxAge: expiresInSeconds,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        sameSite: "lax",
      });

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
