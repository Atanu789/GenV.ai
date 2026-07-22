import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/container";
import { currentUser } from "@/lib/data";
import { projectInputSchema } from "@/lib/domain/schemas";

export const dynamic = "force-dynamic";

export async function GET() {
  const projects = await container.projects.listByUser(currentUser.id);
  return NextResponse.json({ data: projects });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = projectInputSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid project payload", issues: parsed.error.issues }, { status: 400 });
  const project = await container.projects.create(currentUser.id, parsed.data);
  return NextResponse.json({ data: project }, { status: 201 });
}
