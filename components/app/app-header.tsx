"use client";

import { Bell, Command, Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";

const labels: Record<string, string> = { "/dashboard": "Overview", "/projects": "Projects", "/generate": "Create video" };

export function AppHeader() {
  const pathname = usePathname();
  const title = Object.entries(labels).find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? "Frameflow";
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-[#09090b]/80 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-3"><button className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white lg:hidden" aria-label="Open navigation"><Menu size={18} /></button><span className="text-sm font-medium">{title}</span></div>
      <div className="flex items-center gap-3 sm:gap-5">
        <button className="hidden items-center gap-2 rounded-md border border-white/10 bg-[#16161a] px-3 py-1.5 text-xs text-zinc-500 sm:flex" type="button"><Search size={14} />Search<span className="ml-4 rounded border border-white/10 bg-white/5 px-1 text-[10px]"><Command size={10} className="inline" /> K</span></button>
        <button className="relative text-zinc-400 hover:text-white" aria-label="Notifications"><Bell size={18} /><span className="absolute -right-1 -top-1 size-1.5 rounded-full bg-blue-400" /></button>
        <span className="hidden text-xs text-zinc-500 sm:inline">Credits: <strong className="font-medium text-zinc-100">12,480</strong></span>
      </div>
    </header>
  );
}
