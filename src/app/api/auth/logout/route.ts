import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ status: "success" });
  response.cookies.delete("__sanvi_admin_token");
  response.cookies.delete("__session");
  return response;
}
