"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CheckCircle2, ChevronDown, CircleAlert, Clock3, Download, FileText, Image as ImageIcon, LoaderCircle, Mic2, Share2, Sparkles, Subtitles, UserRound, Volume2, WandSparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { projectInputSchema, type ProjectInput } from "@/lib/domain/schemas";
import type { AvatarOption, BackgroundOption, GenerationJob, GenerationStage, VideoProject, VoiceOption } from "@/lib/domain/video";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stages: { key: GenerationStage; label: string; detail: string }[] = [
  { key: "QUEUED", label: "Queued", detail: "HeyGen has accepted your generation request." },
  { key: "VOICE", label: "Voice", detail: "Preparing the selected HeyGen voice." },
  { key: "AVATAR", label: "Avatar", detail: "Rendering the selected avatar performance." },
  { key: "RENDER", label: "Render", detail: "Finishing frames, background, and subtitles." },
  { key: "UPLOAD", label: "Upload", detail: "Preparing the final provider delivery." },
  { key: "COMPLETED", label: "Ready", detail: "Your real HeyGen MP4 is ready to download." },
];

type ProviderCatalog = { avatars: AvatarOption[]; voices: VoiceOption[]; backgrounds: BackgroundOption[] };
type ApiResponse<T> = { data?: T; error?: string };

