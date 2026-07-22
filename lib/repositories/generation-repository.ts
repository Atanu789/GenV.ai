import type { GenerationJob } from "@/lib/domain/video";

export interface GenerationRepository {
  create(job: GenerationJob): Promise<GenerationJob>;
  findById(jobId: string): Promise<GenerationJob | null>;
}

export class InMemoryGenerationRepository implements GenerationRepository {
  private jobs = new Map<string, GenerationJob>();

  async create(job: GenerationJob) {
    this.jobs.set(job.id, job);
    return job;
  }

  async findById(jobId: string) {
    return this.jobs.get(jobId) ?? null;
  }
}
