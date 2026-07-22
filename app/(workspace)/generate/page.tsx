import { GeneratorStudio } from "@/components/generator/generator-studio";
import { requireAuthenticatedUser } from "@/lib/auth/user";
import { container } from "@/lib/container";

export default async function GeneratePage() {
  const user = await requireAuthenticatedUser();
  const project = await container.projects.create(user.id, {
    title: "Untitled video",
    script: "",
    avatarId: "",
    voiceId: "",
    backgroundId: "heygen-background-midnight",
    subtitlesEnabled: true,
    resolution: "1080p",
  });
  return <GeneratorStudio project={project} />;
}
