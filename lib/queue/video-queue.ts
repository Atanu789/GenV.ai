import type { GenerationJob } from "@/lib/domain/video";

export interface VideoQueue {
  enqueue(job: GenerationJob): Promise<void>;
}

/** Development queue implementation. Bind a BullMQ adapter here in production. */
export class InProcessVideoQueue implements VideoQueue {
  async enqueue(job: GenerationJob) {
    void job;
    // The web process deliberately does not render videos. A worker consumes this contract in production.
  }
}
