import { notFound } from "next/navigation";
import { GeneratorStudio } from "@/components/generator/generator-studio";
import { requireAuthenticatedUser } from "@/lib/auth/user";
import { container } from "@/lib/container";

export default async function ProjectPage({ params }: { params: Promise<{ projectId: string }> }) {
  const user = await requireAuthenticatedUser();
  const { projectId } = await params;
  const project = await container.projects.findById(projectId, user.id);
  if (!project) notFound();
  return <GeneratorStudio project={project} />;
}
