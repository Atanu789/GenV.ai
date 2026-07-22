import Link from "next/link";
import { ArrowRight, Check, Clapperboard, FileText, Layers3, Play, ShieldCheck, Sparkles, Timer, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  ["Natural avatars", "Choose professional presenters built for clear, human communication.", Sparkles],
  ["Long-form scripts", "Turn a ten-minute script into a polished video without manual timing.", FileText],
  ["A pipeline you can trust", "Follow every stage—from voice to delivery—with clear job progress.", Timer],
];

const workflow = [
  ["01", "Write your story", "Paste a script, select a voice, and make the message yours."],
  ["02", "Direct the scene", "Choose an avatar, background, subtitles, and output resolution."],
  ["03", "Generate with confidence", "Follow every processing step, then share or download your MP4."],
];

export function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#09090b] text-zinc-50">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link className="group flex items-center gap-2.5 font-semibold tracking-tight" href="/">
            <span className="grid size-7 place-items-center rounded-md bg-blue-500 text-white transition-transform duration-200 group-hover:scale-105"><Clapperboard size={16} /></span>
            Frameflow
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex"><a href="#features" className="transition-colors hover:text-white">Features</a><a href="#workflow" className="transition-colors hover:text-white">How it works</a><a href="#pricing" className="transition-colors hover:text-white">Pricing</a></nav>
          <div className="flex items-center gap-3"><Link className="hidden text-sm text-zinc-300 transition-colors hover:text-white sm:block" href="/dashboard">Sign in</Link><Link href="/generate"><Button size="sm">Start creating <ArrowRight size={14} /></Button></Link></div>
        </div>
      </header>
      <main>
        <section className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-20 lg:grid-cols-[.88fr_1.12fr] lg:items-center lg:pb-32 lg:pt-28">
          <div className="relative z-10 max-w-xl">
            <p className="landing-reveal landing-delay-1 mb-6 flex items-center gap-2 text-sm font-medium text-blue-400"><span className="landing-live-dot size-1.5 rounded-full bg-blue-400" />AI video, without the production drag</p>
            <h1 className="landing-reveal landing-delay-2 text-balance text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl">Create polished avatar videos from a script.</h1>
            <p className="landing-reveal landing-delay-3 mt-6 max-w-lg text-pretty text-lg leading-8 text-zinc-400">Frameflow turns your words into professional talking-avatar videos, so your team can ship clear communication in minutes—not production cycles.</p>
            <div className="landing-reveal landing-delay-4 mt-9 flex flex-wrap gap-3"><Link href="/generate"><Button size="lg">Start creating <ArrowRight size={16} /></Button></Link><Button size="lg" variant="secondary"><Play size={15} /> Watch demo</Button></div>
            <p className="landing-reveal landing-delay-5 mt-5 text-xs text-zinc-500">No card required · 15 minutes included</p>
          </div>
          <KineticProductPreview />
        </section>
        <section id="features" className="border-y border-white/10 bg-[#0c0c0f]"><div className="mx-auto grid max-w-6xl divide-y divide-white/10 px-5 md:grid-cols-3 md:divide-x md:divide-y-0">{features.map(([title, description, Icon], index) => <article className="landing-scroll-reveal py-9 md:px-8 md:first:pl-0" style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties} key={title as string}><span className="mb-5 grid size-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-blue-400 transition-transform duration-200 group-hover:scale-105"><Icon size={18} /></span><h2 className="font-medium text-white">{title as string}</h2><p className="mt-2 text-sm leading-6 text-zinc-400">{description as string}</p></article>)}</div></section>
        <section id="workflow" className="mx-auto max-w-6xl px-5 py-24"><div className="landing-scroll-reveal flex flex-wrap items-end justify-between gap-6"><div><p className="text-sm font-medium text-blue-400">A reliable workflow</p><h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em]">From idea to finished video in three deliberate steps.</h2></div><p className="max-w-sm text-sm leading-6 text-zinc-400">Every generation is saved to a project, processed asynchronously, and ready to share or download when complete.</p></div><div className="mt-12 grid gap-4 md:grid-cols-3">{workflow.map(([number, title, description], index) => <article className="landing-scroll-reveal landing-workflow-card relative rounded-xl border border-white/10 bg-[#111113] p-6" style={{ "--reveal-delay": `${index * 110}ms` } as React.CSSProperties} key={number}><p className="text-xs font-semibold text-blue-400">{number}</p><span className="landing-connector hidden md:block" aria-hidden="true" /><h3 className="mt-10 text-lg font-medium">{title}</h3><p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p></article>)}</div></section>
        <section id="pricing" className="border-y border-white/10 bg-[#0c0c0f]"><div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.05fr]"><div className="landing-scroll-reveal"><p className="text-sm font-medium text-blue-400">Simple by design</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">Create what you need. Scale when you are ready.</h2><p className="mt-4 max-w-md text-sm leading-6 text-zinc-400">Start with enough credits to validate your next video workflow. Upgrade for team controls, brand assets, and higher volume.</p><div className="mt-8 flex items-center gap-3 text-xs text-zinc-500"><ShieldCheck size={15} className="text-emerald-400" />Commercial-ready exports on every paid plan.</div></div><div className="landing-scroll-reveal landing-pricing-card rounded-2xl border border-white/10 bg-[#111113] p-7" style={{ "--reveal-delay": "100ms" } as React.CSSProperties}><p className="text-sm text-zinc-400">Creator</p><p className="mt-4 text-4xl font-semibold">$29<span className="text-base font-normal text-zinc-500"> / month</span></p><ul className="mt-6 space-y-3 text-sm text-zinc-300">{["20 video minutes", "1080p exports", "Commercial usage", "Email support"].map((item) => <li className="flex gap-2" key={item}><Check className="mt-0.5 text-emerald-400" size={15} />{item}</li>)}</ul><Link className="mt-8 block" href="/generate"><Button className="w-full">Start creating <ArrowRight size={15} /></Button></Link></div></div></section>
      </main>
      <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 Frameflow. Built for clear communication.</span><div className="flex gap-5"><a className="transition-colors hover:text-zinc-300" href="#">Privacy</a><a className="transition-colors hover:text-zinc-300" href="#">Terms</a><a className="transition-colors hover:text-zinc-300" href="#">Status</a></div></footer>
    </div>
  );
}

