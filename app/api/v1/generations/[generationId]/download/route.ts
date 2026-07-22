import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth/user";
import { container } from "@/lib/container";
import { HeyGenProviderError } from "@/lib/providers/heygen-video-provider";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type Context = { params: Promise<{ generationId: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { generationId } = await params;
  try {
    const job = await container.videoGeneration.findJob(user.id, generationId);
    if (!job?.outputUrl) return NextResponse.json({ error: job?.failureReason ?? "Video output is not ready yet." }, { status: 404 });

    const outputUrl = new URL(job.outputUrl);
    if (outputUrl.protocol !== "https:") return NextResponse.json({ error: "The provider returned an invalid download URL." }, { status: 502 });
    const upstream = await fetch(outputUrl, { signal: AbortSignal.timeout(120_000), redirect: "follow", cache: "no-store" });
    if (!upstream.ok || !upstream.body) return NextResponse.json({ error: "The provider video link has expired. Refresh the generation status and try again." }, { status: 502 });

    return new NextResponse(upstream.body, {
      headers: {
        "Content-Type": upstream.headers.get("content-type") ?? "video/mp4",
        "Content-Disposition": `attachment; filename="genv-${generationId.slice(0, 8)}.mp4"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (error instanceof HeyGenProviderError) return NextResponse.json({ error: error.message }, { status: error.statusCode });
    return NextResponse.json({ error: "Unable to download this video from HeyGen." }, { status: 502 });
  }
}
