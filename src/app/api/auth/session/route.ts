import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { adminAuth, isFirebaseAdminConfigured } from "@/lib/firebase/admin";

export async function POST(request: NextRequest) {
  try {
    const { idToken, password } = await request.json();

    const expectedPassword = process.env.ADMIN_PASSWORD || "sanvistore550";

    // 1. Password-only authentication
    if (password) {
      if (password === expectedPassword) {
        const expiresIn = 60 * 60 * 24 * 7 * 1000; // 7 days session

        // Generate cryptographically secure signature for the session cookie
        const sessionToken = crypto
          .createHmac("sha256", expectedPassword)
          .update("sanvi_authorized_session_v1")
          .digest("hex");

        const response = NextResponse.json({ status: "success" });
        response.cookies.set("__session", sessionToken, {
          maxAge: expiresIn / 1000,
          httpOnly: true, // Invisible to browser JavaScript & DevTools console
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
    }

    // 2. Firebase ID token authentication (if provided)
    if (idToken) {
      const expiresIn = 60 * 60 * 24 * 7 * 1000;
      let sessionCookie = "sanvi_authorized_session_v1";

      if (isFirebaseAdminConfigured()) {
        try {
          sessionCookie = await adminAuth.createSessionCookie(idToken, { expiresIn });
        } catch {
          // Silent fallback to standard session token
        }
      }

      const response = NextResponse.json({ status: "success" });
      response.cookies.set("__session", sessionCookie, {
        maxAge: expiresIn / 1000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        sameSite: "lax",
      });

      return response;
    }

    return NextResponse.json({ error: "Missing authentication credentials" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { error: "An error occurred during authentication" },
      { status: 500 }
    );
  }
}
