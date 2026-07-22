import type { ProjectInput } from "@/lib/domain/schemas";
import type { VideoProject } from "@/lib/domain/video";

export interface ProjectRepository {
  listByUser(userId: string): Promise<VideoProject[]>;
  findById(projectId: string, userId: string): Promise<VideoProject | null>;
  create(userId: string, input: ProjectInput): Promise<VideoProject>;
  upsert(projectId: string, userId: string, input: ProjectInput): Promise<VideoProject>;
  update(projectId: string, userId: string, input: Partial<ProjectInput>): Promise<VideoProject | null>;
}

/**
 * Development repository. Replace its binding in lib/container.ts with PrismaProjectRepository
 * when DATABASE_URL is configured; controller/service contracts remain unchanged.
 */
export class InMemoryProjectRepository implements ProjectRepository {
  private projects = getProjectStore();

  async listByUser(userId: string) {
    return this.projects
      .filter((project) => project.userId === userId)
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  async findById(projectId: string, userId: string) {
    return this.projects.find((project) => project.id === projectId && project.userId === userId) ?? null;
  }

  async create(userId: string, input: ProjectInput) {
    return this.insert(crypto.randomUUID(), userId, input);
  }

  async upsert(projectId: string, userId: string, input: ProjectInput) {
    const existing = await this.update(projectId, userId, input);
    if (existing) return existing;
    return this.insert(projectId, userId, input);
  }

  private insert(projectId: string, userId: string, input: ProjectInput) {
    const now = new Date();
    const project: VideoProject = {
      id: projectId,
      userId,
      title: input.title,
      script: input.script,
      status: "DRAFT",
      avatarId: input.avatarId,
      voiceId: input.voiceId,
      backgroundId: input.backgroundId,
      subtitlesEnabled: input.subtitlesEnabled,
      resolution: input.resolution,
      durationSeconds: estimateDuration(input.script),
      createdAt: now,
      updatedAt: now,
    };
    this.projects.unshift(project);
    return project;
  }

  async update(projectId: string, userId: string, input: Partial<ProjectInput>) {
    const project = await this.findById(projectId, userId);
    if (!project) return null;
    Object.assign(project, input, {
      durationSeconds: input.script === undefined ? project.durationSeconds : estimateDuration(input.script),
      updatedAt: new Date(),
    });
    return project;
  }
}

function estimateDuration(script: string) {
  const wordCount = script.trim() ? script.trim().split(/\s+/).length : 0;
  return Math.max(1, Math.round((wordCount / 150) * 60));
}

function getProjectStore() {
  const globalStore = globalThis as typeof globalThis & { __genvProjects?: VideoProject[] };
  globalStore.__genvProjects ??= [];
  return globalStore.__genvProjects;
}
