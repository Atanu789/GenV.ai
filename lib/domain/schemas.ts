import { z } from "zod";

export const projectInputSchema = z.object({
  title: z.string().trim().min(1).max(120),
  script: z.string().max(50_000),
  avatarId: z.string().min(1),
  voiceId: z.string().min(1),
  backgroundId: z.string().min(1),
  subtitlesEnabled: z.boolean(),
  resolution: z.enum(["720p", "1080p", "4k"]),
});

export const generateVideoSchema = z.object({
  projectId: z.string().min(1),
});

export type ProjectInput = z.infer<typeof projectInputSchema>;
