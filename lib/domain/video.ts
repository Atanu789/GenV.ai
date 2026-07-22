export const generationStages = ["QUEUED", "VOICE", "AVATAR", "RENDER", "UPLOAD", "COMPLETED"] as const;

export type GenerationStage = (typeof generationStages)[number];
export type ProjectStatus = "DRAFT" | "QUEUED" | "PROCESSING" | "READY" | "FAILED";

export interface VoiceOption {
  id: string;
  provider: string;
  name: string;
  language: string;
  style: string;
}

export interface AvatarOption {
  id: string;
  provider: string;
  name: string;
  role: string;
  accent: string;
}

export interface BackgroundOption {
  id: string;
  name: string;
  kind: "STUDIO" | "COLOR" | "IMAGE";
}

export interface VideoProject {
  id: string;
  userId: string;
  title: string;
  script: string;
  status: ProjectStatus;
  avatarId: string;
  voiceId: string;
  backgroundId: string;
  subtitlesEnabled: boolean;
  resolution: "720p" | "1080p" | "4k";
  durationSeconds: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface GenerationJob {
  id: string;
  projectId: string;
  stage: GenerationStage;
  progress: number;
  logs: JobLog[];
  outputUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface JobLog {
  at: Date;
  message: string;
  level: "info" | "success" | "error";
}
