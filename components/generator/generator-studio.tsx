"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, ChevronDown, CircleAlert, Clock3, Download, FileText, Image as ImageIcon, LoaderCircle, Mic2, Play, Share2, Sparkles, Subtitles, UserRound, WandSparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { avatars, backgrounds, voices } from "@/lib/data";
import { projectInputSchema, type ProjectInput } from "@/lib/domain/schemas";
import type { GenerationStage, VideoProject } from "@/lib/domain/video";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stages: { key: GenerationStage; label: string; detail: string }[] = [
  { key: "QUEUED", label: "Queued", detail: "Generation request accepted and queued." },
  { key: "VOICE", label: "Voice", detail: "Voice model calibrated and audio generated." },
  { key: "AVATAR", label: "Avatar", detail: "Generating natural facial movements." },
  { key: "RENDER", label: "Render", detail: "Compositing background, subtitles, and frames." },
  { key: "UPLOAD", label: "Upload", detail: "Uploading the final MP4 to your library." },
  { key: "COMPLETED", label: "Ready", detail: "Video generation completed successfully." },
];

export function GeneratorStudio({ project }: { project: VideoProject }) {
  const form = useForm<ProjectInput>({ resolver: zodResolver(projectInputSchema), defaultValues: { title: project.title, script: project.script, avatarId: project.avatarId, voiceId: project.voiceId, backgroundId: project.backgroundId, subtitlesEnabled: project.subtitlesEnabled, resolution: project.resolution } });
  const script = useWatch({ control: form.control, name: "script" }) ?? "";
  const title = useWatch({ control: form.control, name: "title" });
  const avatarId = useWatch({ control: form.control, name: "avatarId" });
  const voiceId = useWatch({ control: form.control, name: "voiceId" });
  const backgroundId = useWatch({ control: form.control, name: "backgroundId" });
  const resolution = useWatch({ control: form.control, name: "resolution" });
  const subtitlesEnabled = useWatch({ control: form.control, name: "subtitlesEnabled" });
  const [jobId, setJobId] = useState<string | null>(null);
  const [stageIndex, setStageIndex] = useState(-1);
  const [saved, setSaved] = useState(true);
  const duration = useMemo(() => Math.max(1, Math.round((script.trim().split(/\s+/).filter(Boolean).length / 150) * 60)), [script]);
  const selectedAvatar = avatars.find((avatar) => avatar.id === avatarId) ?? avatars[0];
  const selectedVoice = voices.find((voice) => voice.id === voiceId) ?? voices[0];
  const selectedBackground = backgrounds.find((background) => background.id === backgroundId) ?? backgrounds[0];
  const currentStage = stageIndex >= 0 ? stages[stageIndex] : null;
  const isComplete = stageIndex === stages.length - 1;
  const isRunning = stageIndex >= 0 && !isComplete;

  useEffect(() => {
    if (!jobId || !isRunning) return;
    const timer = window.setTimeout(() => setStageIndex((value) => Math.min(value + 1, stages.length - 1)), 1350);
    return () => window.clearTimeout(timer);
  }, [jobId, isRunning, stageIndex]);

  const mutation = useMutation({
    mutationFn: async (payload: ProjectInput) => {
      const savedProject = await fetch(`/api/v1/projects/${project.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!savedProject.ok) throw new Error("We couldn’t save this project. Please retry.");
      const response = await fetch("/api/v1/generations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ projectId: project.id }) });
      const data = (await response.json()) as { data?: { id: string }; error?: string };
      if (!response.ok || !data.data) throw new Error(data.error ?? "We couldn’t start generation. Please retry.");
      return data.data;
    },
    onSuccess: (job) => { setJobId(job.id); setStageIndex(0); setSaved(true); },
  });

  function onChange() { setSaved(false); }
  function submit(values: ProjectInput) { mutation.mutate(values); }

  return <form className="mx-auto max-w-7xl space-y-7 p-5 sm:p-8" onSubmit={form.handleSubmit(submit)}>
    <div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex items-center gap-2 text-xs text-zinc-500"><span>Projects</span><ChevronDown size={13} className="-rotate-90" /><span>{title || "Untitled video"}</span></div><div className="mt-2 flex items-center gap-3"><input className="min-w-0 bg-transparent text-2xl font-semibold tracking-tight outline-none placeholder:text-zinc-600" aria-label="Project title" {...form.register("title", { onChange })} /><span className={cn("flex items-center gap-1.5 text-xs", saved ? "text-zinc-500" : "text-amber-300")}><CheckCircle2 size={13} className={saved ? "text-emerald-400" : "text-amber-300"} />{saved ? "Saved just now" : "Unsaved changes"}</span></div></div><Button type="button" variant="secondary"><Share2 size={15} /> Share</Button></div>
    <div className="grid gap-6 xl:grid-cols-12">
      <section className="space-y-4 xl:col-span-7"><Card className="overflow-hidden"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.02] px-4 py-3"><div className="flex items-center gap-3 text-zinc-400"><button className="hover:text-white" type="button" aria-label="Bold text"><b>B</b></button><button className="hover:text-white" type="button" aria-label="Italic text"><i>I</i></button><button className="hover:text-white" type="button"><span className="text-xs">• List</span></button><span className="h-4 w-px bg-white/10" /><button className="flex items-center gap-1.5 text-xs hover:text-white" type="button"><Clock3 size={13} /> Add break</button></div><div className="flex items-center gap-3 text-[11px] text-zinc-500"><span>Est. duration: <b className="font-medium text-zinc-200">{displayDuration(duration)}</b></span><span className="h-3 w-px bg-white/10" /><span>{script.length.toLocaleString()} / 50,000 characters</span></div></div><textarea className="block h-[420px] w-full resize-y bg-transparent p-6 text-[15px] leading-7 text-zinc-100 outline-none placeholder:text-zinc-600" placeholder="Start writing your script here…" {...form.register("script", { onChange })} /><div className="flex items-center justify-between border-t border-white/10 bg-black/20 px-5 py-3"><div className="flex gap-4 text-xs text-zinc-500"><button className="flex items-center gap-1.5 hover:text-white" type="button"><WandSparkles size={14} /> AI rewrite</button><button className="flex items-center gap-1.5 hover:text-white" type="button"><FileText size={14} /> Spell check</button></div><button className="text-xs font-medium text-blue-400 hover:text-blue-300" onClick={() => { form.setValue("script", ""); onChange(); }} type="button">Clear script</button></div></Card><p className="flex items-center gap-2 text-xs text-zinc-500"><Sparkles size={13} className="text-blue-400" />Your script is stored securely and used only to generate this video.</p></section>
      <section className="space-y-5 xl:col-span-5"><Card className="overflow-hidden"><AvatarStage avatarName={selectedAvatar.name} background={selectedBackground.name} resolution={resolution} /><div className="space-y-3 p-4"><div className="grid gap-3 sm:grid-cols-2"><FieldSelect icon={<UserRound size={16} />} label="Avatar" value={avatarId} onChange={(value) => { form.setValue("avatarId", value); onChange(); }} options={avatars.map((item) => ({ value: item.id, label: `${item.name} · ${item.role}` }))} /><FieldSelect icon={<Mic2 size={16} />} label="Voice" value={voiceId} onChange={(value) => { form.setValue("voiceId", value); onChange(); }} options={voices.map((item) => ({ value: item.id, label: `${item.name} · ${item.language}` }))} /></div><FieldSelect icon={<ImageIcon size={16} />} label="Background" value={backgroundId} onChange={(value) => { form.setValue("backgroundId", value); onChange(); }} options={backgrounds.map((item) => ({ value: item.id, label: item.name }))} /><div className="flex items-center justify-between px-1 py-2"><span className="flex items-center gap-3 text-sm text-zinc-300"><Subtitles size={18} className="text-zinc-400" />Subtitles</span><button aria-checked={subtitlesEnabled} aria-label="Toggle subtitles" className={cn("relative h-6 w-11 rounded-full transition-colors", subtitlesEnabled ? "bg-blue-500" : "bg-zinc-700")} onClick={() => { form.setValue("subtitlesEnabled", !subtitlesEnabled); onChange(); }} role="switch" type="button"><span className={cn("absolute top-1 size-4 rounded-full bg-white transition-transform", subtitlesEnabled ? "translate-x-6" : "translate-x-1")} /></button></div><div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#1c1c21] px-3 py-2.5"><span className="text-xs text-zinc-500">Resolution</span><select className="bg-transparent text-sm font-medium outline-none" value={resolution} onChange={(event) => { form.setValue("resolution", event.target.value as ProjectInput["resolution"]); onChange(); }} aria-label="Resolution"><option value="720p">720p</option><option value="1080p">1080p</option><option value="4k">4K</option></select></div></div></Card>
        {currentStage ? <GenerationProgress currentIndex={stageIndex} jobId={jobId ?? ""} /> : <Card className="border-l-4 border-l-blue-500 p-5"><h2 className="text-sm font-semibold">Ready to generate</h2><p className="mt-1 text-xs leading-5 text-zinc-500">Your video will be processed in the background. You can keep working while it renders.</p></Card>}
        {mutation.error ? <div className="flex items-start gap-2 rounded-lg border border-red-400/20 bg-red-400/10 p-3 text-xs text-red-200"><CircleAlert size={15} className="shrink-0" />{mutation.error.message}</div> : null}
        <div className="space-y-3"><div className="flex items-center justify-between text-xs text-zinc-500"><span>Cost: <b className="font-medium text-zinc-200">Test mode</b></span><span>Estimated time: <b className="font-medium text-zinc-200">~8 sec</b></span></div>{isComplete ? <Link className="block" download href={`/api/v1/generations/${jobId}/download`}><Button className="w-full" size="lg" type="button"><Download size={17} /> Download MP4</Button></Link> : <Button className="w-full" disabled={mutation.isPending || isRunning} size="lg" type="submit">{mutation.isPending || isRunning ? <LoaderCircle className="animate-spin" size={17} /> : <Sparkles size={17} />}{mutation.isPending ? "Starting generation..." : isRunning ? "Generating video..." : "Generate video"}<span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-normal">Enter</span></Button>}</div>
      </section>
    </div>
    <input type="hidden" value={selectedVoice.name} readOnly />
  </form>;
}

function FieldSelect({ icon, label, options, value, onChange }: { icon: React.ReactNode; label: string; options: { value: string; label: string }[]; value: string; onChange: (value: string) => void }) { return <label className="flex min-w-0 items-center gap-3 rounded-lg border border-white/10 bg-[#1c1c21] p-3 text-left transition-colors hover:border-white/20"><span className="grid size-8 shrink-0 place-items-center rounded-md bg-white/5 text-zinc-400">{icon}</span><span className="min-w-0 flex-1"><span className="block text-[10px] font-semibold uppercase tracking-wide text-zinc-500">{label}</span><select className="mt-0.5 block w-full truncate bg-transparent text-xs font-medium text-zinc-100 outline-none" value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></span></label>; }

function AvatarStage({ avatarName, background, resolution }: { avatarName: string; background: string; resolution: string }) { return <div className="relative grid aspect-video place-items-center overflow-hidden border-b border-white/10 bg-[#0a0a0c]"><div className="absolute inset-8 rounded-full border border-white/[0.035]" /><div className="relative grid place-items-center"><div className="grid size-24 place-items-center rounded-full border border-white/15 bg-zinc-800 shadow-lg shadow-black/40"><UserRound size={47} className="text-zinc-400" /></div><span className="mt-3 text-xs font-medium text-zinc-200">{avatarName}</span></div><button className="absolute grid size-11 place-items-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur hover:bg-black/55" type="button" aria-label="Play preview"><Play size={17} className="translate-x-px" /></button><span className="absolute bottom-3 right-3 rounded border border-white/10 bg-black/55 px-2 py-1 font-mono text-[10px] text-zinc-200">{resolution} · 16:9</span><span className="absolute bottom-3 left-3 text-[10px] text-zinc-500">{background}</span></div>; }

function GenerationProgress({ currentIndex, jobId }: { currentIndex: number; jobId: string }) { const current = stages[currentIndex]; const currentProgress = [8, 22, 46, 72, 92, 100][currentIndex]; return <Card className="border-l-4 border-l-blue-500 p-5"><div className="flex items-start justify-between gap-4"><div><h2 className="text-sm font-semibold">Generation progress</h2><p className="mt-1 text-xs text-zinc-500">Job #{jobId.slice(0, 8)}</p></div><span className="font-mono text-xs text-blue-400">{currentProgress}%</span></div><div className="mt-5 flex gap-1.5">{stages.slice(0, 5).map((stage, index) => <span className={cn("h-1.5 flex-1 rounded-full", index < currentIndex ? "bg-blue-400" : index === currentIndex ? "bg-blue-500" : "bg-white/10")} key={stage.key} />)}</div><div className="mt-2 flex justify-between text-[9px] font-semibold uppercase tracking-wide"><span className="text-zinc-300">Queued</span><span className="text-zinc-300">Voice</span><span className="text-blue-400">{current.label}</span><span className="text-zinc-600">Render</span><span className="text-zinc-600">Upload</span></div><div className="mt-4 rounded-lg bg-black/20 p-3 text-[11px]"><p className="flex gap-2 text-zinc-400"><span className="mt-1 size-1 shrink-0 rounded-full bg-emerald-400" />Voice model calibrated and ready.</p><p className="mt-2 flex gap-2 text-zinc-100"><LoaderCircle size={12} className="shrink-0 animate-spin text-blue-400" />{current.detail}</p></div></Card>; }

function displayDuration(seconds: number) { return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`; }
