import { NextRequest, NextResponse } from "next/server";
import { adminAuth, isFirebaseAdminConfigured } from "@/lib/firebase/admin";

export async function POST(request: NextRequest) {
  try {
    const { idToken, password } = await request.json();

    const expectedPassword = process.env.ADMIN_PASSWORD || "sanvistore550";

    // 1. Password-only authentication
    if (password) {
      if (password === expectedPassword) {
        const expiresIn = 60 * 60 * 24 * 7 * 1000; // 7 days session
        const sessionCookie = "sanvi_admin_authenticated";

        const response = NextResponse.json({ status: "success" });
        response.cookies.set("__session", sessionCookie, {
          maxAge: expiresIn / 1000,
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
    }

    // 2. Firebase ID token authentication (if provided)
    if (idToken) {
      const expiresIn = 60 * 60 * 24 * 7 * 1000;
      let sessionCookie = "sanvi_admin_authenticated";

      if (isFirebaseAdminConfigured()) {
        try {
          sessionCookie = await adminAuth.createSessionCookie(idToken, { expiresIn });
        } catch (err: any) {
          console.error("Firebase session cookie error:", err);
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

    return NextResponse.json({ error: "Missing password or token" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
