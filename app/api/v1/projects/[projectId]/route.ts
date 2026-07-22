import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/container";
import { getAuthenticatedUser } from "@/lib/auth/user";
import { projectInputSchema } from "@/lib/domain/schemas";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ projectId: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { projectId } = await params;
  const project = await container.projects.findById(projectId, user.id);
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
  return NextResponse.json({ data: project });
}

export async function PATCH(request: NextRequest, { params }: Context) {
  const user = await getAuthenticatedUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { projectId } = await params;
  const body = await request.json().catch(() => null);
  const parsed = projectInputSchema.partial().safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid project payload", issues: parsed.error.issues }, { status: 400 });
  const fullProject = projectInputSchema.safeParse(body);
  const project = fullProject.success
    ? await container.projects.upsert(projectId, user.id, fullProject.data)
    : await container.projects.update(projectId, user.id, parsed.data);
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
  return NextResponse.json({ data: project });
}
