import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ status: "success", message: "Logged out successfully" });
  response.cookies.delete("__angel_admin_token");
  response.cookies.delete("__sanvi_admin_token");
  response.cookies.delete("__session");
  return response;
}
