import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth/user";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ generationId: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { generationId } = await params;
  const video = await readFile(path.join(process.cwd(), "public", "sample-output.mp4"));

  return new NextResponse(video, {
    headers: {
      "Content-Type": "video/mp4",
      "Content-Disposition": `attachment; filename="genv-${generationId.slice(0, 8)}.mp4"`,
      "Cache-Control": "no-store",
    },
  });
}
