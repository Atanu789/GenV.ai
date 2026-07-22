import type { BackgroundOption } from "@/lib/domain/video";

/** Real HeyGen color-background options sent to the provider at render time. */
export const backgrounds: BackgroundOption[] = [
  { id: "heygen-background-midnight", name: "Midnight blue", kind: "COLOR", value: "#101828" },
  { id: "heygen-background-slate", name: "Slate studio", kind: "COLOR", value: "#334155" },
  { id: "heygen-background-cloud", name: "Cloud white", kind: "COLOR", value: "#F8FAFC" },
  { id: "heygen-background-sand", name: "Warm sand", kind: "COLOR", value: "#EADBC8" },
];
