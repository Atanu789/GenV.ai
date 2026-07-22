import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/container";
import { getAuthenticatedUser } from "@/lib/auth/user";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ generationId: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { generationId } = await params;
  const job = await container.videoGeneration.findJob(user.id, generationId);
  if (!job) return NextResponse.json({ error: "Generation job not found" }, { status: 404 });
  return NextResponse.json({ data: job });
}