function KineticProductPreview() {
  return <div className="landing-product-frame landing-delay-3 relative overflow-hidden rounded-2xl border border-white/10 bg-[#111113] shadow-2xl shadow-black/30">
    <div className="absolute inset-x-8 top-0 h-px bg-blue-400/50" />
    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><div className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded bg-blue-500/15 text-blue-400"><Layers3 size={12} /></span><span className="text-xs font-medium">Product launch video</span></div><span className="flex items-center gap-1.5 rounded bg-emerald-400/10 px-2 py-1 text-[10px] font-medium text-emerald-300"><span className="landing-live-dot size-1 rounded-full bg-emerald-400" />Processing</span></div>
    <div className="grid gap-3 p-3 sm:grid-cols-[1.16fr_.84fr]">
      <div className="rounded-xl border border-white/10 bg-[#0b0b0d] p-4"><div className="flex items-center justify-between text-[10px] text-zinc-500"><span>Script</span><span>0:48 · 1,420 characters</span></div><p className="mt-5 text-sm leading-6 text-zinc-300">Today, I&apos;m thrilled to unveil our biggest update yet. Frameflow gives creative teams a faster, more natural way to communicate on video.</p><div className="mt-6 flex items-center gap-2 border-l border-blue-400/40 pl-3 text-xs text-zinc-300"><span className="landing-caret h-4 w-px bg-blue-400" />Higher fidelity, more natural expressions, and real-time editing.</div><div className="mt-6 h-1.5 overflow-hidden rounded bg-white/5"><div className="landing-progress h-full rounded bg-blue-500" /></div></div>
      <div className="rounded-xl border border-white/10 bg-[#0b0b0d] p-3"><div className="relative grid aspect-video place-items-center overflow-hidden rounded-lg border border-white/[0.08] bg-[#17171c]"><span className="absolute inset-4 rounded-full border border-white/[0.04]" /><span className="relative grid size-14 place-items-center rounded-full border border-white/15 bg-zinc-800 text-zinc-300"><WandSparkles size={24} /></span><span className="absolute bottom-2 right-2 rounded border border-white/10 bg-black/50 px-1.5 py-0.5 font-mono text-[9px] text-zinc-300">1080p</span></div><div className="mt-3 space-y-2">{["Elias · Professional", "Calm · English (US)", "Modern studio"].map((label, index) => <div className="landing-config-row rounded-md border border-white/10 bg-[#16161a] px-2.5 py-2 text-[10px] text-zinc-300" style={{ "--config-delay": `${index * 130}ms` } as React.CSSProperties} key={label}>{label}</div>)}</div></div>
    </div>
    <div className="border-t border-white/10 px-4 py-4"><div className="flex items-center justify-between text-[10px] text-zinc-500"><span>Generating avatar performance</span><span className="font-mono text-blue-400">62%</span></div><div className="mt-2 flex gap-1.5">{["Queued", "Voice", "Avatar", "Render", "Upload"].map((stage, index) => <div className="flex-1" key={stage}><span className={`block h-1.5 rounded-full ${index < 3 ? "bg-blue-500" : "bg-white/10"}`} /><span className={`mt-1.5 block text-[9px] ${index === 2 ? "text-blue-300" : "text-zinc-600"}`}>{stage}</span></div>)}</div></div>
  </div>;
}
