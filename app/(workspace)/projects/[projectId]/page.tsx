import { notFound } from "next/navigation";
import { GeneratorStudio } from "@/components/generator/generator-studio";
import { seedProjects } from "@/lib/data";

export default async function ProjectPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const project = seedProjects.find((item) => item.id === projectId);
  if (!project) notFound();
  return <GeneratorStudio project={project} />;
}
