import type { AvatarOption, BackgroundOption, VideoProject, VoiceOption } from "@/lib/domain/video";

export const currentUser = { id: "user_demo", name: "David Sinclair", email: "david@acme.studio", workspace: "Acme Studio" };

export const avatars: AvatarOption[] = [
  { id: "avatar-elias", provider: "heygen", name: "Elias", role: "Professional", accent: "bg-blue-500" },
  { id: "avatar-maya", provider: "heygen", name: "Maya", role: "Friendly expert", accent: "bg-violet-500" },
  { id: "avatar-jordan", provider: "heygen", name: "Jordan", role: "Studio host", accent: "bg-emerald-500" },
];

export const voices: VoiceOption[] = [
  { id: "voice-calm-us", provider: "elevenlabs", name: "Calm", language: "English (US)", style: "Balanced" },
  { id: "voice-warm-uk", provider: "elevenlabs", name: "Warm", language: "English (UK)", style: "Conversational" },
  { id: "voice-crisp-us", provider: "elevenlabs", name: "Crisp", language: "English (US)", style: "Energetic" },
];

export const backgrounds: BackgroundOption[] = [
  { id: "background-studio", name: "Modern studio", kind: "STUDIO" },
  { id: "background-charcoal", name: "Charcoal", kind: "COLOR" },
  { id: "background-office", name: "Soft office", kind: "IMAGE" },
];

export const seedProjects: VideoProject[] = [
  {
    id: "project-product-launch",
    userId: currentUser.id,
    title: "Product launch video",
    script:
      "Hello world! Today I’m thrilled to unveil our biggest update yet. Frameflow 2.0 gives creative teams a faster, more natural way to communicate on video. We rebuilt our rendering engine from the ground up for higher fidelity and more expressive avatars.",
    status: "DRAFT",
    avatarId: "avatar-elias",
    voiceId: "voice-calm-us",
    backgroundId: "background-studio",
    subtitlesEnabled: true,
    resolution: "1080p",
    durationSeconds: 48,
    createdAt: new Date("2026-07-20T09:20:00Z"),
    updatedAt: new Date(),
  },
  {
    id: "project-q3-recap",
    userId: currentUser.id,
    title: "Q3 product recap",
    script: "A quick recap of the launches that moved our product forward this quarter.",
    status: "READY",
    avatarId: "avatar-maya",
    voiceId: "voice-warm-uk",
    backgroundId: "background-office",
    subtitlesEnabled: true,
    resolution: "1080p",
    durationSeconds: 92,
    createdAt: new Date("2026-07-18T10:00:00Z"),
    updatedAt: new Date("2026-07-18T11:00:00Z"),
  },
  {
    id: "project-onboarding",
    userId: currentUser.id,
    title: "New customer onboarding",
    script: "Welcome. In the next two minutes, we’ll get your team ready to launch.",
    status: "PROCESSING",
    avatarId: "avatar-jordan",
    voiceId: "voice-crisp-us",
    backgroundId: "background-charcoal",
    subtitlesEnabled: false,
    resolution: "4k",
    durationSeconds: 121,
    createdAt: new Date("2026-07-21T12:00:00Z"),
    updatedAt: new Date("2026-07-21T12:12:00Z"),
  },
];
