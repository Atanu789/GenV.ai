import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/container";
import { currentUser } from "@/lib/data";
import { projectInputSchema } from "@/lib/domain/schemas";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ projectId: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const { projectId } = await params;
  const project = await container.projects.findById(projectId, currentUser.id);
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
  return NextResponse.json({ data: project });
}

export async function PATCH(request: NextRequest, { params }: Context) {
  const { projectId } = await params;
  const body = await request.json().catch(() => null);
  const parsed = projectInputSchema.partial().safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid project payload", issues: parsed.error.issues }, { status: 400 });
  const project = await container.projects.update(projectId, currentUser.id, parsed.data);
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
  return NextResponse.json({ data: project });
}
