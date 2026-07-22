import { GeneratorStudio } from "@/components/generator/generator-studio";
import { seedProjects } from "@/lib/data";

export default function GeneratePage() {
  return <GeneratorStudio project={seedProjects[0]} />;
}
