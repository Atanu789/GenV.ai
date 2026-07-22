export interface AvatarRenderRequest {
  avatarId: string;
  audioUrl: string;
  backgroundId: string;
  subtitlesEnabled: boolean;
  resolution: "720p" | "1080p" | "4k";
}

export interface AvatarRenderResult {
  renderUrl: string;
}

export interface AvatarProvider {
  render(request: AvatarRenderRequest): Promise<AvatarRenderResult>;
}

/** Provider adapter boundary for HeyGen or a future self-hosted avatar renderer. */
export class HeyGenAvatarProvider implements AvatarProvider {
  async render(request: AvatarRenderRequest): Promise<AvatarRenderResult> {
    void request;
    throw new Error("HeyGenAvatarProvider requires HEYGEN_API_KEY and a worker runtime.");
  }
}

export class MockAvatarProvider implements AvatarProvider {
  async render(request: AvatarRenderRequest): Promise<AvatarRenderResult> {
    return { renderUrl: `mock://render/${request.avatarId}/${crypto.randomUUID()}` };
  }
}
