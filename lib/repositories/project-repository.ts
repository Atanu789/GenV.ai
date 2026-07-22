import { seedProjects } from "@/lib/data";
import type { ProjectInput } from "@/lib/domain/schemas";
import type { VideoProject } from "@/lib/domain/video";

export interface ProjectRepository {
  listByUser(userId: string): Promise<VideoProject[]>;
  findById(projectId: string, userId: string): Promise<VideoProject | null>;
  create(userId: string, input: ProjectInput): Promise<VideoProject>;
  update(projectId: string, userId: string, input: Partial<ProjectInput>): Promise<VideoProject | null>;
}

/**
 * Development repository. Replace its binding in lib/container.ts with PrismaProjectRepository
 * when DATABASE_URL is configured; controller/service contracts remain unchanged.
 */
export class InMemoryProjectRepository implements ProjectRepository {
  private projects = [...seedProjects];
  private hydratedUsers = new Set<string>();

  async listByUser(userId: string) {
    this.hydrateUser(userId);
    return this.projects
      .filter((project) => project.userId === userId)
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  async findById(projectId: string, userId: string) {
    this.hydrateUser(userId);
    return this.projects.find((project) => project.id === projectId && project.userId === userId) ?? null;
  }

  async create(userId: string, input: ProjectInput) {
    const now = new Date();
    const project: VideoProject = {
      id: crypto.randomUUID(),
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

  private hydrateUser(userId: string) {
    if (this.hydratedUsers.has(userId)) return;
    this.hydratedUsers.add(userId);
    const now = new Date();
    const starterProjects = seedProjects.map((project) => ({
      ...project,
      userId,
      createdAt: project.createdAt,
      updatedAt: now,
    }));
    this.projects.unshift(...starterProjects);
  }
}

function estimateDuration(script: string) {
  const wordCount = script.trim() ? script.trim().split(/\s+/).length : 0;
  return Math.max(1, Math.round((wordCount / 150) * 60));
}