export function GeneratorStudio({ project }: { project: VideoProject }) {
  const form = useForm<ProjectInput>({
    resolver: zodResolver(projectInputSchema),
    defaultValues: {
      title: project.title,
      script: project.script,
      avatarId: project.avatarId,
      voiceId: project.voiceId,
      backgroundId: project.backgroundId,
      subtitlesEnabled: project.subtitlesEnabled,
      resolution: project.resolution,
    },
  });
  const script = useWatch({ control: form.control, name: "script" }) ?? "";
  const title = useWatch({ control: form.control, name: "title" });
  const avatarId = useWatch({ control: form.control, name: "avatarId" });
  const voiceId = useWatch({ control: form.control, name: "voiceId" });
  const backgroundId = useWatch({ control: form.control, name: "backgroundId" });
  const resolution = useWatch({ control: form.control, name: "resolution" });
  const subtitlesEnabled = useWatch({ control: form.control, name: "subtitlesEnabled" });
  const [jobId, setJobId] = useState<string | null>(null);
  const [startedJob, setStartedJob] = useState<GenerationJob | null>(null);
  const [saved, setSaved] = useState(true);

  const catalogQuery = useQuery({
    queryKey: ["heygen-catalog"],
    queryFn: () => getApiData<ProviderCatalog>("/api/v1/catalog"),
    staleTime: 10 * 60 * 1000,
    retry: false,
  });
  const jobQuery = useQuery({
    queryKey: ["generation", jobId],
    queryFn: () => getApiData<GenerationJob>(`/api/v1/generations/${jobId}`),
    enabled: Boolean(jobId),
    refetchInterval: (query) => query.state.data?.stage === "COMPLETED" || query.state.data?.failureReason ? false : 4_000,
    retry: false,
  });
  const job = jobQuery.data ?? startedJob;
  const avatars = useMemo(() => catalogQuery.data?.avatars ?? [], [catalogQuery.data]);
  const voices = useMemo(() => catalogQuery.data?.voices ?? [], [catalogQuery.data]);
  const backgrounds = useMemo(() => catalogQuery.data?.backgrounds ?? [], [catalogQuery.data]);
  useEffect(() => {
    if (avatars.length && !avatars.some((avatar) => avatar.id === avatarId)) form.setValue("avatarId", avatars[0].id);
    if (voices.length && !voices.some((voice) => voice.id === voiceId)) form.setValue("voiceId", voices[0].id);
    if (backgrounds.length && !backgrounds.some((background) => background.id === backgroundId)) form.setValue("backgroundId", backgrounds[0].id);
  }, [avatarId, avatars, backgroundId, backgrounds, form, voiceId, voices]);

  const duration = useMemo(() => Math.max(1, Math.round((script.trim().split(/\s+/).filter(Boolean).length / 150) * 60)), [script]);
  const selectedAvatar = avatars.find((avatar) => avatar.id === avatarId);
  const selectedVoice = voices.find((voice) => voice.id === voiceId);
  const selectedBackground = backgrounds.find((background) => background.id === backgroundId);
  const stageIndex = job ? Math.max(0, stages.findIndex((stage) => stage.key === job.stage)) : -1;
  const currentStage = stageIndex >= 0 ? stages[stageIndex] : null;
  const isComplete = job?.stage === "COMPLETED";
  const isTerminal = isComplete || Boolean(job?.failureReason);
  const isRunning = Boolean(job) && !isTerminal;

  const mutation = useMutation({
    mutationFn: async (payload: ProjectInput) => {
      const savedProject = await fetch(`/api/v1/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!savedProject.ok) throw new Error(await readApiError(savedProject, "We couldn't save this project. Please retry."));
      const response = await fetch("/api/v1/generations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: project.id }),
      });
      if (!response.ok) throw new Error(await readApiError(response, "We couldn't start this HeyGen generation."));
      const body = await response.json() as ApiResponse<GenerationJob>;
      if (!body.data) throw new Error("HeyGen did not return a generation job.");
      return body.data;
    },
    onSuccess: (nextJob) => {
      setJobId(nextJob.id);
      setStartedJob(nextJob);
      setSaved(true);
    },
  });

  function onChange() {
    setSaved(false);
  }

  function submit(values: ProjectInput) {
    setStartedJob(null);
    setJobId(null);
    mutation.mutate(values);
  }

  const catalogError = catalogQuery.error instanceof Error ? catalogQuery.error.message : null;
  const hasCatalog = avatars.length > 0 && voices.length > 0 && backgrounds.length > 0;

  return <form className="mx-auto max-w-7xl space-y-7 p-5 sm:p-8" onSubmit={form.handleSubmit(submit)}>
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 text-xs text-zinc-500"><span>Projects</span><ChevronDown size={13} className="-rotate-90" /><span>{title || "Untitled video"}</span></div>
        <div className="mt-2 flex items-center gap-3">
          <input className="min-w-0 bg-transparent text-2xl font-semibold tracking-tight outline-none placeholder:text-zinc-600" aria-label="Project title" {...form.register("title", { onChange })} />
          <span className={cn("flex items-center gap-1.5 text-xs", saved ? "text-zinc-500" : "text-amber-300")}><CheckCircle2 size={13} className={saved ? "text-emerald-400" : "text-amber-300"} />{saved ? "Saved" : "Unsaved changes"}</span>
        </div>
      </div>
      <Button type="button" variant="secondary"><Share2 size={15} /> Share</Button>
    </div>

    <div className="grid gap-6 xl:grid-cols-12">
      <section className="space-y-4 xl:col-span-7">
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.02] px-4 py-3">
            <div className="flex items-center gap-3 text-zinc-400"><button className="hover:text-white" type="button" aria-label="Bold text"><b>B</b></button><button className="hover:text-white" type="button" aria-label="Italic text"><i>I</i></button><span className="h-4 w-px bg-white/10" /><button className="flex items-center gap-1.5 text-xs hover:text-white" type="button"><Clock3 size={13} /> Add break</button></div>
            <div className="flex items-center gap-3 text-[11px] text-zinc-500"><span>Est. duration: <b className="font-medium text-zinc-200">{displayDuration(duration)}</b></span><span className="h-3 w-px bg-white/10" /><span>{script.length.toLocaleString()} / 5,000 characters</span></div>
          </div>
          <textarea className="block h-[420px] w-full resize-y bg-transparent p-6 text-[15px] leading-7 text-zinc-100 outline-none placeholder:text-zinc-600" placeholder="Write the script your avatar will speak…" {...form.register("script", { onChange })} />
          <div className="flex items-center justify-between border-t border-white/10 bg-black/20 px-5 py-3"><div className="flex gap-4 text-xs text-zinc-500"><button className="flex items-center gap-1.5 hover:text-white" type="button"><WandSparkles size={14} /> AI rewrite</button><button className="flex items-center gap-1.5 hover:text-white" type="button"><FileText size={14} /> Spell check</button></div><button className="text-xs font-medium text-blue-400 hover:text-blue-300" onClick={() => { form.setValue("script", ""); onChange(); }} type="button">Clear script</button></div>
        </Card>
        <p className="flex items-center gap-2 text-xs text-zinc-500"><Sparkles size={13} className="text-blue-400" />The selected avatar, voice, background, subtitles, and resolution are sent to HeyGen when you generate.</p>
      </section>

      <section className="space-y-5 xl:col-span-5">
        <Card className="overflow-hidden">
          <AvatarStage avatar={selectedAvatar} background={selectedBackground} resolution={resolution} />
          <div className="space-y-3 p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <FieldSelect disabled={!hasCatalog || isRunning} icon={<UserRound size={16} />} label="HeyGen avatar" value={avatarId} onChange={(value) => { form.setValue("avatarId", value); onChange(); }} options={avatars.map((item) => ({ value: item.id, label: `${item.name} · ${item.role}` }))} />
              <FieldSelect disabled={!hasCatalog || isRunning} icon={<Mic2 size={16} />} label="HeyGen voice" value={voiceId} onChange={(value) => { form.setValue("voiceId", value); onChange(); }} options={voices.map((item) => ({ value: item.id, label: `${item.name} · ${item.language}` }))} />
            </div>
            {selectedVoice?.previewUrl ? <button className="flex items-center gap-2 text-xs text-blue-300 hover:text-blue-200" onClick={() => { void new Audio(selectedVoice.previewUrl).play().catch(() => undefined); }} type="button"><Volume2 size={14} /> Preview selected voice</button> : null}
            <FieldSelect disabled={!hasCatalog || isRunning} icon={<ImageIcon size={16} />} label="HeyGen background" value={backgroundId} onChange={(value) => { form.setValue("backgroundId", value); onChange(); }} options={backgrounds.map((item) => ({ value: item.id, label: item.name }))} />
            <div className="flex items-center justify-between px-1 py-2"><span className="flex items-center gap-3 text-sm text-zinc-300"><Subtitles size={18} className="text-zinc-400" />Subtitles</span><button aria-checked={subtitlesEnabled} aria-label="Toggle subtitles" className={cn("relative h-6 w-11 rounded-full transition-colors", subtitlesEnabled ? "bg-blue-500" : "bg-zinc-700")} disabled={isRunning} onClick={() => { form.setValue("subtitlesEnabled", !subtitlesEnabled); onChange(); }} role="switch" type="button"><span className={cn("absolute top-1 size-4 rounded-full bg-white transition-transform", subtitlesEnabled ? "translate-x-6" : "translate-x-1")} /></button></div>
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#1c1c21] px-3 py-2.5"><span className="text-xs text-zinc-500">Resolution</span><select className="bg-transparent text-sm font-medium outline-none disabled:opacity-50" disabled={isRunning} value={resolution} onChange={(event) => { form.setValue("resolution", event.target.value as ProjectInput["resolution"]); onChange(); }} aria-label="Resolution"><option value="720p">720p</option><option value="1080p">1080p</option><option value="4k">4K (provider plan required)</option></select></div>
          </div>
        </Card>

        {catalogQuery.isLoading ? <Card className="border-l-4 border-l-blue-500 p-5"><p className="flex items-center gap-2 text-sm text-zinc-300"><LoaderCircle className="animate-spin text-blue-400" size={16} />Loading your real HeyGen avatars and voices…</p></Card> : null}
        {catalogError ? <div className="flex items-start gap-2 rounded-lg border border-red-400/20 bg-red-400/10 p-3 text-xs text-red-200"><CircleAlert size={15} className="shrink-0" />{catalogError}</div> : null}
        {currentStage && job ? <GenerationProgress currentIndex={stageIndex} job={job} /> : <Card className="border-l-4 border-l-blue-500 p-5"><h2 className="text-sm font-semibold">Ready for a real render</h2><p className="mt-1 text-xs leading-5 text-zinc-500">The final MP4 is rendered by HeyGen and remains available through the download button when complete.</p></Card>}
        {job?.failureReason ? <div className="flex items-start gap-2 rounded-lg border border-red-400/20 bg-red-400/10 p-3 text-xs text-red-200"><CircleAlert size={15} className="shrink-0" />{job.failureReason}</div> : null}
        {mutation.error ? <div className="flex items-start gap-2 rounded-lg border border-red-400/20 bg-red-400/10 p-3 text-xs text-red-200"><CircleAlert size={15} className="shrink-0" />{mutation.error.message}</div> : null}

        <div className="space-y-3"><div className="flex items-center justify-between text-xs text-zinc-500"><span>Cost: <b className="font-medium text-zinc-200">HeyGen provider credits</b></span><span>Timing: <b className="font-medium text-zinc-200">provider queue</b></span></div>{isComplete && jobId ? <Link className="block" download href={`/api/v1/generations/${jobId}/download`}><Button className="w-full" size="lg" type="button"><Download size={17} /> Download real MP4</Button></Link> : <Button className="w-full" disabled={!hasCatalog || mutation.isPending || isRunning} size="lg" type="submit">{mutation.isPending || isRunning ? <LoaderCircle className="animate-spin" size={17} /> : <Sparkles size={17} />}{mutation.isPending ? "Sending to HeyGen…" : isRunning ? "Rendering with HeyGen…" : job?.failureReason ? "Try another render" : "Generate real video"}<span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-normal">Enter</span></Button>}</div>
      </section>
    </div>
  </form>;
}

function FieldSelect({ icon, label, options, value, onChange, disabled }: { icon: React.ReactNode; label: string; options: { value: string; label: string }[]; value: string; onChange: (value: string) => void; disabled?: boolean }) {
  return <label className="flex min-w-0 items-center gap-3 rounded-lg border border-white/10 bg-[#1c1c21] p-3 text-left transition-colors hover:border-white/20"><span className="grid size-8 shrink-0 place-items-center rounded-md bg-white/5 text-zinc-400">{icon}</span><span className="min-w-0 flex-1"><span className="block text-[10px] font-semibold uppercase tracking-wide text-zinc-500">{label}</span><select className="mt-0.5 block w-full truncate bg-transparent text-xs font-medium text-zinc-100 outline-none disabled:opacity-50" disabled={disabled} value={value} onChange={(event) => onChange(event.target.value)}>{options.length ? options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>) : <option>Loading choices…</option>}</select></span></label>;
}

function AvatarStage({ avatar, background, resolution }: { avatar?: AvatarOption; background?: BackgroundOption; resolution: string }) {
  const backgroundStyle = background?.value ? { backgroundColor: background.value } : undefined;
  return <div className="relative grid aspect-video place-items-center overflow-hidden border-b border-white/10 bg-[#0a0a0c]" style={backgroundStyle}><div className="absolute inset-8 rounded-full border border-white/[0.12]" /><div className="relative grid place-items-center"><div className="grid size-24 place-items-center overflow-hidden rounded-full border border-white/20 bg-zinc-800 shadow-lg shadow-black/40" style={avatar?.thumbnailUrl ? { backgroundImage: `url(${avatar.thumbnailUrl})`, backgroundPosition: "center", backgroundSize: "cover" } : undefined}>{!avatar?.thumbnailUrl ? <UserRound size={47} className="text-zinc-400" /> : null}</div><span className="mt-3 text-xs font-medium text-zinc-100">{avatar?.name ?? "Loading HeyGen avatar"}</span></div><span className="absolute bottom-3 right-3 rounded border border-white/10 bg-black/55 px-2 py-1 font-mono text-[10px] text-zinc-200">{resolution} · 16:9</span><span className="absolute bottom-3 left-3 text-[10px] text-zinc-200">{background?.name ?? "Loading background"}</span></div>;
}

function GenerationProgress({ currentIndex, job }: { currentIndex: number; job: GenerationJob }) {
  const current = stages[currentIndex];
  return <Card className="border-l-4 border-l-blue-500 p-5"><div className="flex items-start justify-between gap-4"><div><h2 className="text-sm font-semibold">HeyGen generation</h2><p className="mt-1 text-xs text-zinc-500">Job #{job.id.slice(0, 8)} · {job.providerStatus ?? "queued"}</p></div><span className="font-mono text-xs text-blue-400">{job.progress}%</span></div><div className="mt-5 flex gap-1.5">{stages.slice(0, 5).map((stage, index) => <span className={cn("h-1.5 flex-1 rounded-full", index < currentIndex ? "bg-blue-400" : index === currentIndex ? "bg-blue-500" : "bg-white/10")} key={stage.key} />)}</div><p className="mt-4 flex gap-2 rounded-lg bg-black/20 p-3 text-[11px] text-zinc-200"><LoaderCircle size={12} className="shrink-0 animate-spin text-blue-400" />{current.detail}</p></Card>;
}

async function getApiData<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(await readApiError(response, "The request failed."));
  const body = await response.json() as ApiResponse<T>;
  if (!body.data) throw new Error(body.error ?? "The API returned no data.");
  return body.data;
}

async function readApiError(response: Response, fallback: string) {
  const body = await response.json().catch(() => null) as ApiResponse<unknown> | null;
  return body?.error ?? fallback;
}

function displayDuration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}
