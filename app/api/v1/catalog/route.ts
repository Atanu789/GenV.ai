import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth/user";
import { container } from "@/lib/container";
import { HeyGenProviderError } from "@/lib/providers/heygen-video-provider";

export const dynamic = "force-dynamic";

/** Returns only safe, selectable provider metadata. API keys remain server-side. */
export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    return NextResponse.json({ data: await container.heygen.getCatalog() });
  } catch (error) {
    if (error instanceof HeyGenProviderError) return NextResponse.json({ error: error.message }, { status: error.statusCode });
    return NextResponse.json({ error: "Could not load the HeyGen avatar and voice catalog." }, { status: 502 });
  }
}
