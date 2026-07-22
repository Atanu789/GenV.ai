export interface VoiceSynthesisRequest {
  script: string;
  voiceId: string;
}

export interface VoiceSynthesisResult {
  audioUrl: string;
  durationSeconds: number;
}

export interface VoiceProvider {
  synthesize(request: VoiceSynthesisRequest): Promise<VoiceSynthesisResult>;
}

/** Provider adapter boundary for ElevenLabs or any self-hosted TTS service. */
export class ElevenLabsVoiceProvider implements VoiceProvider {
  async synthesize(request: VoiceSynthesisRequest): Promise<VoiceSynthesisResult> {
    void request;
    throw new Error("ElevenLabsVoiceProvider requires ELEVENLABS_API_KEY and a worker runtime.");
  }
}

export class MockVoiceProvider implements VoiceProvider {
  async synthesize(request: VoiceSynthesisRequest): Promise<VoiceSynthesisResult> {
    return {
      audioUrl: `mock://audio/${request.voiceId}/${crypto.randomUUID()}`,
      durationSeconds: Math.max(1, Math.round((request.script.split(/\s+/).length / 150) * 60)),
    };
  }
}
