import { NextRequest, NextResponse } from "next/server";
import { setSessionCookie, verifyMagicToken } from "@/lib/auth/session";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const token = requestUrl.searchParams.get("token");
  const payload = token ? verifyMagicToken(token) : null;

  if (!payload) {
    return NextResponse.redirect(new URL("/login?error=invalid-link", requestUrl.origin));
  }

  await setSessionCookie(payload.email);
  return NextResponse.redirect(new URL("/dashboard", requestUrl.origin));
}
