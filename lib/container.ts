import { InMemoryGenerationRepository } from "@/lib/repositories/generation-repository";
import { InMemoryProjectRepository } from "@/lib/repositories/project-repository";
import { VideoGenerationService } from "@/lib/services/video-generation-service";
import { InProcessVideoQueue } from "@/lib/queue/video-queue";

// A single composition root keeps routes free of business logic and makes provider/repository swaps explicit.
const projectRepository = new InMemoryProjectRepository();
const generationRepository = new InMemoryGenerationRepository();
const videoQueue = new InProcessVideoQueue();

export const container = {
  projects: projectRepository,
  generations: generationRepository,
  videoGeneration: new VideoGenerationService(projectRepository, generationRepository, videoQueue),
};
