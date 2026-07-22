import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/container";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ generationId: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const { generationId } = await params;
  const job = await container.videoGeneration.findJob(generationId);
  if (!job) return NextResponse.json({ error: "Generation job not found" }, { status: 404 });
  return NextResponse.json({ data: job });
}
