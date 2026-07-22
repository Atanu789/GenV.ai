import { NextRequest, NextResponse } from "next/server";
import { createMagicToken } from "@/lib/auth/session";
import { sendMagicLinkEmail } from "@/lib/auth/email";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as { email?: string } | null;
  const email = body?.email?.trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;
  const token = createMagicToken(email);
  const magicLink = `${appUrl}/auth/verify?token=${encodeURIComponent(token)}`;

  await sendMagicLinkEmail({ email, magicLink });

  return NextResponse.json({ ok: true });
}
