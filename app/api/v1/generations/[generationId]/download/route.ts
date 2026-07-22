import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/container";
import { getAuthenticatedUser } from "@/lib/auth/user";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ generationId: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { generationId } = await params;
  const job = await container.videoGeneration.findJob(generationId);
  if (!job?.outputUrl) return NextResponse.json({ error: "Video output is not ready yet." }, { status: 404 });

  const relativeOutput = job.outputUrl.replace(/^\/+/, "");
  const video = await readFile(path.join(process.cwd(), "public", relativeOutput));

  return new NextResponse(video, {
    headers: {
      "Content-Type": "video/mp4",
      "Content-Disposition": `attachment; filename="genv-${generationId.slice(0, 8)}.mp4"`,
      "Cache-Control": "no-store",
    },
  });
}
