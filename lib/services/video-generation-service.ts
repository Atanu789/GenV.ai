import type { GenerationJob } from "@/lib/domain/video";
import { HeyGenVideoProvider } from "@/lib/providers/heygen-video-provider";
import type { VideoQueue } from "@/lib/queue/video-queue";
import type { GenerationRepository } from "@/lib/repositories/generation-repository";
import type { ProjectRepository } from "@/lib/repositories/project-repository";

export class VideoGenerationService {
  constructor(
    private readonly projects: ProjectRepository,
    private readonly jobs: GenerationRepository,
    private readonly queue: VideoQueue,
    private readonly heygen: HeyGenVideoProvider,
  ) {}

  async enqueue(userId: string, projectId: string): Promise<GenerationJob> {
    const project = await this.projects.findById(projectId, userId);
    if (!project) throw new ProjectNotFoundError(projectId);
    if (project.script.trim().length < 10) throw new InvalidScriptError();
    if (!project.avatarId || !project.voiceId || !project.backgroundId) throw new IncompleteConfigurationError();

    await this.projects.update(project.id, userId, { ...project, title: project.title });
    project.status = "PROCESSING";
    const now = new Date();
    const job: GenerationJob = {
      id: crypto.randomUUID(),
      projectId,
      stage: "QUEUED",
      progress: 8,
      logs: [{ at: now, message: "Submitting this video to HeyGen.", level: "info" }],
      provider: "heygen",
      providerStatus: "submitting",
      createdAt: now,
      updatedAt: now,
    };
    const createdJob = await this.jobs.create(job);

    const submission = await this.heygen.createVideo(project);
    const updatedJob = await this.jobs.update(createdJob.id, {
      providerJobId: submission.videoId,
      providerStatus: "pending",
      logs: [...createdJob.logs, { at: new Date(), message: "HeyGen accepted the generation request.", level: "success" }],
    });
    if (!updatedJob) throw new Error("Generation job disappeared before it could be submitted.");
    await this.queue.enqueue(updatedJob);
    return updatedJob;
  }

  async findJob(userId: string, jobId: string) {
    const job = await this.jobs.findById(jobId);
    if (!job) return null;
    const project = await this.projects.findById(job.projectId, userId);
    if (!project) return null;
    if (!job.providerJobId || job.stage === "COMPLETED" || job.failureReason) return job;

    const providerStatus = await this.heygen.getVideoStatus(job.providerJobId);
    const changed = job.providerStatus !== providerStatus.status || job.stage !== providerStatus.stage || job.outputUrl !== providerStatus.outputUrl || job.failureReason !== providerStatus.failureReason;
    if (!changed) return job;

    const log = providerStatus.failureReason
      ? { at: new Date(), message: providerStatus.failureReason, level: "error" as const }
      : { at: new Date(), message: `HeyGen status: ${providerStatus.status}.`, level: "info" as const };
    const updatedJob = await this.jobs.update(job.id, {
      stage: providerStatus.stage,
      progress: providerStatus.progress,
      providerStatus: providerStatus.status,
      outputUrl: providerStatus.outputUrl,
      failureReason: providerStatus.failureReason,
      logs: [...job.logs, log],
    });
    if (providerStatus.failureReason) project.status = "FAILED";
    if (providerStatus.stage === "COMPLETED") project.status = "READY";
    return updatedJob ?? job;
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

export class IncompleteConfigurationError extends Error {
  constructor() {
    super("Choose a real HeyGen avatar, voice, and background before generating.");
  }
}
