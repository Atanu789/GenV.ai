import type { GenerationRepository } from "@/lib/repositories/generation-repository";
import type { ProjectRepository } from "@/lib/repositories/project-repository";
import type { GenerationJob } from "@/lib/domain/video";
import type { VideoQueue } from "@/lib/queue/video-queue";
import { renderLocalPromptVideo } from "@/lib/rendering/local-video-renderer";

export class VideoGenerationService {
  constructor(
    private readonly projects: ProjectRepository,
    private readonly jobs: GenerationRepository,
    private readonly queue: VideoQueue,
  ) {}

  async enqueue(userId: string, projectId: string): Promise<GenerationJob> {
    const project = await this.projects.findById(projectId, userId);
    if (!project) throw new ProjectNotFoundError(projectId);
    if (project.script.trim().length < 10) throw new InvalidScriptError();

    await this.projects.update(project.id, userId, { ...project, title: project.title });
    project.status = "QUEUED";

    const now = new Date();
    const job: GenerationJob = {
      id: crypto.randomUUID(),
      projectId,
      stage: "QUEUED",
      progress: 0,
      logs: [{ at: now, message: "Generation request accepted and queued.", level: "info" }],
      createdAt: now,
      updatedAt: now,
    };
    const createdJob = await this.jobs.create(job);
    const outputUrl = await renderLocalPromptVideo(project, createdJob.id);
    Object.assign(createdJob, {
      stage: "COMPLETED",
      progress: 100,
      outputUrl,
      updatedAt: new Date(),
      logs: [
        ...createdJob.logs,
        { at: new Date(), message: "Local MP4 rendered from your prompt.", level: "success" as const },
      ],
    });
    await this.queue.enqueue(createdJob);
    return createdJob;
  }

  async findJob(jobId: string) {
    return this.jobs.findById(jobId);
  }
}

export class ProjectNotFoundError extends Error {
  constructor(projectId: string) {
    super(`Project ${projectId} was not found.`);
  }
}

export class InvalidScriptError extends Error {
  constructor() {
    super("Add at least 10 characters of script before generating a video.");
  }
}
