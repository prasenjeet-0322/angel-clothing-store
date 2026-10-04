import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const adminToken = request.cookies.get("__sanvi_admin_token")?.value;

  const isAdminRoute = pathname.startsWith("/admin");
  const isLoginPage = pathname === "/admin/login";

  // If requesting any admin route (except login) without an active admin token, redirect to login
  if (isAdminRoute && !isLoginPage && !adminToken) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    const redirectRes = NextResponse.redirect(url);
    // Clear old legacy persistent cookie
    redirectRes.cookies.delete("__session");
    redirectRes.cookies.delete("__sanvi_admin_token");
    return redirectRes;
  }

  const response = NextResponse.next();
  // Ensure legacy persistent cookie is wiped
  if (request.cookies.has("__session")) {
    response.cookies.delete("__session");
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
