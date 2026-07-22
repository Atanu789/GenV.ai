import { backgrounds } from "@/lib/data";
import type { AvatarOption, BackgroundOption, GenerationStage, VideoProject, VoiceOption } from "@/lib/domain/video";

const HEYGEN_API_ORIGIN = "https://api.heygen.com";
const catalogCacheTtlMs = 10 * 60 * 1000;

let catalogCache: { expiresAt: number; value: HeyGenCatalog } | null = null;

export interface HeyGenCatalog {
  avatars: AvatarOption[];
  voices: VoiceOption[];
  backgrounds: BackgroundOption[];
}

export interface HeyGenVideoSubmission {
  videoId: string;
}

export interface HeyGenVideoStatus {
  status: string;
  stage: GenerationStage;
  progress: number;
  outputUrl?: string;
  failureReason?: string;
}

export class HeyGenProviderError extends Error {
  constructor(message: string, readonly statusCode = 502) {
    super(message);
    this.name = "HeyGenProviderError";
  }
}

/** Server-only adapter for HeyGen's Studio Video API. */
export class HeyGenVideoProvider {
  async getCatalog(): Promise<HeyGenCatalog> {
    if (catalogCache && catalogCache.expiresAt > Date.now()) return catalogCache.value;

    const [avatarResponse, voiceResponse] = await Promise.all([
      this.request<HeyGenAvatarListResponse>("/v3/avatars/looks?limit=50"),
      this.request<HeyGenVoiceListResponse>("/v3/voices?type=public&limit=100"),
    ]);
    const avatars = (avatarResponse.data ?? []).map(toAvatarOption).filter(isDefined);
    const voices = (voiceResponse.data ?? []).map(toVoiceOption).filter(isDefined);
    if (!avatars.length || !voices.length) {
      throw new HeyGenProviderError("HeyGen returned no available avatars or voices for this API key.");
    }

    const value = { avatars, voices, backgrounds };
    catalogCache = { value, expiresAt: Date.now() + catalogCacheTtlMs };
    return value;
  }

  async createVideo(project: VideoProject): Promise<HeyGenVideoSubmission> {
    const background = backgrounds.find((item) => item.id === project.backgroundId);
    if (!background) throw new HeyGenProviderError("Choose a valid background before starting generation.", 422);
    if (project.script.trim().length > 5_000) {
      throw new HeyGenProviderError("HeyGen supports up to 5,000 script characters per generated video.", 422);
    }

    const response = await this.request<HeyGenCreateVideoResponse>("/v3/videos", {
      method: "POST",
      body: JSON.stringify({
        type: "avatar",
        avatar_id: project.avatarId,
        title: project.title,
        script: project.script.trim(),
        voice_id: project.voiceId,
        resolution: project.resolution,
        aspect_ratio: "16:9",
        background: toHeyGenBackground(background),
        caption: project.subtitlesEnabled ? { file_format: "srt", style: "default" } : undefined,
        output_format: "mp4",
      }),
    });

    const videoId = response.data?.video_id;
    if (!videoId) throw new HeyGenProviderError("HeyGen accepted the request but did not return a video ID.");
    return { videoId };
  }

  async getVideoStatus(videoId: string): Promise<HeyGenVideoStatus> {
    const response = await this.request<HeyGenVideoStatusResponse>(`/v3/videos/${encodeURIComponent(videoId)}`);
    const data = response.data;
    const status = String(data?.status ?? "pending").toLowerCase();
    const failureReason = data?.failure_message ?? readProviderMessage(data?.error) ?? readProviderMessage(response.error);

    if (status === "completed") {
      if (!data?.video_url) throw new HeyGenProviderError("HeyGen marked this video complete without providing a download URL.");
      return { status, stage: "COMPLETED", progress: 100, outputUrl: data.video_url };
    }
    if (status === "failed") {
      return { status, stage: "RENDER", progress: 0, failureReason: failureReason ?? "HeyGen could not render this video. Check your plan and selections." };
    }
    if (status === "processing") return { status, stage: "AVATAR", progress: 55 };
    if (status === "waiting") return { status, stage: "VOICE", progress: 20 };
    return { status, stage: "QUEUED", progress: 8 };
  }

  private async request<T>(path: string, init?: RequestInit): Promise<T> {
    const apiKey = process.env.HEYGEN_API_KEY?.trim();
    if (!apiKey) throw new HeyGenProviderError("Add HEYGEN_API_KEY to .env.local, then restart the development server.", 503);

    let response: Response;
    try {
      response = await fetch(`${HEYGEN_API_ORIGIN}${path}`, {
        ...init,
        headers: { Accept: "application/json", "Content-Type": "application/json", "X-Api-Key": apiKey, ...init?.headers },
        signal: AbortSignal.timeout(45_000),
        cache: "no-store",
      });
    } catch (error) {
      const message = error instanceof Error && error.name === "TimeoutError"
        ? "HeyGen did not respond in time. Please retry shortly."
        : "Could not reach HeyGen. Check your internet connection and API key, then retry.";
      throw new HeyGenProviderError(message, 503);
    }

    const body = await response.json().catch(() => null) as { error?: unknown; message?: unknown } | null;
    if (!response.ok || body?.error) {
      throw new HeyGenProviderError(readProviderMessage(body?.error) ?? readProviderMessage(body?.message) ?? `HeyGen request failed (${response.status}).`, response.status);
    }
    return body as T;
  }
}

type HeyGenAvatar = { id?: string; name?: string; gender?: string; avatar_type?: string; tags?: string[]; preview_image_url?: string; preview_video_url?: string };
type HeyGenVoice = { voice_id?: string; name?: string; language?: string; gender?: string; preview_audio_url?: string };
type HeyGenAvatarListResponse = { data?: HeyGenAvatar[] };
type HeyGenVoiceListResponse = { data?: HeyGenVoice[] };
type HeyGenCreateVideoResponse = { data?: { video_id?: string } };
type HeyGenVideoStatusResponse = { data?: { status?: string; video_url?: string; failure_message?: string; error?: unknown }; error?: unknown };

function toAvatarOption(avatar: HeyGenAvatar): AvatarOption | null {
  if (!avatar.id) return null;
  return {
    id: avatar.id,
    provider: "heygen",
    name: avatar.name ?? "HeyGen avatar",
    role: [avatar.avatar_type, avatar.gender, avatar.tags?.[0]].filter(Boolean).join(" · ") || "HeyGen avatar",
    thumbnailUrl: avatar.preview_image_url ?? avatar.preview_video_url,
  };
}

function toVoiceOption(voice: HeyGenVoice): VoiceOption | null {
  if (!voice.voice_id) return null;
  return {
    id: voice.voice_id,
    provider: "heygen",
    name: voice.name ?? "HeyGen voice",
    language: voice.language ?? "Multilingual",
    style: voice.gender ? `${voice.gender} voice` : "HeyGen voice",
    previewUrl: voice.preview_audio_url,
  };
}

function toHeyGenBackground(background: BackgroundOption) {
  if (background.kind === "COLOR") return { value: background.value };
  throw new HeyGenProviderError("This background needs an uploaded HeyGen asset, which is not configured yet.", 422);
}

function readProviderMessage(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (value && typeof value === "object" && "message" in value && typeof value.message === "string") return value.message;
  return undefined;
}

function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}
