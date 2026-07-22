import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/container";
import { getAuthenticatedUser } from "@/lib/auth/user";
import { IncompleteConfigurationError, InvalidScriptError, ProjectNotFoundError } from "@/lib/services/video-generation-service";
import { generateVideoSchema } from "@/lib/domain/schemas";
import { logError, logInfo } from "@/lib/observability/logger";
import { rateLimiter, requestClientKey } from "@/lib/security/rate-limit";
import { HeyGenProviderError } from "@/lib/providers/heygen-video-provider";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const limit = rateLimiter.consume(`generation:${requestClientKey(request.headers)}`, 10, 60_000);
  if (!limit.allowed) return NextResponse.json({ error: "Too many generation requests. Try again shortly." }, { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } });
  const body = await request.json().catch(() => null);
  const parsed = generateVideoSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid generation payload" }, { status: 400 });

  try {
    const job = await container.videoGeneration.enqueue(user.id, parsed.data.projectId);
    logInfo("generation.enqueued", { projectId: parsed.data.projectId, jobId: job.id, userId: user.id });
    return NextResponse.json({ data: job }, { status: 202 });
  } catch (error) {
    if (error instanceof ProjectNotFoundError) return NextResponse.json({ error: error.message }, { status: 404 });
    if (error instanceof InvalidScriptError) return NextResponse.json({ error: error.message }, { status: 422 });
    if (error instanceof IncompleteConfigurationError) return NextResponse.json({ error: error.message }, { status: 422 });
    if (error instanceof HeyGenProviderError) return NextResponse.json({ error: error.message }, { status: error.statusCode });
    logError("generation.enqueue_failed", { projectId: parsed.data.projectId, userId: user.id });
    throw error;
  }
}
