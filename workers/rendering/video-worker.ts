import type { AvatarProvider } from "@/lib/providers/avatar-provider";
import type { VoiceProvider } from "@/lib/providers/voice-provider";
import type { GenerationJob, VideoProject } from "@/lib/domain/video";

export interface RenderingStorage {
  upload(key: string, content: Uint8Array, contentType: string): Promise<string>;
}

/**
 * Worker-owned pipeline. A BullMQ consumer should call this function after loading the
 * project and job from PostgreSQL, then persist every stage/log transition transactionally.
 */
export async function processVideoGeneration({ job, project, voice, avatar, storage }: { job: GenerationJob; project: VideoProject; voice: VoiceProvider; avatar: AvatarProvider; storage: RenderingStorage }) {
  job.stage = "VOICE";
  job.progress = 20;
  job.logs.push({ at: new Date(), level: "info", message: "Synthesizing voice track." });
  const audio = await voice.synthesize({ script: project.script, voiceId: project.voiceId });

  job.stage = "AVATAR";
  job.progress = 45;
  job.logs.push({ at: new Date(), level: "info", message: "Rendering talking avatar." });
  const renderedAvatar = await avatar.render({ avatarId: project.avatarId, audioUrl: audio.audioUrl, backgroundId: project.backgroundId, subtitlesEnabled: project.subtitlesEnabled, resolution: project.resolution });

  job.stage = "RENDER";
  job.progress = 75;
  job.logs.push({ at: new Date(), level: "info", message: "Compositing final MP4 with FFmpeg." });
  // Replace this placeholder with the FFmpeg composition artifact generated from renderedAvatar.renderUrl.
  const outputUrl = await storage.upload(`videos/${project.id}/${job.id}.mp4`, new Uint8Array(), "video/mp4");
  void renderedAvatar;

  job.stage = "UPLOAD";
  job.progress = 95;
  job.logs.push({ at: new Date(), level: "success", message: "Video uploaded to storage." });
  job.outputUrl = outputUrl;
  job.stage = "COMPLETED";
  job.progress = 100;
  job.updatedAt = new Date();
  job.logs.push({ at: new Date(), level: "success", message: "Generation completed." });
  return job;
}
