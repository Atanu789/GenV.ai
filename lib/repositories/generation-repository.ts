import type { GenerationJob } from "@/lib/domain/video";

export interface GenerationRepository {
  create(job: GenerationJob): Promise<GenerationJob>;
  findById(jobId: string): Promise<GenerationJob | null>;
  update(jobId: string, updates: Partial<GenerationJob>): Promise<GenerationJob | null>;
}

export class InMemoryGenerationRepository implements GenerationRepository {
  private jobs = getGenerationStore();

  async create(job: GenerationJob) {
    this.jobs.set(job.id, job);
    return job;
  }

  async findById(jobId: string) {
    return this.jobs.get(jobId) ?? null;
  }

  async update(jobId: string, updates: Partial<GenerationJob>) {
    const job = this.jobs.get(jobId);
    if (!job) return null;
    Object.assign(job, updates, { updatedAt: new Date() });
    return job;
  }
}

function getGenerationStore() {
  const globalStore = globalThis as typeof globalThis & { __genvGenerationJobs?: Map<string, GenerationJob> };
  globalStore.__genvGenerationJobs ??= new Map<string, GenerationJob>();
  return globalStore.__genvGenerationJobs;
}
